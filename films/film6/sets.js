// =====================================================================
// film6 — "He knocked out 10% of the internet" (Morris worm, 2 Nov 1988)
// =====================================================================
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const box = (w, h, d, c, k = 1.02, parent) => inked(new THREE.BoxGeometry(w, h, d), toon(c), k, parent);
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
const plane = (w, h, mat, parent) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); if (parent) parent.add(m); return m; };
const texMat = (T, extra = {}) => new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false, ...extra });
// depth-tested text plane (LESSONS film5: sprites with depthTest:false float over everything)
function labelPlane(text, color, size, w, h, W, H, bg) { const L = canvasTex(w, h); const c = L.x;
  if (bg) { c.fillStyle = bg; rr(c, 6, 6, w - 12, h - 12, 26); c.fill(); c.lineWidth = 10; c.strokeStyle = '#07070c'; c.stroke(); }
  c.font = `700 ${size}px Space Grotesk, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
  const lines = text.split('\n'); lines.forEach((ln, i) => { const y = h / 2 + (i - (lines.length - 1) / 2) * size * 1.05;
    c.lineWidth = 10; c.strokeStyle = '#07070c'; c.strokeText(ln, w / 2, y); c.fillStyle = color; c.fillText(ln, w / 2, y); });
  return new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: L.t, transparent: true, toneMapped: false })); }
const fmt = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

// ---------------- the worm (villain) ----------------
const WGREEN = 0x7dff3a;
function makeWorm(s = 1, col = WGREEN) {
  const g = new THREE.Group(); const segs = [];
  for (let i = 0; i < 6; i++) { const r = (i === 0 ? 0.2 : 0.17 - i * 0.012) * s; const m = inked(new THREE.SphereGeometry(r, 16, 12), toon(i % 2 ? 0x5ed82a : col), 1.1, g); segs.push({ m, r }); }
  const head = segs[0].m; const eyes = [];
  for (const sx of [-1, 1]) { const w = new THREE.Mesh(new THREE.SphereGeometry(0.075 * s, 12, 10), flat(0xffffff)); w.position.set(sx * 0.08 * s, 0.08 * s, 0.14 * s); head.add(w);
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.038 * s, 10, 8), flat(0x111111)); p.position.set(sx * 0.08 * s, 0.08 * s, 0.205 * s); head.add(p); eyes.push(w, p); }
  const brow = new THREE.Mesh(new THREE.PlaneGeometry(0.22 * s, 0.03 * s), flat(0x14300a)); brow.position.set(0, 0.17 * s, 0.17 * s); brow.rotation.x = -0.4; head.add(brow);
  const grin = new THREE.Mesh(new THREE.CircleGeometry(0.06 * s, 16, Math.PI, Math.PI), flat(0x1a0a0a)); grin.position.set(0, -0.03 * s, 0.195 * s); head.add(grin);
  for (const sx of [-1, 1]) { const a = inked(new THREE.CylinderGeometry(0.012 * s, 0.012 * s, 0.18 * s, 6), toon(0x2a6a10), 1.2, head); a.position.set(sx * 0.07 * s, 0.24 * s, 0); a.rotation.z = -sx * 0.4;
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.035 * s, 8, 6), flat(0xff3b30)); tip.position.set(sx * 0.11 * s, 0.32 * s, 0); head.add(tip); }
  return { g, segs, s, grin };
}
// lay the worm along -z behind its head with a wiggle; dir = heading angle
function wiggle(w, t, amp = 1, up = 0) {
  w.segs.forEach(({ m, r }, i) => { const z = -i * 0.27 * w.s; m.position.set(Math.sin(t * 8 - i * 0.9) * 0.08 * w.s * amp * (i > 0), r + Math.max(0, Math.sin(t * 8 - i * 0.9)) * 0.07 * w.s * amp + up * Math.max(0, 1 - i * 0.35) * 0.3 * w.s, z); });
}

// ---------------- textures ----------------
const SCR = canvasTex(512, 384); let scrKey = '';
const CODE = ['main() {', '  find_hosts();', '  for (h in hosts)', '    try_crack(h);', '  if (infected(h))', '    if (rand() % 7)', '      exit();', '  copy_self(h);', '  sleep(); }'];
function drawScreen(mode, k, t) { const key = mode + Math.round(k * 40) + (mode === 'msg' || mode === 'worm' ? Math.floor(t * 6) : ''); if (key === scrKey) return; scrKey = key; const c = SCR.x;
  const bg = mode === 'frozen' ? '#2a0606' : '#03120a'; c.fillStyle = bg; c.fillRect(0, 0, 512, 384); c.textAlign = 'left';
  if (mode === 'code' || mode === 'worm') { const n = mode === 'worm' ? 999 : Math.floor(k * 230); let used = 0; c.font = '500 30px JetBrains Mono, monospace';
    CODE.forEach((ln, i) => { const show = ln.slice(0, Math.max(0, n - used)); used += ln.length; c.fillStyle = i === 5 ? '#ffd23d' : '#5dff7a'; c.fillText(show, 18, 40 + i * 38); });
    if (Math.floor(t * 3) % 2) { c.fillStyle = '#5dff7a'; c.fillRect(18 + 18 * ((CODE[Math.min(8, Math.floor(n / 26))] || '').length % 20), 360, 16, 6); } }
  if (mode === 'slow') { c.fillStyle = '#5dff7a'; c.font = '700 40px JetBrains Mono, monospace'; c.fillText('LOADING' + '.'.repeat(1 + Math.floor(t * 1.5) % 3), 40, 150);
    c.strokeStyle = '#5dff7a'; c.lineWidth = 6; c.strokeRect(40, 200, 432, 50); c.fillRect(48, 208, 416 * Math.min(0.9, 0.1 + k * 0.12), 34);
    c.font = '500 26px JetBrains Mono, monospace'; c.fillText('load: ' + (12 + k * 85).toFixed(0) + ' processes', 40, 320); }
  if (mode === 'frozen') { c.fillStyle = '#ff3b30'; c.font = '700 54px JetBrains Mono, monospace'; c.textAlign = 'center'; c.fillText('NOT', 256, 140); c.fillText('RESPONDING', 256, 205);
    c.font = '500 28px JetBrains Mono, monospace'; c.fillStyle = '#ff9a90'; c.fillText('worms running: ' + (40 + Math.floor(k * 90)), 256, 300); }
  if (mode === 'msg') { c.fillStyle = '#5dff7a'; c.font = '700 34px JetBrains Mono, monospace'; c.fillText('WARNING: worm loose', 24, 60); c.font = '500 26px JetBrains Mono, monospace'; c.fillStyle = '#c8ffd0';
    c.fillText('how to stop it:', 24, 112); c.fillText(' 1. ...', 24, 150); c.fillText(' 2. ...', 24, 186);
    c.fillStyle = '#ffd23d'; c.font = '700 32px JetBrains Mono, monospace'; c.fillText('SENDING' + '.'.repeat(1 + Math.floor(t * 3) % 3), 24, 270); c.strokeStyle = '#ffd23d'; c.lineWidth = 5; c.strokeRect(24, 296, 464, 40); c.fillRect(30, 302, 452 * Math.min(1, k), 28); }
  if (mode === 'worm') { c.fillStyle = 'rgba(3,18,10,0.6)'; c.fillRect(0, 0, 512, 384); c.fillStyle = '#ffd23d'; c.font = '700 44px JetBrains Mono, monospace'; c.textAlign = 'center'; c.fillText('> RUN worm', 256, 200); }
  SCR.t.needsUpdate = true; }
drawScreen('code', 1, 0);
// small computer node screens
function nodeTex(mode) { const T = canvasTex(128, 96); const c = T.x; const col = { ok: '#0d2a5a', inf: '#0b3a10', red: '#3a0606' }[mode]; c.fillStyle = col; c.fillRect(0, 0, 128, 96);
  c.fillStyle = mode === 'ok' ? '#6ab0ff' : mode === 'inf' ? '#7dff3a' : '#ff3b30'; c.font = '700 22px JetBrains Mono, monospace';
  if (mode === 'red') { c.textAlign = 'center'; c.font = '700 54px Space Grotesk, sans-serif'; c.fillText('X', 64, 66); }
  else for (let i = 0; i < 4; i++) c.fillRect(12, 14 + i * 20, 30 + rnd(i + (mode === 'inf' ? 9 : 0)) * 80, 9);
  T.t.needsUpdate = true; return texMat(T); }
const NODEM = { ok: nodeTex('ok'), inf: nodeTex('inf'), red: nodeTex('red') };
// counter board (portrait)
const CNT = canvasTex(640, 760); let cntKey = -1;
function drawCounter(n) { n = Math.round(n / 10) * 10; if (n === cntKey) return; cntKey = n; const c = CNT.x;
  c.fillStyle = '#0a0a0e'; c.fillRect(0, 0, 640, 760); c.strokeStyle = '#ff3b30'; c.lineWidth = 14; rr(c, 8, 8, 624, 744, 34); c.stroke(); c.textAlign = 'center';
  c.font = '700 64px Space Grotesk, sans-serif'; c.fillStyle = '#ffffff'; c.fillText('COMPUTERS HIT', 320, 110);
  c.font = '700 150px JetBrains Mono, monospace'; c.fillStyle = '#7dff3a'; c.fillText(fmt(n), 320, 300);
  c.font = '700 70px Space Grotesk, sans-serif'; c.fillStyle = '#b8b8c4'; c.fillText('OF ~60,000', 320, 420);
  c.fillStyle = '#20202a'; rr(c, 60, 500, 520, 70, 35); c.fill(); c.fillStyle = '#ff3b30'; rr(c, 60, 500, Math.max(70, 520 * n / 60000), 70, 35); c.fill();
  c.font = '700 74px Space Grotesk, sans-serif'; c.fillStyle = '#ffd23d'; c.fillText(Math.round(n / 600) + '%', 320, 690); c.textAlign = 'left'; CNT.t.needsUpdate = true; }
drawCounter(6000);
// rule card: "already infected?" -> roll 1..7
const RULE = canvasTex(600, 760); let ruleKey = '';
function drawRule(face, hit) { const key = face + '' + hit; if (key === ruleKey) return; ruleKey = key; const c = RULE.x;
  c.fillStyle = '#101018'; c.fillRect(0, 0, 600, 760); c.strokeStyle = hit ? '#ff3b30' : '#ffd23d'; c.lineWidth = 14; rr(c, 8, 8, 584, 744, 34); c.stroke(); c.textAlign = 'center';
  c.font = '700 60px Space Grotesk, sans-serif'; c.fillStyle = '#ffffff'; c.fillText('ONE TIME', 300, 100); c.fillText('IN SEVEN', 300, 170);
  c.fillStyle = hit ? '#ff3b30' : '#2a2a36'; rr(c, 150, 220, 300, 300, 40); c.fill(); c.lineWidth = 10; c.strokeStyle = '#07070c'; c.stroke();
  c.font = '700 230px JetBrains Mono, monospace'; c.fillStyle = hit ? '#ffffff' : '#ffd23d'; c.fillText(String(face), 300, 450);
  c.font = '700 70px Space Grotesk, sans-serif'; c.fillStyle = hit ? '#ff3b30' : '#7a7a88'; c.fillText(hit ? 'COPY ANYWAY' : 'skip...', 300, 640); c.textAlign = 'left'; RULE.t.needsUpdate = true; }
drawRule(7, true);
// chalkboard
const CHALK = canvasTex(1024, 640);
{ const c = CHALK.x; c.fillStyle = '#1f3a2c'; c.fillRect(0, 0, 1024, 640); c.strokeStyle = 'rgba(240,240,230,0.85)'; c.fillStyle = 'rgba(240,240,230,0.9)'; c.lineWidth = 6;
  const P = [[160, 180], [380, 120], [560, 260], [800, 160], [300, 420], [640, 470], [860, 420]]; [[0, 1], [1, 2], [2, 3], [0, 4], [4, 5], [5, 2], [5, 6], [3, 6]].forEach(([a, b]) => { c.beginPath(); c.moveTo(...P[a]); c.lineTo(...P[b]); c.stroke(); });
  P.forEach(p => { c.beginPath(); c.arc(p[0], p[1], 30, 0, 7); c.stroke(); }); c.font = '700 56px Space Grotesk, sans-serif'; c.fillText('NETWORKS 101', 40, 600); CHALK.t.needsUpdate = true; }
// envelope (the warning)
const ENV = canvasTex(256, 180); { const c = ENV.x; c.fillStyle = '#f6f1e2'; rr(c, 6, 6, 244, 168, 16); c.fill(); c.lineWidth = 8; c.strokeStyle = '#07070c'; c.stroke(); c.beginPath(); c.moveTo(10, 12); c.lineTo(128, 100); c.lineTo(246, 12); c.stroke();
  c.fillStyle = '#ff3b30'; c.font = '700 34px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.fillText('THE FIX', 128, 150); ENV.t.needsUpdate = true; }

// =========================== NET (network wall) ===========================
const NET = mkSet('net');
{ const m = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), toon(0x0e0a22)); m.rotation.x = -Math.PI / 2; NET.add(m); }
const NODES = [];
{ const cols = 5, rows = 9;
  for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) { const x = (q - 2) * 1.15 + (r % 2 ? 0.28 : -0.1) + (rnd(r * 9 + q) - 0.5) * 0.25, y = 0.7 + r * 1.25 + (rnd(r * 5 + q + 3) - 0.5) * 0.3;
    const g = new THREE.Group(); g.position.set(x, y, -0.5 + rnd(q * 3 + r) * 0.4); NET.add(g);
    box(0.62, 0.5, 0.42, 0xd8cfb4, 1.05, g); const sc = plane(0.5, 0.36, NODEM.ok, g); sc.position.z = 0.215;
    box(0.36, 0.08, 0.3, 0xc4bba0, 1.05, g).position.y = -0.3;
    const w = makeWorm(0.45); w.g.position.set(0, 0.25, 0.05); w.g.rotation.y = 0.5; g.add(w.g); const w2 = makeWorm(0.4); w2.g.position.set(0.12, 0.25, -0.1); w2.g.rotation.y = -2.2; g.add(w2.g);
    NODES.push({ g, sc, w, w2, x, y, d: Math.hypot(x - 0.2, y - 5.6) + rnd(r * 13 + q) * 1.5, st: 'ok' }); } }
// links
{ const pts = []; NODES.forEach((a, i) => NODES.forEach((b, j) => { if (j > i && Math.hypot(a.x - b.x, a.y - b.y) < 1.5) pts.push(a.x, a.y, a.g.position.z - 0.1, b.x, b.y, b.g.position.z - 0.1); }));
  const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); var LINKS = new THREE.LineSegments(gg, new THREE.LineBasicMaterial({ color: 0x3a5aa8 })); NET.add(LINKS); }
const NETGLOW = new THREE.PointLight(0x7dff3a, 0, 14, 1.2); NETGLOW.position.set(0, 6, 3); NET.add(NETGLOW);
// traveling worms on the wall
const TRAV = []; for (let i = 0; i < 14; i++) { const w = makeWorm(0.5); NET.add(w.g); TRAV.push({ w, a: Math.floor(rnd(i) * 45), b: Math.floor(rnd(i + 50) * 45), s: 0.5 + rnd(i + 7) }); }
// hero close-up node + big worm (knock / rule / copies / wormBorn)
const HERO = new THREE.Group(); HERO.position.set(12, 0, 0); NET.add(HERO);
{ const m = new THREE.Mesh(new THREE.CircleGeometry(4, 40), toon(0x1a1438)); m.rotation.x = -Math.PI / 2; m.position.y = 0.01; HERO.add(m); }
box(1.6, 1.25, 1.1, 0xd8cfb4, 1.03, HERO).position.set(0, 1.35, -0.6); box(1.0, 0.2, 0.8, 0xc4bba0, 1.03, HERO).position.set(0, 0.62, -0.6); box(0.5, 0.5, 0.4, 0xc4bba0, 1.03, HERO).position.set(0, 0.25, -0.6);
const HSCR = plane(1.3, 0.95, NODEM.ok, HERO); HSCR.position.set(0, 1.38, -0.04);
const HBUB = labelPlane('ALREADY\nINFECTED!', '#ffffff', 64, 512, 256, 1.5, 0.75, '#2a5fd0'); HBUB.position.set(-0.75, 2.55, 0); HERO.add(HBUB);
const BIGW = makeWorm(1.3); HERO.add(BIGW.g);
const PILE = []; for (let i = 0; i < 18; i++) { const w = makeWorm(0.75); HERO.add(w.g); PILE.push(w); }
const RULEB = plane(1.7, 2.15, texMat(RULE), HERO); RULEB.position.set(0.0, 2.0, -0.2);
const EGG = inked(new THREE.SphereGeometry(0.45, 20, 16), toon(0xf0f0e0), 1.05, HERO); EGG.scale.set(1, 1.25, 1);
const SHELLS = []; for (let i = 0; i < 6; i++) { const s = inked(new THREE.SphereGeometry(0.2, 8, 6, 0, 2, 0, 1.3), toon(0xf0f0e0), 1.1, HERO); SHELLS.push(s); }
// counter board + envelope + jam worms
const CNTB = plane(2.6, 3.1, texMat(CNT), NET); CNTB.position.set(0, 6.0, 1.6);
const ENVM = plane(0.9, 0.63, texMat(ENV, { side: THREE.DoubleSide }), NET);
const JAM = []; for (let i = 0; i < 40; i++) { const w = makeWorm(0.6); NET.add(w.g); JAM.push({ w, x: (rnd(i) - 0.5) * 5, z: (rnd(i + 3) - 0.5) * 3, y: rnd(i + 8) * 7 + 2 }); }

// =========================== DORM ===========================
const DORM = mkSet('dorm');
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), toon(0x5a3a28)); fl.rotation.x = -Math.PI / 2; DORM.add(fl);
  const wall = (w, h, x, y, z, ry, c) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), toon(c)); m.position.set(x, y, z); m.rotation.y = ry; DORM.add(m); return m; };
  wall(9, 4, 0, 2, -3, 0, 0x2c3a52); wall(9, 4, -2.8, 2, 0, Math.PI / 2, 0x33425c); wall(9, 4, 2.8, 2, 0, -Math.PI / 2, 0x33425c);
  // window with snowy night
  const wn = canvasTex(256, 320); const c = wn.x; const gr = c.createLinearGradient(0, 0, 0, 320); gr.addColorStop(0, '#0a1430'); gr.addColorStop(1, '#2a3a6a'); c.fillStyle = gr; c.fillRect(0, 0, 256, 320);
  c.fillStyle = '#1a2038'; c.fillRect(20, 190, 80, 130); c.fillRect(120, 150, 110, 170); c.fillStyle = '#ffd27a'; for (let i = 0; i < 14; i++) c.fillRect(30 + (i % 3) * 22 + (i > 5 ? 100 : 0), 200 + Math.floor(i / 3) % 4 * 26, 10, 14);
  c.fillStyle = '#e8eef8'; c.fillRect(0, 300, 256, 20); c.fillStyle = '#fff'; for (let i = 0; i < 60; i++) c.fillRect(rnd(i) * 256, rnd(i + 70) * 300, 3, 3); wn.t.needsUpdate = true;
  const wp = plane(1.5, 1.9, texMat(wn), DORM); wp.position.set(1.0, 2.2, -2.98);
  box(1.66, 0.08, 0.1, 0xe8e0d0, 1.05, DORM).position.set(1.0, 1.24, -2.95); box(1.66, 0.08, 0.1, 0xe8e0d0, 1.05, DORM).position.set(1.0, 3.16, -2.95); box(0.06, 1.9, 0.08, 0xe8e0d0, 1.05, DORM).position.set(1.0, 2.2, -2.95);
  // desk against left wall
  box(1.1, 0.08, 2.2, 0x8a5a36, 1.03, DORM).position.set(-2.2, 0.8, 0); box(0.08, 0.8, 0.08, 0x6a4026, 1.05, DORM).position.set(-1.72, 0.4, 0.95); box(0.08, 0.8, 0.08, 0x6a4026, 1.05, DORM).position.set(-1.72, 0.4, -0.95);
  box(0.75, 0.62, 0.7, 0xd8cfb4, 1.03, DORM).position.set(-2.3, 1.18, 0); box(0.5, 0.5, 0.5, 0xc8bfa4, 1.03, DORM).position.set(-2.55, 1.15, 0);
  box(0.3, 0.04, 0.75, 0xd0c8b0, 1.05, DORM).position.set(-1.8, 0.85, 0);
  // bed, shelf, books, mug, lamp
  box(1.2, 0.45, 2.4, 0x3a5a9a, 1.02, DORM).position.set(2.1, 0.25, -1.2); box(1.0, 0.2, 0.5, 0xf0f0f0, 1.04, DORM).position.set(2.1, 0.55, -2.1);
  box(0.35, 0.06, 1.4, 0x8a5a36, 1.04, DORM).position.set(-2.6, 2.3, -1.0);
  for (let i = 0; i < 7; i++) box(0.3, 0.42 + rnd(i) * 0.15, 0.08, [0xc8141c, 0x2a6ad0, 0xe8c547, 0x3a9a5a][i % 4], 1.05, DORM).position.set(-2.55, 2.55, -1.55 + i * 0.13);
  box(0.12, 0.16, 0.12, 0xf0f0f0, 1.08, DORM).position.set(-2.0, 0.92, 0.75);
  const lampP = box(0.06, 0.55, 0.06, 0x2a2a30, 1.1, DORM); lampP.position.set(-2.4, 1.1, -0.85); const lampH = inked(new THREE.ConeGeometry(0.22, 0.25, 16, 1, true), toon(0xe8c547, { side: THREE.DoubleSide }), 1.06, DORM); lampH.position.set(-2.3, 1.42, -0.75);
  // chair
  box(0.6, 0.08, 0.6, 0x2a2a30, 1.05, DORM).position.set(-1.0, 0.5, 0); box(0.08, 0.8, 0.6, 0x2a2a30, 1.05, DORM).position.set(-0.68, 0.9, 0);
}
const DSCR = plane(0.56, 0.44, texMat(SCR), DORM); DSCR.position.set(-1.92, 1.2, 0); DSCR.rotation.y = Math.PI / 2;
const SCRGLOW = new THREE.PointLight(0x5dff7a, 1.4, 4, 1.5); SCRGLOW.position.set(-1.6, 1.25, 0); DORM.add(SCRGLOW);
const LAMPL = new THREE.PointLight(0xffb060, 2.2, 7, 1.3); LAMPL.position.set(-2.1, 1.3, -0.6); DORM.add(LAMPL);
const RTM = bean(0x7a3a2a, { hair: 0x3a2414 }); DORM.add(RTM.g); // generic student (no likeness)
const DWORM = makeWorm(0.5); DORM.add(DWORM.g);
const DENV = plane(0.34, 0.24, texMat(ENV, { side: THREE.DoubleSide }), DORM);
const FRIEND = bean(0x2a6ad0, { hair: 0x8a5a2a }); DORM.add(FRIEND.g);

// =========================== CAMPUS (night snow + day) ===========================
const CAMP = mkSet('campus');
const SNOWG = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), toon(0xdfe8f4)); SNOWG.rotation.x = -Math.PI / 2; CAMP.add(SNOWG);
const PATHM = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 40), toon(0x8a8a96)); PATHM.rotation.x = -Math.PI / 2; PATHM.position.set(0, 0.01, 0); CAMP.add(PATHM);
const WINLIT = [];
function hall(x, z, w, h, dome) { const g = new THREE.Group(); g.position.set(x, 0, z); CAMP.add(g);
  box(w, h, 5, 0x8c8478, 1.01, g).position.y = h / 2; box(w + 0.4, 0.4, 5.4, 0x6c6458, 1.02, g).position.y = h;
  for (let i = 0; i < Math.floor(w / 1.6); i++) for (let j = 0; j < Math.floor(h / 2.2); j++) { const m = plane(0.7, 1.1, flat(0xffd27a), g); m.position.set(-w / 2 + 1.0 + i * 1.6, 1.4 + j * 2.2, 2.52); WINLIT.push(m); }
  if (dome) { for (let i = 0; i < 8; i++) inked(new THREE.CylinderGeometry(0.28, 0.32, h * 0.75, 12), toon(0xeeeae0), 1.04, g).position.set(-3.2 + i * 0.92, h * 0.375, 2.9);
    box(8.4, 1.4, 0.6, 0xeeeae0, 1.03, g).position.set(0, h * 0.75 + 0.7, 2.9);
    inked(new THREE.CylinderGeometry(3.2, 3.2, 2.2, 32), toon(0xeeeae0), 1.02, g).position.y = h + 1.1; const d = inked(new THREE.SphereGeometry(3.2, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), toon(0xd8d4ca), 1.02, g); d.position.y = h + 2.2; }
  else { box(2.4, h + 6, 2.4, 0x857d70, 1.02, g).position.set(w / 2 - 1.2, (h + 6) / 2, 1.5); const c = inked(new THREE.ConeGeometry(1.9, 3, 4), toon(0x4a5468), 1.03, g); c.position.set(w / 2 - 1.2, h + 7.5, 1.5); c.rotation.y = Math.PI / 4;
    const cl = new THREE.Mesh(new THREE.CircleGeometry(0.7, 24), flat(0xfff0c0)); cl.position.set(w / 2 - 1.2, h + 4.5, 2.72); g.add(cl); }
  return g; }
hall(0, -14, 16, 8, false); hall(80, -14, 18, 9, true); hall(40, -16, 12, 6, false);
const TREES = []; for (let i = 0; i < 26; i++) { const x = (i % 2 ? -1 : 1) * (2.5 + rnd(i) * 7) + (i > 13 ? 40 : 0), z = -8 + rnd(i + 3) * 22; const g = new THREE.Group(); g.position.set(x, 0, z); CAMP.add(g);
  box(0.25, 1.2, 0.25, 0x4a3020, 1.08, g).position.y = 0.6; const c = inked(new THREE.ConeGeometry(1.0, 2.6, 8), toon(0x2a5a3a), 1.05, g); c.position.y = 2.3; const s = inked(new THREE.ConeGeometry(0.62, 1.0, 8), toon(0xf4f8ff), 1.05, g); s.position.y = 3.25; TREES.push({ g, s }); }
for (let i = 0; i < 18; i++) for (const side of [-1, 1]) { if (i > 8 && i < 12) continue; const x = side * 1.6 + (i > 11 ? 40 : 0) + (i > 8 && i <= 11 ? 80 : 0); const z = -6 + (i % 6) * 4;
  const g = new THREE.Group(); g.position.set(x, 0, z); CAMP.add(g); box(0.1, 2.6, 0.1, 0x2a2a30, 1.1, g).position.y = 1.3; const b = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 8), flat(0xfff0c0)); b.position.y = 2.7; g.add(b); }
const SNOW = (() => { const N = 900, a = new Float32Array(N * 3); for (let i = 0; i < N; i++) a.set([(rnd(i) - 0.5) * 30, rnd(i + 1) * 14, (rnd(i + 2) - 0.5) * 30 + 2], i * 3);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); const p = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 0.07 })); CAMP.add(p); return p; })();
const CWALK = bean(0x7a3a2a, { hair: 0x3a2414 }); CAMP.add(CWALK.g);
const STUDS = []; for (let i = 0; i < 6; i++) { const b = bean([0x2a6ad0, 0xc8141c, 0x3a9a5a, 0xe8c547, 0x7a4ab0, 0x2a2a30][i], { hair: [0x3a2414, 0x111111, 0xc89040, 0x6a3a1a, 0x222222, 0x8a5a2a][i] }); CAMP.add(b.g); STUDS.push(b); }
const BROOM = new THREE.Group(); CAMP.add(BROOM); box(0.05, 1.5, 0.05, 0x8a5a36, 1.1, BROOM).position.y = 0.75; box(0.4, 0.25, 0.12, 0xc8a050, 1.05, BROOM).position.y = 0.05;
const VEST = new THREE.Mesh(new THREE.CylinderGeometry(0.53, 0.53, 0.6, 24, 1, true), toon(0xff7a1a)); VEST.position.y = 0.95; CWALK.torso.add(VEST);
const LEAVES = []; for (let i = 0; i < 20; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(0.09, 6), toon([0xc8641c, 0xe8a030, 0x9a3a14][i % 3], { side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; CAMP.add(m); LEAVES.push(m); }

// =========================== MACHINE ROOM ===========================
const MACH = mkSet('machine');
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(14, 30), toon(0x2a3038)); fl.rotation.x = -Math.PI / 2; MACH.add(fl);
  for (let i = -6; i <= 6; i++) { const l = plane(14, 0.03, flat(0x1a1e24), MACH); l.rotation.x = -Math.PI / 2; l.position.set(0, 0.005, i * 1.2 - 6); }
  const wl = (w, x, z, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 5), toon(0x1c3440)); m.position.set(x, 2.5, z); m.rotation.y = ry; MACH.add(m); };
  wl(14, 0, -15, 0); wl(30, -4.2, 0, Math.PI / 2); wl(30, 4.2, 0, -Math.PI / 2); }
const CABS = [];
for (let i = 0; i < 12; i++) { const side = i % 2 ? 1 : -1, z = -2 - Math.floor(i / 2) * 1.6; const g = new THREE.Group(); g.position.set(side * 2.9, 0, z); g.rotation.y = -side * Math.PI / 2; MACH.add(g);
  box(1.3, 2.4, 0.9, 0xb8b4a8, 1.02, g).position.y = 1.2; const reels = [];
  for (const rx of [-0.3, 0.3]) { const r = inked(new THREE.CircleGeometry(0.24, 20), toon(0x2a2a30), 1.0, g); r.position.set(rx, 1.75, 0.46); const sp = box(0.3, 0.04, 0.01, 0xd8d0b8, 1.0, r); sp.position.z = 0.01; reels.push(r); }
  const lt = []; for (let k = 0; k < 8; k++) { const m = new THREE.Mesh(new THREE.CircleGeometry(0.035, 8), flat(0xffd23d)); m.position.set(-0.42 + k * 0.12, 1.05, 0.46); g.add(m); lt.push(m); }
  CABS.push({ g, reels, lt }); }
// terminal desk at the aisle end
const TERM = new THREE.Group(); TERM.position.set(0, 0, -11.5); MACH.add(TERM);
box(2.2, 0.08, 1.0, 0x6a6a74, 1.03, TERM).position.set(0, 0.8, 0); box(0.08, 0.8, 0.9, 0x4a4a54, 1.05, TERM).position.set(-1.0, 0.4, 0); box(0.08, 0.8, 0.9, 0x4a4a54, 1.05, TERM).position.set(1.0, 0.4, 0);
box(0.75, 0.62, 0.7, 0xd8cfb4, 1.03, TERM).position.set(0, 1.18, -0.15);
const MSCR = plane(0.56, 0.44, texMat(SCR), TERM); MSCR.position.set(0, 1.2, 0.205);
const MSCRL = new THREE.PointLight(0x5dff7a, 1.2, 3.5, 1.5); MSCRL.position.set(0, 1.3, 0.8); TERM.add(MSCRL);
// thick cable from the terminal to the wall
const CABLEPTS = [V3(0.3, 0.9, -0.5), V3(0.8, 0.1, -1.0), V3(2.2, 0.08, -2.4), V3(3.6, 0.6, -3.0), V3(3.9, 1.5, -3.2)].map(v => v.add(V3(0, 0, -11.5)));
const CABLEC = new THREE.CatmullRomCurve3(CABLEPTS); inked(new THREE.TubeGeometry(CABLEC, 60, 0.06, 10), toon(0x2a2a30), 1.25, MACH);
// wall network panel (unplug)
const PANEL = new THREE.Group(); PANEL.position.set(4.1, 0, -14.7); PANEL.rotation.y = -Math.PI / 2; MACH.add(PANEL);
box(1.6, 1.6, 0.2, 0x5a5a66, 1.03, PANEL).position.set(0.3, 1.6, 0);
const PLEDS = []; for (let k = 0; k < 10; k++) { const m = new THREE.Mesh(new THREE.CircleGeometry(0.05, 10), flat(0x7dff3a)); m.position.set(-0.3 + (k % 5) * 0.25, 2.15 - Math.floor(k / 5) * 0.18, 0.11); PANEL.add(m); PLEDS.push(m); }
const PLABEL = labelPlane('INTERNET', '#ffffff', 58, 512, 128, 1.2, 0.3); PLABEL.position.set(0.3, 2.5, 0.11); PANEL.add(PLABEL);
const PLUG = new THREE.Group(); PANEL.add(PLUG); box(0.34, 0.24, 0.3, 0x1c1c22, 1.06, PLUG).position.set(0, 0, 0.15);
const PLUGC = inked(new THREE.CylinderGeometry(0.07, 0.07, 1.2, 10), toon(0x2a2a30), 1.2, PLUG); PLUGC.rotation.x = Math.PI / 2; PLUGC.position.z = 0.85;
const SPARKS = []; for (let i = 0; i < 16; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 4), flat(0xffe060)); PANEL.add(m); SPARKS.push(m); }
const HAND = inked(new THREE.SphereGeometry(0.16, 14, 10), toon(0xf2dcc6), 1.1, PANEL); HAND.scale.set(1.2, 0.9, 1.0);
const SLEEVE = inked(new THREE.CylinderGeometry(0.13, 0.15, 0.9, 12), toon(0xf4f4f4), 1.1, PANEL); SLEEVE.rotation.x = Math.PI / 2;
const ADMINS = []; for (let i = 0; i < 3; i++) { const b = bean([0xf4f4f4, 0x3a6a8a, 0x6a6a74][i], { hair: [0x3a2414, 0x111111, 0xb0b0b0][i] }); MACH.add(b.g); ADMINS.push(b); }
const MWORM = makeWorm(0.45); MACH.add(MWORM.g);
const ALARML = new THREE.PointLight(0xff2a2a, 0, 16, 1.4); ALARML.position.set(0, 4.2, -7); MACH.add(ALARML);
const BEACON = inked(new THREE.SphereGeometry(0.18, 12, 8), toon(0xff3b30), 1.1, MACH); BEACON.position.set(0, 4.6, -9);

// =========================== COURT ===========================
const COURT = mkSet('court');
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(14, 16), toon(0x4a2e1e)); fl.rotation.x = -Math.PI / 2; COURT.add(fl);
  const w = new THREE.Mesh(new THREE.PlaneGeometry(14, 7), toon(0x3a2418)); w.position.set(0, 3.5, -5); COURT.add(w);
  for (let i = -3; i <= 3; i++) box(0.3, 6, 0.2, 0x5a3a24, 1.03, COURT).position.set(i * 1.8, 3, -4.9);
  box(4.2, 1.7, 1.2, 0x6a4028, 1.02, COURT).position.set(0, 0.85, -3.4); box(4.4, 0.12, 1.4, 0x7a4a30, 1.03, COURT).position.set(0, 1.74, -3.4);
  box(1.8, 0.08, 0.9, 0x7a4a30, 1.03, COURT).position.set(-0.2, 0.85, 0.6); box(0.08, 0.85, 0.08, 0x5a3a24, 1.05, COURT).position.set(-0.95, 0.42, 0.6); box(0.08, 0.85, 0.08, 0x5a3a24, 1.05, COURT).position.set(0.55, 0.42, 0.6);
  const seal = new THREE.Mesh(new THREE.CircleGeometry(0.9, 32), toon(0xc8a040)); seal.position.set(0, 4.3, -4.85); COURT.add(seal); const s2 = new THREE.Mesh(new THREE.CircleGeometry(0.7, 32), toon(0x8a6a28)); s2.position.set(0, 4.3, -4.84); COURT.add(s2);
  for (let r = 0; r < 2; r++) box(5, 0.5, 0.5, 0x5a3a24, 1.03, COURT).position.set(0, 0.5, 3.2 + r * 1.6); }
const JUDGE = bean(0x18181e, { hair: 0xd0d0d0 }); COURT.add(JUDGE.g);
const GAVEL = new THREE.Group(); COURT.add(GAVEL); { const h = inked(new THREE.CylinderGeometry(0.035, 0.035, 0.5, 8), toon(0x6a4028), 1.15, GAVEL); h.rotation.z = Math.PI / 2; h.position.x = -0.25;
  const hd = inked(new THREE.CylinderGeometry(0.09, 0.09, 0.3, 12), toon(0x5a3018), 1.1, GAVEL); hd.position.x = -0.5; }
JUDGE.arms[1].add(GAVEL); GAVEL.position.set(0, -0.55, 0.05); GAVEL.rotation.y = Math.PI / 2;
const BLOCK = inked(new THREE.CylinderGeometry(0.16, 0.18, 0.08, 16), toon(0x5a3018), 1.1, COURT); BLOCK.position.set(0.7, 1.84, -3.0);
const DEF = bean(0x2a3a5a, { hair: 0x3a2414 }); COURT.add(DEF.g); tie_(DEF, 0x8a1a1a);
const LAWYER = bean(0x2a2a30, { hair: 0x222222 }); COURT.add(LAWYER.g); tie_(LAWYER, 0x2a4a8a);
const AUD = []; for (let i = 0; i < 6; i++) { const b = bean([0x5a5a66, 0x7a3a2a, 0x2a5a7a, 0x8a7a5a, 0x3a3a44, 0x6a2a4a][i], { hair: [0x111111, 0x6a3a1a, 0xc89040, 0x222222, 0x8a5a2a, 0x3a2414][i] }); COURT.add(b.g); AUD.push(b); }
const VERD = [labelPlane('GUILTY', '#ff3b30', 120, 768, 200, 2.6, 0.68, '#101018'), labelPlane('NO PRISON', '#7dff3a', 104, 768, 200, 2.6, 0.68, '#101018'),
  labelPlane('3 YEARS\nPROBATION', '#ffd23d', 92, 768, 300, 2.4, 0.94, '#101018'), labelPlane('400 HOURS\nSERVICE', '#ffffff', 92, 768, 300, 2.4, 0.94, '#101018'), labelPlane('$10,050 FINE', '#ffd23d', 100, 768, 200, 2.6, 0.68, '#101018')];
VERD.forEach(v => COURT.add(v));
function tie_(b, color) { const t = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.34), flat(color)); t.position.set(0, 0.86, 0.51); b.torso.add(t);
  const c1 = new THREE.Mesh(new THREE.CircleGeometry(0.16, 3), flat(0xffffff)); c1.rotation.z = Math.PI; c1.position.set(0, 1.04, 0.505); b.torso.add(c1); }

// =========================== LECTURE HALL ===========================
const LECT = mkSet('lecture');
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), toon(0x3a3040)); fl.rotation.x = -Math.PI / 2; LECT.add(fl);
  const w = new THREE.Mesh(new THREE.PlaneGeometry(16, 7), toon(0x2a3a4a)); w.position.set(0, 3.5, -4); LECT.add(w);
  const cb = plane(5.2, 3.25, texMat(CHALK), LECT); cb.position.set(0, 2.9, -3.95); box(5.5, 0.12, 0.2, 0x8a6a40, 1.03, LECT).position.set(0, 1.22, -3.9);
  box(1.0, 1.1, 0.6, 0x7a4a30, 1.03, LECT).position.set(1.8, 0.55, -1.8);
  for (let r = 0; r < 4; r++) box(8, 0.4 + r * 0.45, 1.2, 0x4a3a30, 1.02, LECT).position.set(0, (0.4 + r * 0.45) / 2, 2.6 + r * 1.2); }
const PROF = bean(0x6a5a40, { hair: 0x8a8a8a }); LECT.add(PROF.g);
const PUPILS = []; for (let i = 0; i < 12; i++) { const b = bean([0x2a6ad0, 0xc8141c, 0x3a9a5a, 0xe8c547, 0x7a4ab0, 0x2a2a30, 0xd06a2a, 0x2a8a8a][i % 8], { hair: [0x3a2414, 0x111111, 0xc89040, 0x6a3a1a, 0x222222, 0x8a5a2a][i % 6] }); LECT.add(b.g); PUPILS.push(b); }
const SPOT = new THREE.SpotLight(0xfff0d0, 0, 14, 0.45, 0.5, 1); SPOT.position.set(0, 7, 2); SPOT.target.position.set(0, 0, -1.5); LECT.add(SPOT); LECT.add(SPOT.target);
const YESB = labelPlane('YES', '#7dff3a', 150, 512, 256, 1.6, 0.8, '#101018'), NOB = labelPlane('NO', '#ff3b30', 150, 512, 256, 1.6, 0.8, '#101018');
LECT.add(YESB); LECT.add(NOB); const QB = labelPlane('PRISON?', '#ffffff', 130, 768, 220, 2.8, 0.8, '#101018'); LECT.add(QB);
