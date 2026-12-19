// =====================================================================
// film11 — "This 'I love you' email broke 50 million computers" (ILOVEYOU / Love Bug, 4 May 2000)
// =====================================================================
import * as topojson from '/render/node_modules/topojson-client/src/index.js';
const LAND = await (await fetch('/render/node_modules/world-atlas/land-110m.json')).json();
const LANDGEO = topojson.feature(LAND, LAND.objects.land);
// equirectangular land mask (2048x1024)
const LM = document.createElement('canvas'); LM.width = 2048; LM.height = 1024;
{ const c = LM.getContext('2d'); c.fillStyle = '#000'; c.fillRect(0, 0, 2048, 1024); c.fillStyle = '#fff';
  const P = ([lo, la]) => [(lo + 180) / 360 * 2048, (90 - la) / 180 * 1024];
  for (const f of LANDGEO.features) { const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
    for (const poly of polys) { c.beginPath(); for (const ring of poly) { ring.forEach((pt, i) => { const [x, y] = P(pt); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); } c.fill('evenodd'); } } }
const LMD = LM.getContext('2d').getImageData(0, 0, 2048, 1024).data;
const isLand = (lo, la) => { const x = Math.floor((lo + 180) / 360 * 2047), y = Math.floor((90 - la) / 180 * 1023); return LMD[(y * 2048 + x) * 4] > 128; };
const MANILA = [121.0, 14.6];
const gc = (a, b) => { const r = Math.PI / 180; const [l1, p1] = [a[0] * r, a[1] * r], [l2, p2] = [b[0] * r, b[1] * r];
  return Math.acos(clamp(Math.sin(p1) * Math.sin(p2) + Math.cos(p1) * Math.cos(p2) * Math.cos(l1 - l2), -1, 1)); };
const DOTS = []; for (let la = -58; la <= 80; la += 2.4) for (let lo = -180; lo < 180; lo += 2.4) if (isLand(lo, la)) DOTS.push([lo, la, gc([lo, la], MANILA)]);

// generic board factory (each has its own texture)
function mkBoardT(parent, w, h, cw = 640, ch = 760) { const T = canvasTex(cw, ch); const g = new THREE.Group(); parent.add(g);
  box(w + 0.1, h + 0.1, 0.06, 0x07070c, 1.0, g); const m = plane(w, h, texMat(T), g); m.position.z = 0.07; return { g, T, key: '', cw, ch }; }
function drawBoard(B, top, n, bottom, col) { const key = top + n + bottom + col; if (key === B.key) return; B.key = key; const c = B.T.x, W = B.cw, H = B.ch;
  c.fillStyle = '#0a0a0e'; rr(c, 4, 4, W - 8, H - 8, 40); c.fill(); c.strokeStyle = col; c.lineWidth = 16; rr(c, 10, 10, W - 20, H - 20, 36); c.stroke(); c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  c.font = '700 68px Space Grotesk, sans-serif'; c.fillStyle = '#ffffff'; top.split('\n').forEach((l, k) => c.fillText(l, W / 2, 120 + k * 74));
  let fs = 200; c.font = `700 ${fs}px Space Grotesk, sans-serif`; while (c.measureText(n).width > W - 70) { fs -= 6; c.font = `700 ${fs}px Space Grotesk, sans-serif`; } c.fillStyle = col; c.fillText(n, W / 2, H * 0.55);
  c.font = '700 62px Space Grotesk, sans-serif'; c.fillStyle = '#b8b8c4'; bottom.split('\n').forEach((l, k) => c.fillText(l, W / 2, H * 0.75 + k * 74)); B.T.t.needsUpdate = true; }

// ============================ shared: the CRT screen texture ============================
const SCR = canvasTex(1024, 800); let scrKey = '';
const PINK = '#ff3d7f';
function winFrame(c, x, y, w, h, title, col = '#0a3a8a') { c.fillStyle = '#d4d0c8'; c.fillRect(x, y, w, h); c.fillStyle = col; c.fillRect(x + 6, y + 6, w - 12, 54);
  c.fillStyle = '#fff'; c.font = '700 36px Inter, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(title, x + 22, y + 34);
  c.fillStyle = '#d4d0c8'; c.fillRect(x + w - 58, y + 14, 40, 38); c.fillStyle = '#111'; c.font = '700 30px Inter, sans-serif'; c.fillText('x', x + w - 46, y + 33);
  c.strokeStyle = '#404040'; c.lineWidth = 4; c.strokeRect(x + 2, y + 2, w - 4, h - 4); }
function cursor(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#fff'; c.strokeStyle = '#000'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 64); c.lineTo(16, 50); c.lineTo(28, 76); c.lineTo(38, 71); c.lineTo(27, 46); c.lineTo(48, 46); c.closePath(); c.fill(); c.stroke(); c.restore(); }
function bugIcon(c, x, y, s) { heart(c, x, y - s * 0.45, s, '#e8203a'); c.fillStyle = '#fff'; c.beginPath(); c.arc(x - s * 0.16, y - s * 0.05, s * 0.11, 0, 7); c.arc(x + s * 0.16, y - s * 0.05, s * 0.11, 0, 7); c.fill();
  c.fillStyle = '#111'; c.beginPath(); c.arc(x - s * 0.14, y - s * 0.03, s * 0.05, 0, 7); c.arc(x + s * 0.18, y - s * 0.03, s * 0.05, 0, 7); c.fill();
  c.strokeStyle = '#111'; c.lineWidth = Math.max(2, s * 0.05); c.beginPath(); c.arc(x, y + s * 0.06, s * 0.14, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke(); }
function photo(c, x, y, w, h, v) { const skies = ['#7ec8f0', '#ffb070', '#9ad0a0', '#c0a0f0', '#70d8e0', '#f0a0b8']; c.fillStyle = skies[v % 6]; c.fillRect(x, y, w, h);
  c.fillStyle = '#ffe14a'; c.beginPath(); c.arc(x + w * 0.75, y + h * 0.3, h * 0.13, 0, 7); c.fill();
  c.fillStyle = ['#3a7a4a', '#5a4a8a', '#2a6a7a'][v % 3]; c.beginPath(); c.moveTo(x, y + h); c.lineTo(x + w * 0.35, y + h * 0.4); c.lineTo(x + w * 0.6, y + h * 0.75); c.lineTo(x + w * 0.8, y + h * 0.5); c.lineTo(x + w, y + h); c.fill();
  c.strokeStyle = '#fff'; c.lineWidth = 8; c.strokeRect(x, y, w, h); }
const CONTACTS = ['Mom', 'Dad', 'Boss', 'Alex', 'Grandma', 'Coach', 'Erik', 'Sam'];
function drawScreen(mode, k = 0, t = 0) {
  const key = mode + Math.round(k * 40) + (mode === 'crash' ? Math.floor(t * 8) : 0); if (key === scrKey) return; scrKey = key; const c = SCR.x, W = 1024, H = 800;
  c.textBaseline = 'middle';
  if (mode === 'crash') {
    c.fillStyle = Math.floor(t * 4) % 2 ? '#a0001a' : '#d00a2a'; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 9; i++) { const x = 40 + rnd(i * 3.1) * 520, y = 30 + rnd(i * 7.7) * 430; winFrame(c, x, y, 440, 230, 'ERROR', '#8a0010');
      bugIcon(c, x + 80, y + 150, 80); c.fillStyle = '#111'; c.font = '700 34px Inter, sans-serif'; c.textAlign = 'left'; c.fillText(['File missing', 'Out of memory', 'Mail failed'][i % 3], x + 150, y + 150); }
    c.fillStyle = 'rgba(0,0,0,0.55)'; c.fillRect(0, 300, W, 200);
    c.font = '700 150px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.lineWidth = 16; c.strokeStyle = '#07070c'; c.strokeText('ILOVEYOU', W / 2, 402); c.fillStyle = PINK; c.fillText('ILOVEYOU', W / 2, 402);
  } else if (mode === 'inbox' || mode === 'subject') {
    c.fillStyle = '#3a6ea5'; c.fillRect(0, 0, W, H); winFrame(c, 20, 20, W - 40, H - 40, 'Inbox - Mail');
    c.fillStyle = '#fff'; c.fillRect(40, 96, W - 80, H - 136);
    c.fillStyle = '#e6e6e6'; c.fillRect(40, 96, W - 80, 64); c.fillStyle = '#333'; c.font = '600 34px Inter, sans-serif'; c.textAlign = 'left'; c.fillText('From', 64, 128); c.fillText('Subject', 330, 128);
    if (mode === 'inbox') {
      const rows = [['A friend', 'ILOVEYOU'], ['Mom', 'Dinner sunday?'], ['Work', 'Meeting moved'], ['Erik', 'lol look at this'], ['Shop', 'Your order']];
      const slide = clamp(k * 3) ; rows.forEach((r, i) => { const y = 165 + i * 112 + (i === 0 ? 0 : 0) - (1 - slide) * (i === 0 ? 112 : 0); if (i === 0 && slide <= 0) return;
        const hot = i === 0; if (hot) { c.fillStyle = Math.floor(t * 3) % 2 && k > 0.4 ? '#ffd6e4' : '#fff0f5'; c.fillRect(44, y, W - 88, 104); }
        c.fillStyle = hot ? '#c0002a' : '#222'; c.font = `${hot ? 700 : 600} ${hot ? 50 : 42}px Inter, sans-serif`; c.fillText(r[0], 64, y + 52); c.fillText(r[1], 330, y + 52);
        if (hot) { heart(c, W - 110, y + 26, 54, PINK); } c.fillStyle = '#ddd'; c.fillRect(44, y + 106, W - 88, 3); });
      if (k > 0.55) cursor(c, lerp(700, 560, clamp((k - 0.55) * 3)), lerp(600, 220, clamp((k - 0.55) * 3)));
    } else {
      c.fillStyle = '#111'; c.font = '600 40px Inter, sans-serif'; c.fillText('Subject:', 70, 215);
      c.font = '700 120px Space Grotesk, sans-serif'; c.fillStyle = '#c0002a'; c.fillText('ILOVEYOU', 70, 330); heart(c, 840, 268, 110, PINK);
      c.fillStyle = '#333'; c.font = '600 44px Inter, sans-serif'; c.fillText('kindly check the attached', 70, 480); c.fillText('LOVELETTER coming from me.', 70, 545);
      c.fillStyle = '#f0f0f0'; c.fillRect(70, 610, 640, 110); c.strokeStyle = '#999'; c.lineWidth = 3; c.strokeRect(70, 610, 640, 110);
      c.fillStyle = '#fff'; c.fillRect(92, 625, 62, 80); c.strokeStyle = '#555'; c.strokeRect(92, 625, 62, 80); c.fillStyle = '#111'; c.font = '700 34px Inter, sans-serif'; c.fillText('LOVE-LETTER...', 175, 665);
    }
  } else if (mode === 'attach') {
    c.fillStyle = '#3a6ea5'; c.fillRect(0, 0, W, H); winFrame(c, 20, 20, W - 40, H - 40, 'Attachment');
    c.fillStyle = '#fff'; c.fillRect(40, 96, W - 80, H - 136);
    const sel = k > 0.75; // double-click highlight
    c.fillStyle = sel ? '#0a3a8a' : '#fff'; c.fillRect(W / 2 - 170, 150, 340, 330);
    c.fillStyle = '#fff'; c.fillRect(W / 2 - 95, 180, 190, 250); c.strokeStyle = '#333'; c.lineWidth = 6; c.strokeRect(W / 2 - 95, 180, 190, 250);
    c.fillStyle = '#999'; for (let i = 0; i < 6; i++) c.fillRect(W / 2 - 65, 225 + i * 32, 130 - (i % 2) * 40, 10); heart(c, W / 2 + 40, 375, 50, PINK);
    c.textAlign = 'center'; c.fillStyle = sel ? '#0a3a8a' : '#111'; c.font = '700 52px Inter, sans-serif'; c.fillText('LOVE-LETTER-FOR-YOU.TXT', W / 2, 545);
    if (k > 0.35) { c.fillStyle = '#d0001a'; c.font = '700 40px Inter, sans-serif'; c.fillText('hidden ending: .vbs  (a program!)', W / 2, 620); }
    cursor(c, lerp(860, W / 2 + 20, clamp(k * 2.2)), lerp(720, 330, clamp(k * 2.2)), 1.4);
  } else if (mode === 'eat') {
    c.fillStyle = '#3a6ea5'; c.fillRect(0, 0, W, H); winFrame(c, 20, 20, W - 40, H - 40, 'My Pictures');
    c.fillStyle = '#fff'; c.fillRect(40, 96, W - 80, H - 136);
    const n = Math.floor(k * 7.5);
    for (let i = 0; i < 6; i++) { const x = 70 + (i % 3) * 305, y = 125 + Math.floor(i / 3) * 315;
      if (i < n) { c.fillStyle = '#ffe8ee'; c.fillRect(x, y, 270, 210); bugIcon(c, x + 135, y + 110, 130 + Math.sin(t * 9 + i) * 8); }
      else photo(c, x, y, 270, 210, i);
      c.fillStyle = i < n ? '#c0002a' : '#111'; c.font = '700 30px Inter, sans-serif'; c.textAlign = 'center'; c.fillText(i < n ? 'photo.jpg.vbs' : `photo${i + 1}.jpg`, x + 135, y + 250); }
  } else if (mode === 'contacts') {
    c.fillStyle = '#3a6ea5'; c.fillRect(0, 0, W, H); winFrame(c, 20, 20, W - 40, H - 40, 'Sending to ALL contacts...', '#8a0010');
    c.fillStyle = '#fff'; c.fillRect(40, 96, W - 80, H - 136);
    const n = Math.floor(k * 9.5);
    CONTACTS.forEach((nm, i) => { const x = 70 + (i % 2) * 460, y = 130 + Math.floor(i / 2) * 150;
      c.fillStyle = i < n ? '#ffe0e8' : '#f2f2f2'; c.fillRect(x, y, 430, 125); c.fillStyle = '#7a8aa0'; c.beginPath(); c.arc(x + 62, y + 62, 40, 0, 7); c.fill();
      c.fillStyle = '#111'; c.font = '700 48px Inter, sans-serif'; c.textAlign = 'left'; c.fillText(nm, x + 125, y + 48);
      c.font = '700 32px Inter, sans-serif'; c.fillStyle = i < n ? '#c0002a' : '#888'; c.fillText(i < n ? 'SENT: ILOVEYOU' : 'waiting...', x + 125, y + 92); });
  } else if (mode === 'blank') { c.fillStyle = '#3a6ea5'; c.fillRect(0, 0, W, H); }
  else if (mode === 'dialup') { c.fillStyle = '#0a0a40'; c.fillRect(0, 0, W, H); winFrame(c, 110, 160, W - 220, 470, 'Dial-up Connection');
    c.fillStyle = '#111'; c.font = '700 54px Inter, sans-serif'; c.textAlign = 'center'; c.fillText(k < 0.5 ? 'Dialing...' : 'Enter password:', W / 2, 330);
    c.fillStyle = '#fff'; c.fillRect(220, 410, W - 440, 90); c.strokeStyle = '#555'; c.lineWidth = 4; c.strokeRect(220, 410, W - 440, 90); c.fillStyle = '#111'; c.fillText(k < 0.5 ? '' : '********', W / 2, 458); }
  SCR.t.needsUpdate = true;
}
const SCRM = texMat(SCR);
function mkCRT(parent, s = 1, mat = SCRM) { const g = new THREE.Group(); parent.add(g);
  box(0.74 * s, 0.62 * s, 0.12 * s, 0xd8d2bc, 1.03, g).position.z = 0.0;           // bezel
  box(0.56 * s, 0.5 * s, 0.5 * s, 0xcbc4aa, 1.03, g).position.z = -0.3 * s;        // tube
  box(0.36 * s, 0.05 * s, 0.32 * s, 0xcbc4aa, 1.03, g).position.set(0, -0.34 * s, -0.15 * s);
  const scr = plane(0.62 * s, 0.484 * s, mat, g); scr.position.set(0, 0.02 * s, 0.065 * s);
  const led = plane(0.025 * s, 0.025 * s, flat(0x40ff60), g); led.position.set(0.3 * s, -0.27 * s, 0.065 * s); g.scr = scr; return g; }

// ============================ the Love Bug (original villain) ============================
const ENVT = canvasTex(256, 172);
{ const c = ENVT.x; c.fillStyle = '#fbf6ec'; c.fillRect(0, 0, 256, 172); c.strokeStyle = '#c9b99a'; c.lineWidth = 6; c.beginPath(); c.moveTo(4, 4); c.lineTo(128, 100); c.lineTo(252, 4); c.stroke();
  c.strokeStyle = '#07070c'; c.lineWidth = 10; c.strokeRect(5, 5, 246, 162); heart(c, 128, 72, 56, '#e8203a'); ENVT.t.needsUpdate = true; }
const ENVM = [toon(0xfbf6ec), toon(0xfbf6ec), toon(0xfbf6ec), toon(0xfbf6ec), new THREE.MeshBasicMaterial({ map: ENVT.t, toneMapped: false }), new THREE.MeshBasicMaterial({ map: ENVT.t, toneMapped: false })];
const ENVGEO = new THREE.BoxGeometry(0.36, 0.24, 0.02);
function mkEnvs(parent, n) { const a = []; for (let i = 0; i < n; i++) { const m = new THREE.Mesh(ENVGEO, ENVM); m.userData.seed = rnd(i * 4.1 + 0.7); parent.add(m); a.push(m); } return a; }
function heartGeo(depth = 25) { const s = new THREE.Shape(); s.moveTo(25, 25); s.bezierCurveTo(25, 25, 20, 0, 0, 0); s.bezierCurveTo(-30, 0, -30, 35, -30, 35); s.bezierCurveTo(-30, 55, -10, 77, 25, 95);
  s.bezierCurveTo(60, 77, 80, 55, 80, 35); s.bezierCurveTo(80, 35, 80, 0, 50, 0); s.bezierCurveTo(35, 0, 25, 25, 25, 25);
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: 9, bevelSize: 7, bevelSegments: 5, curveSegments: 24 }); g.translate(-25, -47.5, -depth / 2); g.rotateZ(Math.PI); g.scale(0.012, 0.012, 0.012); return g; }
const HEARTGEO = heartGeo();
function mkBug() {
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body); body.position.y = 0.95;
  inked(HEARTGEO, toon(0xe8203a), 1.05, body);
  const shine = new THREE.Mesh(new THREE.CircleGeometry(0.09, 16), flat(0xffb0c0)); shine.position.set(0.32, 0.3, 0.27); body.add(shine);
  const eyes = [];
  for (const sx of [-1, 1]) { const e = new THREE.Group(); e.position.set(sx * 0.2, 0.08, 0.26); body.add(e);
    const w = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), flat(0xffffff)); w.scale.set(1, 1.1, 0.45); e.add(w);
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 10), flat(0x111111)); p.position.set(0, -0.01, 0.06); e.add(p);
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.05, 0.03), flat(0x07070c)); brow.position.set(0, 0.15, 0.06); e.add(brow);
    eyes.push({ e, w, p, brow, sx }); }
  const mouth = new THREE.Mesh(new THREE.CircleGeometry(0.15, 24, Math.PI, Math.PI), flat(0x2a0008)); mouth.position.set(0, -0.12, 0.27); body.add(mouth);
  const teeth = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.04), flat(0xffffff)); teeth.position.set(0, -0.135, 0.272); body.add(teeth);
  const legs = [];
  for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { const piv = new THREE.Group(); piv.position.set(sx * 0.42, -0.2 - i * 0.05, 0.1 - i * 0.12); body.add(piv);
    const l = inked(new THREE.CapsuleGeometry(0.045, 0.55, 4, 8), toon(0x1a1a22), 1.15, piv); l.position.set(sx * 0.22, -0.22, 0); l.rotation.z = sx * 0.9;
    const f = inked(new THREE.SphereGeometry(0.07, 10, 8), toon(0x1a1a22), 1.1, piv); f.position.set(sx * 0.42, -0.5, 0); legs.push({ piv, sx, i }); }
  for (const sx of [-1, 1]) { const a = inked(new THREE.CylinderGeometry(0.02, 0.02, 0.4, 6), toon(0x1a1a22), 1.2, body); a.position.set(sx * 0.3, 0.6, 0); a.rotation.z = -sx * 0.4;
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 10), flat(0xff6a9a)); tip.position.set(sx * 0.39, 0.8, 0); body.add(tip); }
  return { g, body, eyes, mouth, teeth, legs };
}
function poseBug(B, t, o = {}) {
  const ex = o.expr ?? 'evil'; const wk = o.walk ?? null;
  B.legs.forEach(({ piv, sx, i }) => { piv.rotation.x = wk != null ? Math.sin(wk + i * 2.1 + (sx > 0 ? Math.PI : 0)) * 0.5 : Math.sin(t * 3 + i) * 0.08; piv.rotation.z = o.legUp ? -sx * 0.9 : 0; });
  B.body.position.y = 0.95 + (wk != null ? Math.abs(Math.sin(wk * 2)) * 0.05 : Math.sin(t * 2.2) * 0.03) + (o.hop ?? 0);
  B.body.rotation.set(o.pitch ?? 0, o.turn ?? 0, (o.tilt ?? 0) + Math.sin(t * 1.7) * 0.04);
  B.eyes.forEach(({ w, p, brow, sx }) => { const bl = (t % 3.1) / 3.1 > 0.95 ? 0.15 : 1; const sh = ex === 'shock' ? 1.3 : 1;
    w.scale.set(sh, 1.1 * sh * bl, 0.45); p.scale.setScalar(ex === 'shock' ? 0.6 : 1); p.position.x = (o.look ?? 0) * 0.04;
    brow.visible = ex !== 'happy'; brow.rotation.z = ex === 'evil' ? sx * -0.45 : ex === 'shock' ? sx * 0.25 : 0; brow.position.y = ex === 'shock' ? 0.19 : 0.13; });
  B.mouth.scale.set(ex === 'shock' ? 0.6 : 1, ex === 'evil' ? 1 + (o.laugh ?? 0) * Math.abs(Math.sin(t * 14)) * 0.5 : ex === 'shock' ? 1.6 : 0.7, 1);
  B.mouth.rotation.z = ex === 'shock' ? Math.PI : 0; B.teeth.visible = ex === 'evil';
  B.g.scale.setScalar(o.scale ?? 1);
}

// ============================ VOID (red cyber world) ============================
const VOID = mkSet('void');
mkFloor(VOID, 80, 80, 0x10060c);
{ const g = new THREE.GridHelper(80, 80, 0xff3d7f, 0x3a1020); g.position.y = 0.01; g.material.transparent = true; g.material.opacity = 0.5; VOID.add(g); }
const VSTAR = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: 900 }, (_, i) => [(rnd(i) - 0.5) * 60, rnd(i + 5) * 25, -8 - rnd(i + 9) * 30]).flat(), 3)), new THREE.PointsMaterial({ color: 0xffa0c0, size: 3, sizeAttenuation: false }));
VOID.add(VSTAR);
const VLIGHT = new THREE.PointLight(0xff4d7a, 30, 18, 1.4); VLIGHT.position.set(0, 4, 3); VOID.add(VLIGHT);
const BIGCRT = mkCRT(VOID, 3.2); BIGCRT.position.set(0, 1.25, -0.6);
const BUG = mkBug(); VOID.add(BUG.g);
const VENV = mkEnvs(VOID, 46);
// pile of CRTs (x = 9)
const PILE = new THREE.Group(); PILE.position.set(9, 0, 0); VOID.add(PILE);
const PILEM = new THREE.MeshBasicMaterial({ map: SCR.t, toneMapped: false });
[[-0.75, 0.38, 0, 0.1], [0.75, 0.38, 0.05, -0.12], [0, 0.38, 0.4, 0], [-0.4, 1.12, 0.15, 0.2], [0.42, 1.12, 0.2, -0.18], [0, 1.86, 0.25, 0.05]].forEach(([x, y, z, r]) => { const m = mkCRT(PILE, 1.2, PILEM); m.position.set(x, y, z); m.rotation.y = r; });
const BOARD1 = mkBoardT(VOID, 1.7, 2.02); BOARD1.g.position.set(0, 3.0, -1.2);
const BOARD2 = mkBoardT(VOID, 1.7, 0.9, 640, 340); const BOARD3 = mkBoardT(VOID, 1.7, 0.9, 640, 340);
function drawTag(B, text, col) { const key = text + col; if (B.key === key) return; B.key = key; const c = B.T.x;
  c.fillStyle = '#0a0a0e'; rr(c, 4, 4, 632, 332, 40); c.fill(); c.strokeStyle = col; c.lineWidth = 16; rr(c, 10, 10, 620, 320, 36); c.stroke();
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '700 150px Space Grotesk, sans-serif'; c.fillStyle = col; c.fillText(text, 320, 178); B.T.t.needsUpdate = true; }
const BILLT = canvasTex(256, 128);
{ const c = BILLT.x; c.fillStyle = '#7fc46a'; c.fillRect(0, 0, 256, 128); c.strokeStyle = '#2f6a2a'; c.lineWidth = 8; c.strokeRect(8, 8, 240, 112);
  c.fillStyle = '#c8eab8'; c.beginPath(); c.arc(128, 64, 38, 0, 7); c.fill(); c.fillStyle = '#2f6a2a'; c.font = '700 64px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('$', 128, 66); BILLT.t.needsUpdate = true; }
const BILLM = new THREE.MeshBasicMaterial({ map: BILLT.t, side: THREE.DoubleSide, toneMapped: false, transparent: true });
const BILLS = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.23), BILLM.clone()); m.userData.seed = rnd(i * 3.7 + 1); VOID.add(m); BILLS.push(m); }
const FIRE = []; for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.5, 8), flat(i % 3 ? 0xff8a1a : 0xffd23d, { transparent: true })); m.userData.seed = rnd(i * 2.3 + 4); VOID.add(m); FIRE.push(m); }

// ============================ DESK (your room, May 2000, morning) ============================
const DESK = mkSet('desk');
mkFloor(DESK, 20, 20, 0x7a5a44);
mkWall(DESK, 12, 6, 0, 3, -2.4, 0, 0xb8c8a0);
mkWall(DESK, 12, 6, -3.2, 3, 0, Math.PI / 2, 0xa8b890);
{ const win = new THREE.Group(); win.position.set(1.6, 2.2, -2.38); DESK.add(win); box(1.5, 1.2, 0.06, 0xf4f0e6, 1.02, win); const sk = plane(1.32, 1.02, flat(0x9ad4ff), win); sk.position.z = 0.04;
  const sun = new THREE.Mesh(new THREE.CircleGeometry(0.12, 20), flat(0xffe58a)); sun.position.set(0.35, 0.2, 0.05); win.add(sun);
  const bar1 = plane(0.05, 1.02, flat(0xf4f0e6), win); bar1.position.z = 0.05; const bar2 = plane(1.32, 0.05, flat(0xf4f0e6), win); bar2.position.z = 0.05; }
{ const pT = canvasTex(256, 360); const c = pT.x; c.fillStyle = '#2a2a6a'; c.fillRect(0, 0, 256, 360); c.fillStyle = '#ffcf3d'; c.beginPath(); c.arc(128, 140, 70, 0, 7); c.fill(); c.fillStyle = '#ff6a5a'; c.fillRect(30, 250, 196, 26); c.fillRect(60, 292, 136, 18); pT.t.needsUpdate = true;
  const p = plane(0.7, 0.98, texMat(pT), DESK); p.position.set(-1.4, 2.3, -2.37); }
const DESKTOP = box(1.9, 0.08, 0.85, 0x8a6a4a, 1.02, DESK); DESKTOP.position.set(0, 0.76, 0);
for (const [x, z] of [[-0.88, -0.36], [0.88, -0.36], [-0.88, 0.36], [0.88, 0.36]]) box(0.06, 0.74, 0.06, 0x5a4030, 1.02, DESK).position.set(x, 0.37, z);
const DCRT = mkCRT(DESK, 1.0); DCRT.position.set(0.5, 1.16, -0.05); DCRT.rotation.y = -0.95;
const KEYB = box(0.5, 0.04, 0.18, 0xd8d2bc, 1.04, DESK); KEYB.position.set(-0.05, 0.82, 0.18); KEYB.rotation.y = -0.3;
const MOUSE = box(0.07, 0.04, 0.11, 0xd8d2bc, 1.06, DESK); MOUSE.position.set(0.3, 0.82, 0.26);
const MUG = inked(new THREE.CylinderGeometry(0.06, 0.06, 0.14, 16), toon(0xff6a5a), 1.06, DESK); MUG.position.set(-0.65, 0.87, 0.1);
const YOU = bean(0x3a8fd9, { hair: 0x4a3020 }); DESK.add(YOU.g);
// close-up CRT for screen inserts (x = 12)
const ICRT = mkCRT(DESK, 1.55); ICRT.position.set(12, 1.2, 0);
const IDESK = box(2.4, 0.08, 1.2, 0x8a6a4a, 1.02, DESK); IDESK.position.set(12, 0.62, 0.2);
mkWall(DESK, 6, 6, 12, 3, -1.0, 0, 0xb8c8a0);
const HAND = new THREE.Group(); DESK.add(HAND);
{ const arm = inked(new THREE.CapsuleGeometry(0.11, 0.6, 6, 10), toon(0x3a8fd9), 1.1, HAND); arm.rotation.x = Math.PI / 2; arm.position.z = 0.45;
  const h = inked(new THREE.SphereGeometry(0.13, 14, 10), toon(SKIN), 1.1, HAND); h.position.z = 0.08; }
const BMOUSE = box(0.16, 0.08, 0.24, 0xd8d2bc, 1.05, DESK);
const DREDL = new THREE.PointLight(0xff2a40, 0, 8, 1.2); DREDL.position.set(0.3, 1.6, 0.8); DESK.add(DREDL);

// ============================ GLOBE (space) ============================
const GLOBE = mkSet('globe');
const GT = canvasTex(2048, 1024); let gtKey = -1;
function drawGlobe(u) { const q = Math.round(u * 60); if (q === gtKey) return; gtKey = q; const c = GT.x;
  c.fillStyle = '#0b1e4a'; c.fillRect(0, 0, 2048, 1024); c.strokeStyle = 'rgba(120,170,255,0.18)'; c.lineWidth = 2;
  for (let lo = -180; lo <= 180; lo += 30) { const x = (lo + 180) / 360 * 2048; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 1024); c.stroke(); }
  for (let la = -60; la <= 60; la += 30) { const y = (90 - la) / 180 * 1024; c.beginPath(); c.moveTo(0, y); c.lineTo(2048, y); c.stroke(); }
  const R = u * Math.PI * 1.05;
  for (const [lo, la, d] of DOTS) { const x = (lo + 180) / 360 * 2048, y = (90 - la) / 180 * 1024; const inf = d < R; const edge = inf && d > R - 0.15;
    c.fillStyle = edge ? '#ffd0dc' : inf ? '#ff2a50' : '#3ad0c8'; c.beginPath(); c.arc(x, y, edge ? 6 : 5, 0, 7); c.fill(); }
  const [mx, my] = [(MANILA[0] + 180) / 360 * 2048, (90 - MANILA[1]) / 180 * 1024];
  c.fillStyle = '#fff'; c.beginPath(); c.arc(mx, my, 12, 0, 7); c.fill(); c.strokeStyle = '#ff2a50'; c.lineWidth = 6; c.beginPath(); c.arc(mx, my, 22 + (u * 400 % 30), 0, 7); c.stroke();
  GT.t.needsUpdate = true; }
const EARTH = new THREE.Group(); GLOBE.add(EARTH);
EARTH.add(new THREE.Mesh(new THREE.SphereGeometry(2, 64, 48), new THREE.MeshBasicMaterial({ map: GT.t, toneMapped: false })));
{ const at = new THREE.Mesh(new THREE.SphereGeometry(2.12, 48, 32), new THREE.MeshBasicMaterial({ color: 0x5aa0ff, transparent: true, opacity: 0.12, side: THREE.BackSide })); GLOBE.add(at); }
const ll2v = (lo, la, r) => { const phi = (lo + 180) / 180 * Math.PI, th = (90 - la) / 180 * Math.PI; return V3(-r * Math.cos(phi) * Math.sin(th), r * Math.cos(th), r * Math.sin(phi) * Math.sin(th)); };
const ARCS = [[114.2, 22.3], [103.8, 1.35], [151.2, -33.9], [77.2, 28.6], [-0.13, 51.5], [4.35, 50.85], [8.7, 50.1], [-77.0, 38.9], [-74.0, 40.7], [-122.4, 37.8], [-46.6, -23.5], [37.6, 55.75]].map(([lo, la], i) => {
  const a = ll2v(...MANILA, 2.01), b = ll2v(lo, la, 2.01); const mid = a.clone().add(b).multiplyScalar(0.5); mid.setLength(2.0 + 0.35 + a.distanceTo(b) * 0.25);
  const g = new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, mid, b), 48, 0.014, 6, false); const m = new THREE.Mesh(g, flat(0xff3d7f)); EARTH.add(m);
  const pin = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), flat(0xffffff)); pin.position.copy(b); EARTH.add(pin);
  return { m, n: g.index.count, d: gc(MANILA, [lo, la]), pin }; });
const SUNL = new THREE.Mesh(new THREE.SphereGeometry(6, 24, 16), flat(0xfff0b0)); SUNL.position.set(-40, 10, -60); GLOBE.add(SUNL);
const GENV = mkEnvs(GLOBE, 24);

// ============================ OFFICE (workers + server corner) ============================
const OFFICE = mkSet('office');
mkFloor(OFFICE, 60, 40, 0x3a4a5a);
mkWall(OFFICE, 40, 8, 0, 4, -7, 0, 0x2a3446);
{ for (let i = 0; i < 6; i++) { const l = plane(1.6, 0.15, flat(0xf0f6ff), OFFICE); l.rotation.x = Math.PI / 2; l.position.set(-2.5 + (i % 2) * 5, 3.6, -5 + Math.floor(i / 2) * 3); } }
const WORKERS = [];
const WCOL = [0x5a7ad8, 0xd85a7a, 0x5ab87a, 0xd8a03a, 0x8a5ad8, 0x3ab8c0, 0xc86a3a, 0x6a8a9a, 0xb84a8a];
for (let r = 0; r < 3; r++) for (let cI = 0; cI < 3; cI++) { const i = r * 3 + cI; const x = (cI - 1) * 1.9, z = -1.2 - r * 2.2;
  const d = box(1.3, 0.06, 0.7, 0x9aa2ae, 1.02, OFFICE); d.position.set(x, 0.74, z);
  const mon = box(0.5, 0.42, 0.4, 0xd8d2bc, 1.03, OFFICE); mon.position.set(x + 0.45, 1.0, z + 0.05);
  const glow = plane(0.66, 0.56, flat(0x5aa0ff, { transparent: true, opacity: 0.85 }), OFFICE); glow.position.set(x + 0.45, 1.0, z - 0.17);
  const err = labelPlane('ERROR', '#ffffff', 60, 300, 120, 0.6, 0.24, '#d0001a', '#07070c'); err.position.set(x + 0.45, 1.45, z + 0.05); OFFICE.add(err);
  const b = bean(WCOL[i], { hair: [0x2a1d14, 0x6a4a2a, 0x111111, 0xd8b060][i % 4] }); b.g.position.set(x - 0.3, -0.25, z - 0.55); OFFICE.add(b.g);
  WORKERS.push({ b, glow, err, x, z, r, cI }); }
// server corner (local coords, group at x = 20)
const SRV = new THREE.Group(); SRV.position.set(20, 0, 0); OFFICE.add(SRV);
mkWall(SRV, 8, 8, 0, 4, -1.6, 0, 0x1a2230);
const RACK = box(1.0, 2.2, 0.7, 0x22262e, 1.02, SRV); RACK.position.set(-0.6, 1.1, -1.1);
const RLEDS = []; for (let i = 0; i < 24; i++) { const m = plane(0.05, 0.05, flat(0x40ff60), SRV); m.position.set(-0.95 + (i % 4) * 0.12, 0.4 + Math.floor(i / 4) * 0.3, -0.74); RLEDS.push(m); }
for (let i = 0; i < 6; i++) { const s = plane(0.86, 0.05, flat(0x3a404c), SRV); s.position.set(-0.6, 0.3 + i * 0.3, -0.745); }
const PLUGWALL = box(0.5, 0.4, 0.06, 0xb0b6c0, 1.03, SRV); PLUGWALL.position.set(0.7, 1.2, -1.55);
const CABLE = inked(new THREE.CylinderGeometry(0.04, 0.04, 1.4, 8), toon(0xff3d2a), 1.15, SRV);
const PLUG = box(0.14, 0.14, 0.22, 0x1a1a1a, 1.05, SRV);
const ITGUY = bean(0x4a6a8a, { hair: 0x2a1d14 }); SRV.add(ITGUY.g); badge(ITGUY);
const SPARKS = []; for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.03), flat(0xffe14a)); SRV.add(m); SPARKS.push(m); }
const SRVBOARD = mkBoardT(SRV, 1.6, 1.0, 640, 400); SRVBOARD.g.position.set(-0.1, 2.85, -1.45);
function drawSign(B, l1, l2, col) { const key = l1 + l2 + col; if (B.key === key) return; B.key = key; const c = B.T.x, W = B.cw, H = B.ch;
  c.fillStyle = '#0a0a0e'; rr(c, 4, 4, W - 8, H - 8, 40); c.fill(); c.strokeStyle = col; c.lineWidth = 16; rr(c, 10, 10, W - 20, H - 20, 36); c.stroke(); c.textAlign = 'center'; c.textBaseline = 'middle';
  c.font = '700 84px Space Grotesk, sans-serif'; c.fillStyle = '#fff'; c.fillText(l1, W / 2, H * 0.32); let fs = 120; c.font = `700 ${fs}px Space Grotesk, sans-serif`; while (c.measureText(l2).width > W - 60) { fs -= 6; c.font = `700 ${fs}px Space Grotesk, sans-serif`; }
  c.fillStyle = col; c.fillText(l2, W / 2, H * 0.68); B.T.t.needsUpdate = true; }

// ============================ GOV (classical building, day) ============================
const GOV = mkSet('gov');
mkFloor(GOV, 120, 120, 0x6aa84a);
{ const plaza = box(16, 0.04, 9, 0xd8d0c0, 1.0, GOV); plaza.position.set(0, 0.02, -2);
  for (let i = 0; i < 4; i++) box(9 - i * 0.3, 0.22, 1.4 - i * 0.25, 0xe8e2d4, 1.01, GOV).position.set(0, 0.11 + i * 0.22, -5 + i * 0.12 - 0.3 * i);
  box(9, 0.3, 3.4, 0xeae4d6, 1.01, GOV).position.set(0, 1.0, -6.6);
  for (let i = 0; i < 6; i++) { const col = inked(new THREE.CylinderGeometry(0.22, 0.25, 3.6, 18), toon(0xf4efe4), 1.04, GOV); col.position.set(-3.5 + i * 1.4, 2.95, -5.4); }
  box(8.8, 0.5, 1.6, 0xeae4d6, 1.02, GOV).position.set(0, 5.0, -5.8);
  const ped = inked(new THREE.CylinderGeometry(1, 1, 8.8, 3), toon(0xf4efe4), 1.02, GOV); ped.rotation.z = Math.PI / 2; ped.rotation.x = Math.PI / 2 + Math.PI / 6; ped.scale.set(1.0, 1, 0.6); ped.position.set(0, 5.6, -5.8);
  box(8.6, 4.4, 2.6, 0xe0d8c8, 1.01, GOV).position.set(0, 3.0, -7.4);
  const dome = inked(new THREE.SphereGeometry(1.8, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), toon(0xf4efe4), 1.02, GOV); dome.position.set(0, 6.2, -7.6);
  inked(new THREE.CylinderGeometry(1.9, 1.9, 0.8, 32), toon(0xe8e2d4), 1.02, GOV).position.set(0, 6.0, -7.6);
  for (let i = 0; i < 7; i++) { const w = plane(0.5, 1.2, flat(0x2a3a5a), GOV); w.position.set(-3.0 + i * 1.0, 2.6, -6.09); } }
const GWINS = []; for (let i = 0; i < 7; i++) { const w = plane(0.42, 1.1, flat(0xff2a40, { transparent: true, opacity: 0 }), GOV); w.position.set(-3.0 + i * 1.0, 2.6, -6.07); GWINS.push(w); }
const TREES = []; for (let i = 0; i < 10; i++) { const g = new THREE.Group(); const x = (i % 2 ? 1 : -1) * (6 + (i >> 1) * 1.6), z = -1 - (i >> 1) * 1.8; g.position.set(x, 0, z); GOV.add(g);
  inked(new THREE.CylinderGeometry(0.12, 0.15, 1.2, 8), toon(0x6a4a2a), 1.08, g).position.y = 0.6; inked(new THREE.SphereGeometry(0.8, 14, 10), toon(0x3a8a3a), 1.04, g).position.y = 1.7; TREES.push(g); }
const PALMS = []; for (let i = 0; i < 4; i++) { const g = new THREE.Group(); g.position.set((i % 2 ? 1 : -1) * (2.6 + (i >> 1) * 1.6), 0, -0.5 - (i >> 1) * 1.5); GOV.add(g);
  const tr = inked(new THREE.CylinderGeometry(0.09, 0.14, 3.0, 8), toon(0x8a6a3a), 1.08, g); tr.position.y = 1.5;
  for (let k = 0; k < 6; k++) { const f = inked(new THREE.ConeGeometry(0.16, 1.4, 4), toon(0x2a9a4a), 1.08, g); f.position.y = 3.0; f.rotation.set(0, k * 1.05, 1.9); f.translateY(0.6); } PALMS.push(g); }
const GENV2 = mkEnvs(GOV, 40);
const GBOARD = mkBoardT(GOV, 1.9, 1.15, 640, 400); GBOARD.g.position.set(0, 3.4, -1.2);
const FREE = bean(0x4a6a8a, { hair: 0x111111, skin: 0xc99a6e }); glasses(FREE); GOV.add(FREE.g);
const PRESS = []; for (let i = 0; i < 5; i++) { const b = bean([0x5a5a6a, 0x7a4a3a, 0x3a5a7a, 0x6a6a3a, 0x5a3a6a][i], { hair: [0x2a1d14, 0x111111, 0x6a4a2a, 0x2a1d14, 0xd8b060][i] }); GOV.add(b.g);
  const cam = new THREE.Group(); b.arms[1].add(cam); cam.position.set(0, -0.62, 0.12); box(0.2, 0.14, 0.12, 0x1a1a1a, 1.06, cam); const fl = plane(0.1, 0.06, flat(0xffffff), cam); fl.position.set(0, 0.1, 0.07); b.flash = fl; PRESS.push(b); }
const FLASHG = new THREE.PointLight(0xffffff, 0, 10, 1.2); FLASHG.position.set(0, 2.2, 1); GOV.add(FLASHG);

// ============================ MANILA (night street) ============================
const MNL = mkSet('manila');
mkFloor(MNL, 120, 80, 0x2a2a34);
{ const road = plane(80, 4, toon(0x1c1c24), MNL); road.rotation.x = -Math.PI / 2; road.position.set(0, 0.01, 0.5);
  for (let i = 0; i < 30; i++) { const d = plane(1.0, 0.12, flat(0xd8d0a0), MNL); d.rotation.x = -Math.PI / 2; d.position.set(-30 + i * 2.2, 0.02, 0.5); }
  const walk = box(80, 0.15, 2.2, 0x5a5a62, 1.0, MNL); walk.position.set(0, 0.075, -2.6); }
const WINT = canvasTex(256, 512); { const c = WINT.x; c.fillStyle = '#3a3048'; c.fillRect(0, 0, 256, 512);
  for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) { const lit = rnd(x * 7 + y * 13) > 0.45; c.fillStyle = lit ? ['#ffd27a', '#ffb05a', '#9ad8ff'][Math.floor(rnd(x + y * 5) * 3)] : '#1a1626'; c.fillRect(20 + x * 58, 24 + y * 60, 38, 40); } WINT.t.needsUpdate = true; }
const BCOLS = [0x7a4a5a, 0x4a5a7a, 0x6a6a4a, 0x5a4a7a, 0x8a5a3a, 0x3a6a6a];
for (let i = 0; i < 16; i++) { const w = 2.2 + rnd(i) * 1.6, h = 4 + rnd(i + 3) * 6; const g = new THREE.Group(); g.position.set(-22 + i * 3.0, 0, -5.2 - rnd(i + 9) * 0.8); MNL.add(g);
  box(w, h, 2.5, BCOLS[i % 6], 1.01, g).position.y = h / 2; const f = plane(w * 0.86, h * 0.9, new THREE.MeshBasicMaterial({ map: WINT.t, toneMapped: false }), g); f.position.set(0, h / 2, 1.27);
  if (i % 3 === 0) { const s = labelPlane(['SARI-SARI', 'LOAD', 'CAFE', 'REPAIR', 'EATERY', 'BAKERY'][(i / 3) | 0], ['#ffe14a', '#5affc8', '#ff8ad8', '#8ad0ff', '#ffb05a', '#ffd27a'][(i / 3) | 0], 70, 512, 128, 1.6, 0.4, '#1a1020', '#07070c'); s.position.set(0, 2.2, 1.3); g.add(s); } }
// the lit apartment window (student's room) — building at x ~ 1
const AWIN = plane(0.9, 0.8, flat(0xffd27a), MNL); AWIN.position.set(0.8, 4.4, -3.88);
const AWIN2 = box(1.1, 1.0, 0.05, 0x2a2030, 1.0, MNL); AWIN2.position.set(0.8, 4.4, -3.93);
{ const bld = box(3.2, 7, 1.2, 0x6a4a5a, 1.01, MNL); bld.position.set(0.8, 3.5, -4.55); }
const LIGHTS = []; for (let i = 0; i < 40; i++) { const x = -12 + i * 0.6; const y = 3.3 - Math.sin(((i % 10) / 10) * Math.PI) * 0.5;
  const m = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), flat([0xffd27a, 0xff6a9a, 0x7ad8ff, 0xa0ff7a][i % 4])); m.position.set(x, y, -1.5); MNL.add(m); LIGHTS.push(m); }
// jeepney-style bus (generic, no brand)
const JEEP = new THREE.Group(); MNL.add(JEEP);
{ box(3.4, 1.1, 1.4, 0xe8e0d0, 1.03, JEEP).position.y = 1.0; box(3.4, 0.12, 1.5, 0x3a6ad8, 1.03, JEEP).position.y = 1.6;
  const st = plane(3.3, 0.18, flat(0xe8203a), JEEP); st.position.set(0, 0.75, 0.71); const st2 = plane(3.3, 0.12, flat(0xffd23d), JEEP); st2.position.set(0, 0.95, 0.71);
  for (let i = 0; i < 5; i++) { const w = plane(0.45, 0.35, flat(0xffe8a0), JEEP); w.position.set(-1.3 + i * 0.62, 1.3, 0.71); }
  box(0.8, 0.8, 1.3, 0xc0c4cc, 1.03, JEEP).position.set(2.0, 0.85, 0);
  for (const [x, z] of [[-1.1, 0.7], [1.6, 0.7], [-1.1, -0.7], [1.6, -0.7]]) { const wh = inked(new THREE.CylinderGeometry(0.3, 0.3, 0.2, 16), toon(0x111111), 1.06, JEEP); wh.rotation.x = Math.PI / 2; wh.position.set(x, 0.3, z); }
  const hl = plane(0.2, 0.2, flat(0xfff6c0), JEEP); hl.position.set(2.41, 0.8, 0.4); hl.rotation.y = Math.PI / 2; }
const WALKERS = []; for (let i = 0; i < 6; i++) { const b = bean([0xd85a7a, 0x5ab87a, 0xd8a03a, 0x5a7ad8, 0x8a5ad8, 0x3ab8c0][i], { hair: [0x111111, 0x2a1d14, 0x111111, 0x3a2a1a, 0x111111, 0x2a1d14][i], skin: [0xc99a6e, 0xd8b090, 0xb88a5e, 0xc99a6e, 0xd8b090, 0xb88a5e][i] }); MNL.add(b.g); WALKERS.push(b); }
const MOTO = new THREE.Group(); MNL.add(MOTO); { box(1.2, 0.35, 0.3, 0xd8203a, 1.05, MOTO).position.y = 0.55; for (const x of [-0.5, 0.5]) { const w = inked(new THREE.TorusGeometry(0.22, 0.06, 8, 16), toon(0x111111), 1.08, MOTO); w.position.set(x, 0.25, 0); }
  const rider = bean(0x3a3a4a, { hair: 0x111111, skin: 0xc99a6e }); rider.g.scale.setScalar(0.62); rider.g.position.set(0, 0.55, 0); rider.g.rotation.y = Math.PI / 2; MOTO.add(rider.g); MOTO.rider = rider; }

// ============================ ROOM (student's room, night) + COLLEGE corner (x = 14) ============================
const ROOM = mkSet('room');
mkFloor(ROOM, 40, 20, 0x5a4a3a);
mkWall(ROOM, 6, 6, 0, 3, -2.2, 0, 0x3a3a5a);
mkWall(ROOM, 6, 6, -2.6, 3, 0, Math.PI / 2, 0x34344e);
{ const win = new THREE.Group(); win.position.set(-1.35, 2.25, -2.18); ROOM.add(win); box(1.2, 1.0, 0.06, 0x2a2a3a, 1.02, win); const sk = plane(1.04, 0.84, flat(0x10183a), win); sk.position.z = 0.04;
  for (let i = 0; i < 9; i++) { const l = plane(0.06, 0.08, flat([0xffd27a, 0xff9a5a, 0x9ad8ff][i % 3]), win); l.position.set(-0.4 + (i % 5) * 0.2, -0.25 + Math.floor(i / 5) * 0.25 + rnd(i) * 0.1, 0.05); } }
{ const pT = canvasTex(256, 360); const c = pT.x; c.fillStyle = '#0a0a0a'; c.fillRect(0, 0, 256, 360); c.fillStyle = '#5affc8'; c.font = '700 44px JetBrains Mono, monospace'; c.textAlign = 'center';
  ['10101', '01 1 0', '110 01', '0 1011'].forEach((l, i) => c.fillText(l, 128, 80 + i * 70)); pT.t.needsUpdate = true; const p = plane(0.66, 0.92, texMat(pT), ROOM); p.position.set(1.4, 2.3, -2.17); }
const RDESK = box(1.8, 0.08, 0.85, 0x6a5040, 1.02, ROOM); RDESK.position.set(0, 0.76, 0);
for (const [x, z] of [[-0.85, -0.36], [0.85, -0.36], [-0.85, 0.36], [0.85, 0.36]]) box(0.06, 0.74, 0.06, 0x4a3828, 1.02, ROOM).position.set(x, 0.37, z);
const RSCR = canvasTex(1024, 800); const RSCRM = texMat(RSCR);
const RCRT = mkCRT(ROOM, 1.0, RSCRM); RCRT.position.set(0.5, 1.16, -0.05); RCRT.rotation.y = -0.95;
const RKEY = box(0.5, 0.04, 0.18, 0xd8d2bc, 1.04, ROOM); RKEY.position.set(-0.05, 0.82, 0.18); RKEY.rotation.y = -0.3;
const MODEM = new THREE.Group(); ROOM.add(MODEM); MODEM.position.set(-0.6, 0.84, 0.05); MODEM.rotation.y = 0.3;
{ box(0.36, 0.07, 0.24, 0x2a2a30, 1.05, MODEM); }
const MLEDS = []; for (let i = 0; i < 6; i++) { const m = plane(0.025, 0.02, flat(0x40ff60), MODEM); m.position.set(-0.12 + i * 0.048, 0.0, 0.122); MLEDS.push(m); }
const LAMP = new THREE.Group(); ROOM.add(LAMP); LAMP.position.set(-0.84, 0.8, -0.32);
{ inked(new THREE.CylinderGeometry(0.02, 0.02, 0.5, 6), toon(0x2a2a2a), 1.2, LAMP).position.y = 0.25; const sh = inked(new THREE.ConeGeometry(0.14, 0.18, 16, 1, true), toon(0xd8a03a, { side: THREE.DoubleSide }), 1.1, LAMP); sh.position.set(0.05, 0.52, 0.05); }
const FAN = new THREE.Group(); ROOM.add(FAN); FAN.position.set(1.7, 0, -1.2); FAN.rotation.y = -0.6;
{ inked(new THREE.CylinderGeometry(0.03, 0.03, 1.2, 8), toon(0xe0e0e0), 1.15, FAN).position.y = 0.6; inked(new THREE.CylinderGeometry(0.2, 0.25, 0.04, 16), toon(0xe0e0e0), 1.1, FAN).position.y = 0.02; }
const BLADES = new THREE.Group(); BLADES.position.set(0, 1.25, 0.06); FAN.add(BLADES);
for (let i = 0; i < 3; i++) { const b = inked(new THREE.SphereGeometry(0.14, 10, 8), toon(0x6ac0e8), 1.08, BLADES); b.scale.set(0.5, 1.4, 0.15); b.position.set(Math.sin(i * 2.09) * 0.17, Math.cos(i * 2.09) * 0.17, 0); b.rotation.z = -i * 2.09; }
{ const ring = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.012, 6, 32), flat(0xd0d0d0)); ring.position.set(0, 1.25, 0.08); FAN.add(ring); }
const STU = bean(0xf0f0f0, { hair: 0x111111, skin: 0xc99a6e }); glasses(STU); ROOM.add(STU.g);
const WALLET = new THREE.Group(); ROOM.add(WALLET);
{ const a = box(0.22, 0.03, 0.16, 0x5a3a1a, 1.06, WALLET); a.position.set(-0.115, 0, 0); WALLET.lA = a; const b = box(0.22, 0.03, 0.16, 0x5a3a1a, 1.06, WALLET); b.position.set(0.115, 0, 0); }
const MOTH = new THREE.Group(); ROOM.add(MOTH);
for (const sx of [-1, 1]) { const w = new THREE.Mesh(new THREE.CircleGeometry(0.07, 12), flat(0xd8ccb0, { side: THREE.DoubleSide })); w.position.x = sx * 0.06; w.scale.set(1, 0.7, 1); MOTH.add(w); }
const CARD = new THREE.Group(); ROOM.add(CARD);
{ const T = canvasTex(512, 320); const c = T.x; c.fillStyle = '#ffd23d'; rr(c, 6, 6, 500, 308, 30); c.fill(); c.lineWidth = 10; c.strokeStyle = '#07070c'; c.stroke(); c.fillStyle = '#07070c'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.font = '700 64px Space Grotesk, sans-serif'; c.fillText('INTERNET', 256, 90); c.fillText('CARD', 256, 160); c.font = '700 96px Space Grotesk, sans-serif'; c.fillStyle = '#d0001a'; c.fillText('$$$', 256, 255); T.t.needsUpdate = true;
  plane(0.34, 0.21, texMat(T), CARD); }
// college office (local coords)
const COL = new THREE.Group(); COL.position.set(14, 0, 0); ROOM.add(COL);
mkWall(COL, 8, 6, 0, 3, -2.2, 0, 0x7a6a5a);
{ const sh = box(1.6, 2.2, 0.4, 0x5a3a2a, 1.02, COL); sh.position.set(-1.6, 1.1, -1.95); for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) box(0.12, 0.38, 0.28, [0xd85a5a, 0x5a7ad8, 0x5ab87a, 0xd8a03a][(r + i) % 4], 1.02, COL).position.set(-2.2 + i * 0.22, 0.3 + r * 0.52, -1.8); }
const TDESK = box(1.9, 0.08, 1.0, 0x4a3020, 1.02, COL); TDESK.position.set(0, 0.76, 0);
box(1.8, 0.72, 0.9, 0x3a2418, 1.02, COL).position.set(0, 0.36, -0.02);
const PAPT = canvasTex(600, 780); let papKey = '';
function drawPaper(st) { if (st === papKey) return; papKey = st; const c = PAPT.x; c.fillStyle = '#fbf8f0'; c.fillRect(0, 0, 600, 780); c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = '#111'; c.font = '700 54px Space Grotesk, sans-serif'; c.fillText('THESIS', 300, 90); c.fillText('PROPOSAL', 300, 150);
  c.font = '600 40px Inter, sans-serif'; ['A program that', 'gets Windows', 'passwords and', 'internet accounts', 'for free.'].forEach((l, i) => c.fillText(l, 300, 260 + i * 58));
  c.fillStyle = '#bbb'; for (let i = 0; i < 4; i++) c.fillRect(80, 580 + i * 34, 440 - (i % 2) * 90, 10);
  if (st === 'rej') { c.save(); c.translate(300, 420); c.rotate(-0.32); c.strokeStyle = '#d0001a'; c.lineWidth = 14; rr(c, -250, -75, 500, 150, 20); c.stroke(); c.fillStyle = '#d0001a'; c.font = '700 104px Space Grotesk, sans-serif'; c.fillText('REJECTED', 0, 6); c.restore();
    c.fillStyle = '#d0001a'; c.font = 'italic 700 52px Inter, sans-serif'; c.fillText('"This is illegal."', 300, 690); }
  PAPT.t.needsUpdate = true; }
const PAPER = plane(0.6, 0.78, texMat(PAPT), COL); PAPER.rotation.x = -Math.PI / 2; PAPER.position.set(0, 0.805, 0.15);
const STAMP = new THREE.Group(); COL.add(STAMP);
{ inked(new THREE.CylinderGeometry(0.04, 0.05, 0.22, 10), toon(0x5a3a1a), 1.12, STAMP).position.y = 0.2; inked(new THREE.SphereGeometry(0.07, 10, 8), toon(0x5a3a1a), 1.1, STAMP).position.y = 0.34; box(0.24, 0.07, 0.14, 0xd0001a, 1.06, STAMP).position.y = 0.04; }
const TEACH = bean(0x6a5a8a, { skin: 0xd8b090 }); COL.add(TEACH.g); glasses(TEACH);

// ============================ LAW (investigators' room + law book) ============================
const LAW = mkSet('law');
mkFloor(LAW, 40, 20, 0x2a2420);
mkWall(LAW, 14, 7, 0, 3.5, -2.5, 0, 0x2a3a3a);
const MAPT = canvasTex(640, 860);
{ const c = MAPT.x; c.fillStyle = '#0b1e3a'; c.fillRect(0, 0, 640, 860); const lo0 = 85, lo1 = 150, la0 = -8, la1 = 50;
  for (let y = 0; y < 860; y += 14) for (let x = 0; x < 640; x += 14) { const lo = lo0 + x / 640 * (lo1 - lo0), la = la1 - y / 860 * (la1 - la0); if (isLand(lo, la)) { c.fillStyle = '#3ad0c8'; c.beginPath(); c.arc(x + 7, y + 7, 5, 0, 7); c.fill(); } }
  const mx = (MANILA[0] - lo0) / (lo1 - lo0) * 640, my = (la1 - MANILA[1]) / (la1 - la0) * 860; MAPT.mx = mx; MAPT.my = my;
  c.lineWidth = 8; c.strokeStyle = '#07070c'; c.strokeRect(4, 4, 632, 852); MAPT.base = c.getImageData(0, 0, 640, 860); MAPT.t.needsUpdate = true; }
let mapKey = -1;
function drawMap(u) { const q = Math.round(u * 30); if (q === mapKey) return; mapKey = q; const c = MAPT.x; c.putImageData(MAPT.base, 0, 0);
  const pts = [[60, 60], [250, 200], [180, 420], [MAPT.mx, MAPT.my]]; c.strokeStyle = '#ff3d7f'; c.lineWidth = 10; c.setLineDash([22, 14]); c.beginPath();
  const n = u * 3; c.moveTo(...pts[0]); for (let i = 1; i <= 3; i++) { const f = clamp(n - (i - 1)); if (f <= 0) break; c.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)); } c.stroke(); c.setLineDash([]);
  if (u > 0.95) { c.fillStyle = '#ff2a50'; c.beginPath(); c.arc(MAPT.mx, MAPT.my, 24, 0, 7); c.fill(); c.lineWidth = 6; c.strokeStyle = '#fff'; c.stroke();
    c.font = '700 64px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.lineWidth = 10; c.strokeStyle = '#07070c'; c.strokeText('MANILA', MAPT.mx - 150, MAPT.my + 90); c.fillStyle = '#fff'; c.fillText('MANILA', MAPT.mx - 150, MAPT.my + 90); }
  MAPT.t.needsUpdate = true; }
const MAPB = new THREE.Group(); LAW.add(MAPB); MAPB.position.set(0, 2.3, -2.4); box(1.7, 2.24, 0.06, 0x07070c, 1.0, MAPB); { const m = plane(1.6, 2.15, texMat(MAPT), MAPB); m.position.z = 0.07; }
const COPS = []; for (let i = 0; i < 2; i++) { const b = bean([0x2a3a5a, 0x3a3a4a][i], { hair: [0x111111, 0x6a4a2a][i] }); badge(b, 0xffd23d); LAW.add(b.g); COPS.push(b); }
// law book on a lectern (local group at x = 10)
const BOOKG = new THREE.Group(); BOOKG.position.set(10, 0, 0); LAW.add(BOOKG);
mkWall(BOOKG, 8, 7, 0, 3.5, -2.0, 0, 0x3a2a24);
const LECT = box(1.2, 1.1, 0.7, 0x5a3a24, 1.02, BOOKG); LECT.position.set(0, 0.55, 0);
const BOOKT = canvasTex(1024, 700); let bookKey = '';
function drawBook(mode, k = 0) { const key = mode + Math.round(k * 20); if (key === bookKey) return; bookKey = key; const c = BOOKT.x; c.fillStyle = '#5a2a1a'; c.fillRect(0, 0, 1024, 700);
  c.fillStyle = '#f6efdc'; c.fillRect(20, 20, 482, 660); c.fillRect(522, 20, 482, 660); c.fillStyle = '#d8ceb4'; c.fillRect(500, 20, 24, 660);
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#2a1a10'; c.font = '700 52px Space Grotesk, sans-serif'; c.fillText('LAWS', 261, 90);
  c.font = '600 36px Inter, sans-serif'; ['Theft', 'Fraud', 'Forgery', '...'].forEach((l, i) => c.fillText(l, 261, 200 + i * 80));
  c.font = '700 44px Space Grotesk, sans-serif'; c.fillText('HACKING /', 763, 90); c.fillText('VIRUSES', 763, 145);
  if (mode === 'empty') { c.strokeStyle = '#9a8a70'; c.lineWidth = 5; c.setLineDash([16, 12]); c.strokeRect(590, 200, 346, 220); c.setLineDash([]);
    if (k > 0.3) { c.save(); c.translate(763, 530); c.rotate(-0.12); c.fillStyle = '#d0001a'; c.font = '700 96px Space Grotesk, sans-serif'; c.fillText('NO LAW', 0, 0); c.restore(); } }
  else { const n = Math.floor(k * 5); c.fillStyle = '#2a1a10'; c.font = '600 34px Inter, sans-serif'; ['New law:', 'hacking and', 'spreading viruses', 'are crimes.'].slice(0, n).forEach((l, i) => c.fillText(l, 763, 240 + i * 62));
    if (k > 0.75) { c.save(); c.translate(763, 560); c.rotate(-0.12); c.strokeStyle = '#1a7a2a'; c.lineWidth = 10; rr(c, -170, -55, 340, 110, 16); c.stroke(); c.fillStyle = '#1a7a2a'; c.font = '700 72px Space Grotesk, sans-serif'; c.fillText('2000', 0, 4); c.restore(); } }
  BOOKT.t.needsUpdate = true; }
const BOOK = new THREE.Group(); BOOKG.add(BOOK); BOOK.position.set(0, 1.32, 0.1); BOOK.rotation.x = 0.35;
{ box(1.06, 0.06, 0.74, 0x5a2a1a, 1.02, BOOK); const pg = plane(1.02, 0.7, texMat(BOOKT), BOOK); pg.rotation.x = -Math.PI / 2; pg.position.y = 0.035; }
const PEN = new THREE.Group(); BOOKG.add(PEN); { const p = inked(new THREE.CylinderGeometry(0.018, 0.012, 0.3, 8), toon(0x1a1a3a), 1.2, PEN); p.position.y = 0.15; }
const GAVEL = new THREE.Group(); BOOKG.add(GAVEL); { const h = inked(new THREE.CylinderGeometry(0.07, 0.07, 0.26, 12), toon(0x6a3a1a), 1.08, GAVEL); h.rotation.z = Math.PI / 2; h.position.y = 0.32; inked(new THREE.CylinderGeometry(0.02, 0.02, 0.36, 8), toon(0x6a3a1a), 1.15, GAVEL).position.y = 0.14; }

// ============================ MALL (phone repair stall, 2020) ============================
const MALL = mkSet('mall');
mkFloor(MALL, 40, 20, 0xc8c4bc);
mkWall(MALL, 20, 6, 0, 3, -2.6, 0, 0xe8e0d0);
{ for (let i = 0; i < 4; i++) { const l = plane(2.0, 0.12, flat(0xffffff), MALL); l.rotation.x = Math.PI / 2; l.position.set(-3 + i * 2.2, 3.4, -0.6); } }
const STALL = new THREE.Group(); MALL.add(STALL);
{ box(2.4, 1.0, 0.7, 0x3a6ad8, 1.02, STALL).position.set(0, 0.5, 0); const top = box(2.5, 0.06, 0.8, 0xe8e8f0, 1.02, STALL); top.position.set(0, 1.03, 0);
  const glass = plane(2.3, 0.6, flat(0x9ad8ff, { transparent: true, opacity: 0.35 }), STALL); glass.position.set(0, 0.6, 0.36);
  box(2.6, 2.4, 0.3, 0x2a3a6a, 1.02, STALL).position.set(0, 1.4, -1.6);
  for (let r = 0; r < 3; r++) { box(2.2, 0.05, 0.3, 0xe8e8f0, 1.02, STALL).position.set(0, 1.0 + r * 0.55, -1.42);
    for (let i = 0; i < 7; i++) { const ph = new THREE.Group(); ph.position.set(-0.95 + i * 0.32, 1.17 + r * 0.55, -1.42); STALL.add(ph); ph.add(new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.27, 0.025), toon(0x15151a))); const s = plane(0.12, 0.23, flat([0x5aa0ff, 0x5affc8, 0xff8ad8, 0xffd27a][(i + r) % 4]), ph); s.position.z = 0.014; } }
  const sg = labelPlane('PHONE REPAIR', '#ffe14a', 78, 640, 140, 2.0, 0.44, '#1a1020', '#07070c'); sg.position.set(0, 2.95, -1.43); STALL.add(sg); }
const OLD = bean(0x4a7a6a, { hair: 0x3a3a3a, skin: 0xc99a6e }); glasses(OLD); MALL.add(OLD.g);
const RPHONE = new THREE.Group(); MALL.add(RPHONE); { RPHONE.add(new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.025, 0.3), toon(0x15151a))); const s = plane(0.13, 0.26, flat(0x223040), RPHONE); s.rotation.x = -Math.PI / 2; s.position.y = 0.014; }
const DRIVER = new THREE.Group(); MALL.add(DRIVER); { const d = inked(new THREE.CylinderGeometry(0.012, 0.012, 0.2, 6), toon(0xd8203a), 1.2, DRIVER); d.position.y = 0.1; }
const REP = bean(0x8a5a3a, { hair: 0x6a4a2a }); MALL.add(REP.g);
const NOTE = new THREE.Group(); REP.arms[0].add(NOTE); NOTE.position.set(0, -0.62, 0.1); box(0.16, 0.22, 0.02, 0xfbf6ec, 1.08, NOTE);
const SHOPPERS = []; for (let i = 0; i < 4; i++) { const b = bean([0xd85a7a, 0x5ab87a, 0xd8a03a, 0x8a5ad8][i], { hair: [0x111111, 0x2a1d14, 0x111111, 0x3a2a1a][i], skin: [0xc99a6e, 0xd8b090, 0xb88a5e, 0xc99a6e][i] }); MALL.add(b.g); SHOPPERS.push(b); }
