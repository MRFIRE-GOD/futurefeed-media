// =====================================================================
// film9 — "The internet broke Microsoft's AI in 16 hours" (Tay, 23–24 March 2016)
// =====================================================================
await Promise.all([document.fonts.load('700 40px "Space Grotesk"'), document.fonts.load('600 30px Inter'), document.fonts.load('500 20px "JetBrains Mono"')]);
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const box = (w, h, d, c, k = 1.02, parent) => inked(new THREE.BoxGeometry(w, h, d), toon(c), k, parent);
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
const plane = (w, h, mat, parent) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); if (parent) parent.add(m); return m; };
const texMat = (T, extra = {}) => new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false, ...extra });
function labelPlane(text, color, size, w, h, W, H, bg, border) { const L = canvasTex(w, h); const c = L.x;
  if (bg) { c.fillStyle = bg; rr(c, 6, 6, w - 12, h - 12, 26); c.fill(); c.lineWidth = 10; c.strokeStyle = border || '#07070c'; c.stroke(); }
  c.font = `700 ${size}px Space Grotesk, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
  const lines = text.split('\n'); lines.forEach((ln, i) => { const y = h / 2 + (i - (lines.length - 1) / 2) * size * 1.05;
    c.lineWidth = 10; c.strokeStyle = '#07070c'; c.strokeText(ln, w / 2, y); c.fillStyle = color; c.fillText(ln, w / 2, y); });
  return new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: L.t, transparent: true, toneMapped: false })); }
const fmt = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
function mkFloor(parent, w, d, c) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), toon(c)); m.rotation.x = -Math.PI / 2; parent.add(m); return m; }
function mkWall(parent, w, h, x, y, z, ry, c) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), toon(c)); m.position.set(x, y, z); m.rotation.y = ry; parent.add(m); return m; }
function heart(c, x, y, s, col) { c.fillStyle = col; c.beginPath(); c.moveTo(x, y + s * 0.35); c.bezierCurveTo(x, y, x - s * 0.5, y - s * 0.1, x - s * 0.5, y + s * 0.3);
  c.bezierCurveTo(x - s * 0.5, y + s * 0.6, x, y + s * 0.8, x, y + s); c.bezierCurveTo(x, y + s * 0.8, x + s * 0.5, y + s * 0.6, x + s * 0.5, y + s * 0.3); c.bezierCurveTo(x + s * 0.5, y - s * 0.1, x, y, x, y + s * 0.35); c.fill(); }
const PHONEGEO = new THREE.BoxGeometry(0.13, 0.26, 0.025);
function phoneIn(b, side = 1, scr = 0x7ab8ff) { const p = new THREE.Group(); b.arms[side].add(p); p.position.set(0, -0.6, 0.08);
  p.add(new THREE.Mesh(PHONEGEO, toon(0x15151a))); const s = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.22), flat(scr)); s.position.z = 0.016; p.add(s); p.scr = s; return p; }
function hood(b, c) { const h = inked(new THREE.SphereGeometry(0.56, 24, 16, Math.PI / 2 + 1.0, Math.PI * 2 - 2.0, 0, Math.PI / 1.7), toon(c), 1.03, b.head); h.position.set(0, 0.0, -0.1); h.children[0].material.side = THREE.DoubleSide; h.scale.set(1.08, 1.04, 1.0); return h; }
function glasses(b) { const g = new THREE.Group(); b.head.add(g);
  for (const sx of [-1, 1]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.022, 8, 24), flat(0x1b1b22)); r.position.set(sx * 0.15, 0.19, 0.47); r.rotation.y = sx * 0.3; g.add(r); } return g; }
function badge(b, col = 0xffffff) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.2), flat(col)); m.position.set(0.22, 1.05, 0.49); m.rotation.y = 0.35; b.torso.add(m); return m; }

// ============================ TAY (original cute bot, screen face) ============================
const FACE = canvasTex(512, 320); let faceKey = '';
function drawFace(mode, t) {
  const gl = mode === 'red' || mode === 'glitch' ? Math.floor(t * 14) : 0, blink = ((t % 3.1) / 3.1) > 0.94 ? 1 : 0;
  const talkO = mode === 'talk' ? Math.round((0.5 + 0.5 * Math.sin(t * 16)) * 4) : 0;
  const key = mode + gl + blink + talkO; if (key === faceKey) return; faceKey = key;
  const c = FACE.x, W = 512, H = 320;
  const red = mode === 'red' || mode === 'glitch';
  const bg = red ? '#3a0410' : mode === 'off' ? '#050508' : mode === 'spiral' ? '#2a2408' : '#121232';
  const fg = red ? '#ff3b30' : mode === 'spiral' ? '#ffd23d' : '#7df9ff';
  c.fillStyle = bg; c.fillRect(0, 0, W, H);
  c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = fg; c.fillStyle = fg; c.lineWidth = 24;
  const ex = [165, 347], ey = 140;
  if (mode === 'off') { c.strokeStyle = 'rgba(255,255,255,0.08)'; c.lineWidth = 30; c.beginPath(); c.moveTo(60, 260); c.lineTo(200, 60); c.stroke(); }
  else if (mode === 'happy') { for (const x of ex) { c.beginPath(); c.arc(x, ey + 18, 40, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
    c.beginPath(); c.arc(256, 190, 62, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
    c.fillStyle = 'rgba(255,122,200,0.55)'; c.beginPath(); c.arc(95, 205, 30, 0, 7); c.fill(); c.beginPath(); c.arc(417, 205, 30, 0, 7); c.fill(); }
  else if (mode === 'talk' || mode === 'smart' || mode === 'curious') { for (const x of ex) { c.beginPath(); c.ellipse(x, ey, 30, blink ? 4 : 40, 0, 0, 7); c.fill(); c.fillStyle = bg; c.beginPath(); c.arc(x + 10, ey - 14, 9, 0, 7); c.fill(); c.fillStyle = fg; }
    if (mode === 'talk') { c.beginPath(); c.ellipse(256, 240, 40, 8 + talkO * 8, 0, 0, 7); c.fill(); }
    else if (mode === 'curious') { c.beginPath(); c.arc(256, 238, 18, 0, 7); c.stroke(); }
    else { c.beginPath(); c.arc(256, 200, 50, 0.2 * Math.PI, 0.8 * Math.PI); c.stroke();
      c.fillStyle = '#ffd23d'; for (const [x, y, s] of [[60, 60, 26], [452, 70, 20], [440, 270, 16]]) { c.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, r = k % 2 ? s * 0.35 : s; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.fill(); } } }
  else if (mode === 'sad') { for (const x of ex) { c.beginPath(); c.ellipse(x, ey + 10, 26, 32, 0, 0, 7); c.fill(); }
    c.lineWidth = 16; c.beginPath(); c.moveTo(120, 80); c.lineTo(200, 100); c.moveTo(392, 80); c.lineTo(312, 100); c.stroke(); c.lineWidth = 22; c.beginPath(); c.arc(256, 280, 50, 1.2 * Math.PI, 1.8 * Math.PI); c.stroke(); }
  else if (mode === 'sleep') { for (const x of ex) { c.beginPath(); c.arc(x, ey, 36, 0.1 * Math.PI, 0.9 * Math.PI); c.stroke(); }
    c.beginPath(); c.ellipse(256, 240, 18, 12, 0, 0, 7); c.fill(); c.font = '700 70px Space Grotesk, sans-serif'; c.fillText('z', 400, 90); c.font = '700 48px Space Grotesk, sans-serif'; c.fillText('z', 450, 45); }
  else if (mode === 'spiral') { c.lineWidth = 12; for (const x of ex) { c.beginPath(); for (let a = 0; a < 14; a += 0.2) c.lineTo(x + Math.cos(a + t * 8) * a * 3.2, ey + Math.sin(a + t * 8) * a * 3.2); c.stroke(); }
    c.lineWidth = 16; c.beginPath(); for (let x = 180; x <= 332; x += 8) c.lineTo(x, 240 + Math.sin(x * 0.12 + t * 10) * 12); c.stroke(); }
  else if (red) { c.beginPath(); c.moveTo(105, 100); c.lineTo(225, 150); c.lineTo(115, 175); c.closePath(); c.fill(); c.beginPath(); c.moveTo(407, 100); c.lineTo(287, 150); c.lineTo(397, 175); c.closePath(); c.fill();
    c.lineWidth = 18; c.beginPath(); for (let k = 0; k <= 8; k++) c.lineTo(150 + k * 26, 245 + (k % 2 ? -22 : 22)); c.stroke();
    // glitch: offset strips + scanlines
    const r = i => { const x = Math.sin((gl + 1) * 91.7 + i * 13.3) * 43758.5; return x - Math.floor(x); };
    for (let i = 0; i < 5; i++) { const y = r(i) * H, h = 8 + r(i + 9) * 30, dx = (r(i + 20) - 0.5) * 80; const img = c.getImageData(0, y, W, h); c.putImageData(img, dx, y); }
    c.fillStyle = 'rgba(0,0,0,0.25)'; for (let y = 0; y < H; y += 8) c.fillRect(0, y, W, 3); }
  FACE.t.needsUpdate = true;
}
function mkBot(bodyCol, faceTex, accent) {
  const g = new THREE.Group(); const inner = new THREE.Group(); g.add(inner);
  inked(new THREE.CapsuleGeometry(0.5, 0.42, 12, 28), toon(bodyCol), 1.04, inner);
  const scr = new THREE.Mesh(new THREE.CylinderGeometry(0.522, 0.522, 0.5, 36, 1, true, -0.85, 1.7), new THREE.MeshBasicMaterial({ map: faceTex.t, toneMapped: false })); scr.position.y = 0.08; inner.add(scr);
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.518, 0.518, 0.6, 36, 1, true, -0.92, 1.84), flat(0x07070c, { side: THREE.DoubleSide })); rim.position.y = 0.08; inner.add(rim);
  inked(new THREE.CylinderGeometry(0.025, 0.025, 0.32, 8), toon(0x9a9ab0), 1.2, inner).position.y = 0.86;
  const ball = inked(new THREE.SphereGeometry(0.09, 14, 10), flat(accent), 1.15, inner); ball.position.y = 1.04;
  const hands = [];
  for (const sx of [-1, 1]) { const h = inked(new THREE.SphereGeometry(0.14, 16, 12), toon(bodyCol), 1.1, g); h.position.set(sx * 0.72, -0.2, 0.1); hands.push(h); }
  const glow = new THREE.PointLight(0x7df9ff, 1.0, 4, 1.5); glow.position.set(0, 0.1, 0.9); g.add(glow);
  return { g, inner, scr, ball, hands, glow };
}
const TAY = mkBot(0xf1ecff, FACE, 0xff7ac8);
// teal cousin bot (China) — different body/face
const FACE2 = canvasTex(512, 320);
{ const c = FACE2.x; c.fillStyle = '#0d2a26'; c.fillRect(0, 0, 512, 320); c.strokeStyle = c.fillStyle = '#C6FF3D'; c.lineWidth = 24; c.lineCap = 'round';
  for (const x of [165, 347]) { c.beginPath(); c.arc(x, 158, 40, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); } c.beginPath(); c.arc(256, 190, 60, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke(); FACE2.t.needsUpdate = true; }
const BOT2 = mkBot(0x5ad8c8, FACE2, 0xffd23d); BOT2.glow.color.set(0xC6FF3D);
function poseBot(B, t, o = {}) { const bob = Math.sin(t * 2.4) * 0.06; B.inner.position.y = bob; B.inner.rotation.z = Math.sin(t * 1.7) * 0.05 + (o.tilt ?? 0); B.inner.rotation.y = o.turn ?? 0;
  const wave = o.wave ? Math.sin(t * 12) * 0.25 : 0; B.hands[0].position.set(-0.72, -0.2 + bob + Math.sin(t * 2.4 + 1) * 0.05 + (o.handsUp ? 0.6 : 0), 0.1);
  B.hands[1].position.set(0.72 + (o.wave ? 0.1 : 0), -0.2 + bob + Math.sin(t * 2.4 + 2) * 0.05 + (o.handsUp || o.wave ? 0.65 + wave : 0), 0.1); }

// ============================ chat bubbles ============================
function bubbleTex(text, kind) { const T = canvasTex(640, 260); const c = T.x;
  const bg = { sweet: '#ffffff', toxic: '#e0201a', spam: '#ffd23d', user: '#22302a', bot: '#121232', china: '#fff4e0' }[kind];
  const fg = { sweet: '#14142a', toxic: '#ffffff', spam: '#1a1405', user: '#e8ffe0', bot: '#ff3b30', china: '#14142a' }[kind];
  c.fillStyle = bg; rr(c, 10, 10, 620, 200, 44); c.fill(); c.beginPath(); c.moveTo(90, 200); c.lineTo(60, 250); c.lineTo(150, 205); c.fill();
  c.lineWidth = 10; c.strokeStyle = '#07070c'; rr(c, 10, 10, 620, 200, 44); c.stroke();
  c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle';
  if (kind === 'china') { heart(c, 230, 70, 80, '#ff4a6a'); c.fillStyle = '#ffb020'; c.beginPath(); c.arc(410, 110, 46, 0, 7); c.fill(); c.fillStyle = '#14142a'; c.beginPath(); c.arc(395, 100, 7, 0, 7); c.arc(425, 100, 7, 0, 7); c.fill(); c.lineWidth = 7; c.strokeStyle = '#14142a'; c.beginPath(); c.arc(410, 115, 22, 0.2 * Math.PI, 0.8 * Math.PI); c.stroke(); }
  else { const lines = text.split('\n'); const fs = kind === 'toxic' ? 104 : lines.length > 1 ? 58 : 66; c.font = `700 ${fs}px Space Grotesk, sans-serif`;
    lines.forEach((l, i) => c.fillText(l, 320, 112 + (i - (lines.length - 1) / 2) * fs * 1.08));
    if (kind === 'sweet') heart(c, 585, 18, 46, '#ff4a8a'); }
  T.t.needsUpdate = true; return new THREE.MeshBasicMaterial({ map: T.t, transparent: true, toneMapped: false, side: THREE.DoubleSide }); }
const SWEETTXT = ['hellooo world!!', 'humans are\nsuper cool', 'send me\nselfies pls', 'omg ur so\nfunny', 'i love u all', 'can i just say\nim stoked', 'hi friend!'];
const TOXTXT = ['#@%!&', '!#@%', '%&#@!', '@#!%&'];
const BM = { sweet: SWEETTXT.map(s => bubbleTex(s, 'sweet')), toxic: TOXTXT.map(s => bubbleTex(s, 'toxic')), spam: [bubbleTex('You are too fast,\nplease take a rest', 'spam')], china: [bubbleTex('', 'china')],
  gray: ['wanna chat?', 'hi tay', 'lol', 'tell me\na joke'].map(s => bubbleTex(s, 'sweet')) };
const BUBGEO = new THREE.PlaneGeometry(1.5, 0.61);
function mkBubbles(parent, n) { const a = []; for (let i = 0; i < n; i++) { const m = new THREE.Mesh(BUBGEO, BM.sweet[0]); m.userData.seed = rnd(i * 7 + 3); parent.add(m); a.push(m); } return a; }

// ============================ tweet card (billboard / wall screens) ============================
const TWEETT = canvasTex(512, 640); let tweetKey = '';
function drawTweet(mode, t = 0) { const gl = mode === 'toxic' ? Math.floor(t * 10) : 0; const key = mode + gl; if (key === tweetKey) return; tweetKey = key; const c = TWEETT.x, W = 512, H = 640;
  c.fillStyle = mode === 'toxic' ? '#2a0408' : '#ffffff'; c.fillRect(0, 0, W, H);
  c.fillStyle = '#121232'; c.beginPath(); c.arc(92, 92, 58, 0, 7); c.fill(); c.fillStyle = '#7df9ff'; c.beginPath(); c.arc(72, 86, 10, 0, 7); c.arc(112, 86, 10, 0, 7); c.fill(); c.strokeStyle = '#7df9ff'; c.lineWidth = 7; c.beginPath(); c.arc(92, 100, 20, 0.2 * Math.PI, 0.8 * Math.PI); c.stroke();
  c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = mode === 'toxic' ? '#ffffff' : '#0d0d12'; c.font = '700 46px Space Grotesk, sans-serif'; c.fillText('Tay', 166, 76);
  c.fillStyle = mode === 'toxic' ? '#ff8a80' : '#6a6a78'; c.font = '600 30px Inter, sans-serif'; c.fillText('@TayandYou', 166, 122);
  const L = { sweet: ['humans are', 'super cool'], last: ['c u soon humans', 'need sleep now', 'so many', 'conversations', 'today thx'], spam: ['You are too fast,', 'please take a', 'rest', 'You are too fast,', 'please take a', 'rest'] }[mode];
  if (L) { c.fillStyle = '#0d0d12'; const fs = mode === 'sweet' ? 66 : 46; c.font = `700 ${fs}px Space Grotesk, sans-serif`; L.forEach((l, i) => c.fillText(l, 40, 230 + i * fs * 1.2));
    if (mode !== 'spam') heart(c, mode === 'sweet' ? 420 : 300, mode === 'sweet' ? 360 : 500, 70, '#ff4a8a'); }
  if (mode === 'toxic') { c.font = '700 74px Space Grotesk, sans-serif'; for (let i = 0; i < 5; i++) { c.fillStyle = i % 2 ? '#ff3b30' : '#ffffff'; c.fillText(TOXTXT[(i + gl) % 4] + ' ' + TOXTXT[(i + gl + 1) % 4], 40, 230 + i * 84); }
    const r = i => { const x = Math.sin((gl + 1) * 51.7 + i * 17.3) * 43758.5; return x - Math.floor(x); };
    for (let i = 0; i < 4; i++) { const y = r(i) * H, h = 10 + r(i + 9) * 40; c.putImageData(c.getImageData(0, y, W, h), (r(i + 20) - 0.5) * 60, y); } }
  c.lineWidth = 14; c.strokeStyle = '#07070c'; c.strokeRect(7, 7, W - 14, H - 14); TWEETT.t.needsUpdate = true; }
const TWEETM = texMat(TWEETT);

// counter board (portrait)
const CB = canvasTex(640, 760); let cbKey = '';
function drawCB(top, n, bottom, col) { const key = top + n + bottom + col; if (key === cbKey) return; cbKey = key; const c = CB.x;
  c.fillStyle = '#0a0a0e'; rr(c, 4, 4, 632, 752, 40); c.fill(); c.strokeStyle = col; c.lineWidth = 16; rr(c, 10, 10, 620, 740, 36); c.stroke(); c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  c.font = '700 68px Space Grotesk, sans-serif'; c.fillStyle = '#ffffff'; c.fillText(top, 320, 130);
  let fs = 200; c.font = `700 ${fs}px Space Grotesk, sans-serif`; while (c.measureText(n).width > 580) { fs -= 6; c.font = `700 ${fs}px Space Grotesk, sans-serif`; } c.fillStyle = col; c.fillText(n, 320, 420);
  c.font = '700 64px Space Grotesk, sans-serif'; c.fillStyle = '#b8b8c4'; bottom.split('\n').forEach((l, k) => c.fillText(l, 320, 570 + k * 76)); CB.t.needsUpdate = true; }
const CBM = texMat(CB);
function mkBoard(parent, w, h) { const g = new THREE.Group(); parent.add(g); box(w + 0.1, h + 0.1, 0.06, 0x07070c, 1.0, g); const m = plane(w, h, CBM, g); m.position.z = 0.06; return g; }

// =========================== VOID (the chat feed world) ===========================
const VOID = mkSet('void');
mkFloor(VOID, 80, 80, 0x0c0a22);
{ const g = new THREE.GridHelper(80, 80, 0xb47aff, 0x2a1f5a); g.position.y = 0.01; g.material.transparent = true; g.material.opacity = 0.55; VOID.add(g); }
const VBUB = mkBubbles(VOID, 34);
const VBOARD = mkBoard(VOID, 1.8, 2.14);
const SMART = new THREE.Group(); VOID.add(SMART);
const SMT = canvasTex(640, 160); function drawSmart(k) { const c = SMT.x; c.clearRect(0, 0, 640, 160); c.fillStyle = '#0a0a0e'; rr(c, 6, 6, 628, 148, 30); c.fill(); c.lineWidth = 8; c.strokeStyle = '#C6FF3D'; c.stroke();
  c.font = '700 48px Space Grotesk, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText('SMARTER', 34, 52);
  c.fillStyle = '#2a2a36'; rr(c, 34, 92, 572, 40, 18); c.fill(); c.fillStyle = '#C6FF3D'; rr(c, 34, 92, Math.max(40, 572 * k), 40, 18); c.fill(); SMT.t.needsUpdate = true; }
drawSmart(0.1); plane(1.9, 0.475, texMat(SMT, { transparent: true }), SMART);
// "input funnel" on Tay's head = her weak spot (learns from anyone)
const FUNNEL = new THREE.Group(); TAY.inner.add(FUNNEL); FUNNEL.position.y = 1.18;
{ const f = inked(new THREE.CylinderGeometry(0.42, 0.08, 0.42, 28, 1, true), toon(0xC6FF3D, { side: THREE.DoubleSide }), 1.06); f.position.y = 0.2; FUNNEL.add(f); }
const WRING = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.05, 10, 48), flat(0xff3b30)); WRING.position.y = 0.25; FUNNEL.add(WRING);
const WEAK = labelPlane('WEAK SPOT', '#ff3b30', 90, 640, 150, 1.6, 0.375, '#0a0a0e', '#ff3b30'); VOID.add(WEAK);
const LEARN = labelPlane('LEARNS FROM\nANYONE', '#C6FF3D', 76, 640, 220, 1.7, 0.58, '#0a0a0e', '#C6FF3D'); VOID.add(LEARN);
// repeat-after-me chat insert
const RA = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.9), bubbleTex('repeat after me:\n#@%!&', 'user')); VOID.add(RA);
const RB = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.9), bubbleTex('#@%!&', 'toxic')); VOID.add(RB);
const TROLLAV = new THREE.Group(); VOID.add(TROLLAV);
const QA = labelPlane('THE AI?', '#7df9ff', 120, 900, 200, 2.4, 0.53, '#0a0a0e', '#7df9ff'); VOID.add(QA);
const QB = labelPlane('THE PEOPLE?', '#ff3b30', 120, 900, 200, 2.4, 0.53, '#0a0a0e', '#ff3b30'); VOID.add(QB);
const VLIGHT = new THREE.PointLight(0xb47aff, 1.6, 14, 1.2); VLIGHT.position.set(0, 4, 3); VOID.add(VLIGHT);
const VSTAR = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: 900 }, (_, i) => [(rnd(i) - 0.5) * 60, rnd(i + 5) * 25, -8 - rnd(i + 9) * 30]).flat(), 3)), new THREE.PointsMaterial({ color: 0xb8a8ff, size: 3, sizeAttenuation: false }));
VOID.add(VSTAR);

// =========================== LAB (launch day) ===========================
const LAB = mkSet('lab');
mkFloor(LAB, 30, 30, 0xc9d2de);
mkWall(LAB, 30, 8, 0, 4, -5, 0, 0x9fc0dc); mkWall(LAB, 20, 8, -4.5, 4, 0, Math.PI / 2, 0xb2cde2); mkWall(LAB, 20, 8, 4.5, 4, 0, -Math.PI / 2, 0xb2cde2);
const LSCR = canvasTex(640, 480); let lscrKey = '';
function drawLScr(mode, k = 0) { const key = mode + Math.round(k * 20); if (key === lscrKey) return; lscrKey = key; const c = LSCR.x; c.fillStyle = mode === 'sorry' ? '#1a1a24' : mode === 'night' ? '#05050a' : '#121232'; c.fillRect(0, 0, 640, 480);
  c.textAlign = 'center'; c.textBaseline = 'middle';
  if (mode === 'launch') { c.font = '700 64px Space Grotesk, sans-serif'; c.fillStyle = '#fff'; c.fillText('PROJECT', 320, 100); c.font = '700 190px Space Grotesk, sans-serif'; c.fillStyle = '#7df9ff'; c.fillText('TAY', 320, 250);
    c.fillStyle = '#2a2a46'; rr(c, 80, 370, 480, 44, 20); c.fill(); c.fillStyle = '#C6FF3D'; rr(c, 80, 370, Math.max(44, 480 * k), 44, 20); c.fill(); }
  if (mode === 'sorry') { c.font = '700 96px Space Grotesk, sans-serif'; c.fillStyle = '#9a9aa6'; c.fillText('OFFLINE', 320, 240); }
  if (mode === 'night') { c.font = '700 70px Space Grotesk, sans-serif'; c.fillStyle = '#ffd23d';  }
  LSCR.t.needsUpdate = true; }
const LSCRM = plane(3.2, 2.4, texMat(LSCR), LAB); LSCRM.position.set(0, 4.3, -4.92); box(3.35, 2.55, 0.08, 0x1b1b22, 1.0, LAB).position.set(0, 4.3, -4.99);
const PED = new THREE.Group(); LAB.add(PED); PED.position.set(0, 0, -1.2);
box(1.0, 0.3, 1.0, 0x2a2a36, 1.03, PED).position.y = 0.15;
{ const p = inked(new THREE.CylinderGeometry(0.9, 1.0, 0.3, 36), toon(0x2a2a36), 1.03, PED); p.position.y = 0.15; PED.remove(PED.children[0]); }
const PEDRING = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.05, 8, 48), flat(0x7df9ff)); PEDRING.rotation.x = -Math.PI / 2; PEDRING.position.y = 0.31; PED.add(PEDRING);
const BEAM = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.85, 4, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0x7df9ff, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false })); BEAM.position.y = 2.3; PED.add(BEAM);
// desks facing camera (LESSONS: no back-of-head shots); monitors angled to the side
const ENG = [];
for (const [x, z, col, ry] of [[-2.4, 0.6, 0x3a7bd5, 0.5], [2.4, 0.6, 0xe07a2f, -0.5], [-1.3, 2.4, 0x2fae7a, 0.25]]) {
  const b = bean(col, { hair: [0x2a1d14, 0x6a3a1a, 0x111111][ENG.length] }); b.g.position.set(x, 0, z); b.g.rotation.y = ry; LAB.add(b.g); badge(b); if (ENG.length === 0) glasses(b); ENG.push(b); }
const CONF = []; const CCOL = [0xC6FF3D, 0xff7ac8, 0x7df9ff, 0xffd23d, 0xffffff];
for (let i = 0; i < 70; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 0.14), flat(CCOL[i % 5], { side: THREE.DoubleSide })); m.userData.seed = rnd(i * 3.3); LAB.add(m); CONF.push(m); }
// launch console corner (local x = 9)
const LC = new THREE.Group(); LAB.add(LC); LC.position.set(9, 0, 0);
box(2.2, 1.0, 1.0, 0x2a2a36, 1.02, LC).position.set(0, 0.5, 0);
{ const top = box(2.2, 0.08, 1.1, 0x3a3a48, 1.02, LC); top.position.set(0, 1.04, 0.02); top.rotation.x = 0.25; }
const BTN = new THREE.Group(); LC.add(BTN); BTN.position.set(0.62, 1.12, 0.0); BTN.rotation.x = 0.25;
inked(new THREE.CylinderGeometry(0.28, 0.3, 0.08, 32), toon(0x1b1b22), 1.05, BTN);
const BTNCAP = inked(new THREE.CylinderGeometry(0.22, 0.22, 0.12, 32), toon(0xC6FF3D), 1.05, BTN); BTNCAP.position.y = 0.09;
{ const l = labelPlane('LAUNCH', '#C6FF3D', 80, 512, 128, 1.1, 0.275); l.position.set(0.1, 2.55, -1.6); l.scale.setScalar(1.3); LC.add(l); }
for (let i = 0; i < 6; i++) { const d = new THREE.Mesh(new THREE.CircleGeometry(0.04, 12), flat([0xff3b30, 0xC6FF3D, 0x7df9ff][i % 3])); d.position.set(-0.85 + i * 0.12 + (i > 2 ? 1.2 : 0), 0.85, 0.515); LC.add(d); }
const LENG = bean(0x8a5ad5, { hair: 0x2a1d14 }); LENG.g.position.set(0, 0, -0.9); LC.add(LENG.g); badge(LENG);
const LABL = new THREE.PointLight(0xffe0b0, 0.9, 12, 1.2); LABL.position.set(0, 3, 3); LAB.add(LABL);

// =========================== PLAZA (city, daytime) ===========================
const PLAZA = mkSet('plaza');
mkFloor(PLAZA, 60, 60, 0x8a92a6);
{ for (let i = 0; i < 12; i++) { const t2 = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.9), toon(i % 2 ? 0x9aa2b6 : 0x7e8698)); t2.rotation.x = -Math.PI / 2; t2.position.set(((i % 4) - 1.5) * 2, 0.005, -Math.floor(i / 4) * 2 + 1); PLAZA.add(t2); } }
const WINTEX = canvasTex(128, 256); { const c = WINTEX.x; c.fillStyle = '#5a6a8a'; c.fillRect(0, 0, 128, 256); for (let y = 0; y < 8; y++) for (let x = 0; x < 3; x++) { c.fillStyle = rnd(x * 9 + y) > 0.5 ? '#bfe0ff' : '#3a4a68'; c.fillRect(10 + x * 40, 10 + y * 31, 28, 20); } WINTEX.t.needsUpdate = true; WINTEX.t.wrapS = WINTEX.t.wrapT = THREE.RepeatWrapping; }
for (let i = 0; i < 9; i++) { const h = 8 + rnd(i) * 10, w = 3 + rnd(i + 3) * 2; const x = (i - 4) * 4.2, z = -9 - rnd(i + 7) * 4;
  const geo = new THREE.BoxGeometry(w, h, 3); const m = new THREE.Mesh(geo, new THREE.MeshToonMaterial({ map: WINTEX.t, gradientMap: ramp, color: [0xffffff, 0xffe0d0, 0xd0e8ff][i % 3] })); m.position.set(x, h / 2, z); PLAZA.add(m);
  const o = new THREE.Mesh(geo, INK); o.scale.setScalar(1.01); o.position.copy(m.position); PLAZA.add(o); }
const BILL = new THREE.Group(); PLAZA.add(BILL); BILL.position.set(0, 0, -5);
box(0.25, 3.0, 0.25, 0x3a3a48, 1.04, BILL).position.set(0, 1.5, -0.2);
box(2.75, 3.4, 0.2, 0x1b1b22, 1.02, BILL).position.set(0, 4.7, -0.1);
const BILLM = plane(2.5, 3.125, TWEETM, BILL); BILLM.position.set(0, 4.7, 0.04);
const BLIGHT = new THREE.PointLight(0xffffff, 0, 10, 1.5); BLIGHT.position.set(0, 4.5, -3.5); PLAZA.add(BLIGHT);
const PEOPLE = [];
const PCOL = [0xe85a5a, 0x4a8bd9, 0xf0b23a, 0x5ab87a, 0xb06ad0, 0x3ac0c0];
for (let i = 0; i < 6; i++) { const b = bean(PCOL[i], { hair: [0x2a1d14, 0x111111, 0x8a5a2a, 0x3a2a1a, 0xd8b060, 0x111111][i], skin: [0xf2dcc6, 0xc08a60, 0xf2dcc6, 0x8a5a3a, 0xf2dcc6, 0xd8a880][i] });
  b.phone = phoneIn(b, 1); PLAZA.add(b.g); PEOPLE.push(b); }
const PSPOTS = [[-1.3, 0.2], [1.25, 0.0], [-0.35, 1.3], [0.6, -1.2], [-2.3, -1.6], [2.2, -2.0]];
const HEARTS = []; const HT = canvasTex(128, 128); heart(HT.x, 64, 14, 100, '#ff4a8a'); HT.t.needsUpdate = true;
for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.32), texMat(HT, { transparent: true })); m.userData.seed = rnd(i * 5.1); PLAZA.add(m); HEARTS.push(m); }
const PBUB = mkBubbles(PLAZA, 10);

// =========================== TROLL CAVE (basement at night) ===========================
const CAVE = mkSet('cave');
mkFloor(CAVE, 14, 14, 0x1d1d22);
mkWall(CAVE, 14, 6, 0, 3, -2.8, 0, 0x1d2a2e); mkWall(CAVE, 14, 6, -3.6, 3, 0, Math.PI / 2, 0x223236); mkWall(CAVE, 14, 6, 3.6, 3, 0, -Math.PI / 2, 0x223236);
for (let i = 0; i < 4; i++) box(0.12, 0.12, 8, 0x3a3a40, 1.05, CAVE).position.set(-2.4 + i * 1.6, 4.3, 0);
box(3.6, 0.1, 1.0, 0x4a3a2a, 1.03, CAVE).position.set(0, 0.85, 0.1);
for (const x of [-1.6, 1.6]) for (const z of [-0.3, 0.5]) box(0.08, 0.85, 0.08, 0x2a2a2a, 1.05, CAVE).position.set(x, 0.42, z);
const TROLLS = []; const LAPS = [];
for (let i = 0; i < 3; i++) { const b = bean([0x2f4a2a, 0x3a3a46, 0x4a2f2f][i], { skin: [0xf2dcc6, 0xd8a880, 0xc08a60][i], hair: 0x111111 }); hood(b, [0x223a20, 0x2a2a34, 0x3a2222][i]); b.g.position.set((i - 1) * 1.15, 0, -0.75); CAVE.add(b.g); TROLLS.push(b);
  const lp = new THREE.Group(); lp.position.set((i - 1) * 1.15, 0.9, 0.05); CAVE.add(lp); box(0.62, 0.03, 0.42, 0x2a2a30, 1.05, lp);
  const lid = new THREE.Group(); lid.position.set(0, 0, 0.2); lp.add(lid); lid.rotation.x = 1.75; const lb = box(0.62, 0.42, 0.03, 0x2a2a30, 1.05, lid); lb.position.set(0, 0.0, -0.21);
  const lsc = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.34), flat(0x9aff9a)); lsc.position.set(0, 0.0, -0.236); lsc.rotation.y = Math.PI; lid.add(lsc); LAPS.push(lp); }
// pizza box + cans for life
box(0.6, 0.06, 0.6, 0xc49a5a, 1.05, CAVE).position.set(1.25, 0.93, 0.35);
for (let i = 0; i < 3; i++) inked(new THREE.CylinderGeometry(0.05, 0.05, 0.16, 12), toon([0xff3b30, 0xC6FF3D, 0x4a8bd9][i]), 1.1, CAVE).position.set(-1.5 + i * 0.13, 0.98, 0.4);
const FORUM = canvasTex(640, 560);
{ const c = FORUM.x; c.fillStyle = '#e8e8dc'; c.fillRect(0, 0, 640, 560); c.fillStyle = '#2a4a2a'; c.fillRect(0, 0, 640, 84); c.font = '700 52px Space Grotesk, sans-serif'; c.fillStyle = '#C6FF3D'; c.textBaseline = 'middle'; c.fillText('FORUM', 30, 44);
  c.fillStyle = '#c8c8b8'; c.fillRect(30, 110, 120, 120); c.fillStyle = '#9a9a8a'; for (let i = 0; i < 3; i++) c.fillRect(170, 120 + i * 36, 420 - i * 90, 18);
  c.fillStyle = '#121232'; rr(c, 30, 260, 580, 120, 24); c.fill(); c.fillStyle = '#7df9ff'; c.font = '700 66px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.fillText('@TayandYou', 320, 322);
  c.fillStyle = '#9a9a8a'; c.textAlign = 'left'; for (let i = 0; i < 2; i++) c.fillRect(30, 410 + i * 36, 560 - i * 160, 18);
  c.fillStyle = '#e0201a'; c.font = '700 54px Space Grotesk, sans-serif'; c.fillText('#@%! #@%!', 30, 520); FORUM.t.needsUpdate = true; }
const FORUMM = plane(2.0, 1.75, texMat(FORUM), CAVE); FORUMM.position.set(0, 2.75, -2.74); box(2.12, 1.87, 0.05, 0x07070c, 1.0, CAVE).position.set(0, 2.75, -2.79);
const PIN = labelPlane('NEW POST', '#ffffff', 70, 512, 140, 1.2, 0.33, '#e0201a'); PIN.position.set(0.7, 3.62, -2.69); PIN.rotation.z = -0.12; CAVE.add(PIN);
const ARROWS = []; for (let i = 0; i < 3; i++) { const a = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.3, 3), flat(0xff3b30)); a.rotation.z = Math.PI; CAVE.add(a); ARROWS.push(a); }
const BULB = new THREE.PointLight(0xffb060, 1.4, 9, 1.3); BULB.position.set(0, 2.6, 1.4); CAVE.add(BULB);
inked(new THREE.SphereGeometry(0.1, 12, 10), flat(0xffe0a0), 1.1, CAVE).position.set(0, 3.4, 1.2);
inked(new THREE.CylinderGeometry(0.01, 0.01, 1.0, 6), toon(0x111111), 1.2, CAVE).position.set(0, 3.95, 1.2);
const GLOWL = new THREE.PointLight(0x9aff9a, 1.1, 4, 1.5); GLOWL.position.set(0, 1.25, 0.1); CAVE.add(GLOWL); // LESSONS film8: monitor light ~1.1, warm fill on faces

// =========================== HQ (control room, night) ===========================
const HQ = mkSet('hq');
mkFloor(HQ, 30, 30, 0x141826);
mkWall(HQ, 30, 8, 0, 4, -5, 0, 0x1a2238); mkWall(HQ, 20, 8, -4.5, 4, 0, Math.PI / 2, 0x1d2640); mkWall(HQ, 20, 8, 4.5, 4, 0, -Math.PI / 2, 0x1d2640);
const HSCR = new THREE.Group(); HQ.add(HSCR); HSCR.position.set(0, 3.3, -4.9);
box(2.7, 3.3, 0.08, 0x07070c, 1.0, HSCR);
const HSCRM = plane(2.5, 3.125, TWEETM, HSCR); HSCRM.position.z = 0.06;
const SORRYT = canvasTex(512, 640); { const c = SORRYT.x; c.fillStyle = '#f5f5f7'; c.fillRect(0, 0, 512, 640); c.fillStyle = '#0d0d12'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.font = '600 34px Inter, sans-serif'; c.fillStyle = '#6a6a78'; c.fillText('OFFICIAL BLOG', 256, 70); c.fillStyle = '#0d0d12'; c.font = '700 96px Space Grotesk, sans-serif';
  ['WE ARE', 'DEEPLY', 'SORRY'].forEach((l, i) => c.fillText(l, 256, 200 + i * 104)); c.font = '600 34px Inter, sans-serif'; c.fillStyle = '#3a3a48'; c.fillText('for the unintended offensive', 256, 520); c.fillText('and hurtful tweets', 256, 562); SORRYT.t.needsUpdate = true; }
const SORRYM = texMat(SORRYT);
const OFFM = flat(0x0a0a10);
for (const x of [-2.6, 2.6]) { const r = box(1.0, 2.6, 0.9, 0x232838, 1.02, HQ); r.position.set(x, 1.3, -4.3); }
const HLEDS = []; for (const x of [-2.6, 2.6]) for (let j = 0; j < 12; j++) { const l = new THREE.Mesh(new THREE.CircleGeometry(0.035, 8), flat(0x7df9ff)); l.position.set(x - 0.3 + (j % 4) * 0.2, 0.6 + Math.floor(j / 4) * 0.6, -3.82); HQ.add(l); HLEDS.push(l); }
const STAFF = [0x3a7bd5, 0xe07a2f, 0x2fae7a].map((c, i) => { const b = bean(c, { hair: [0x2a1d14, 0x6a3a1a, 0x111111][i] }); HQ.add(b.g); badge(b); if (i === 0) glasses(b); return b; });
const HRED = new THREE.PointLight(0xff2a2a, 0, 12, 1.5); HRED.position.set(0, 5, -2); HQ.add(HRED);
const HWARM = new THREE.PointLight(0xffc890, 0.8, 10, 1.3); HWARM.position.set(0, 2.5, 3); HQ.add(HWARM);
const LASTB = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.94), bubbleTex('c u soon humans\nneed sleep now', 'sweet')); HQ.add(LASTB);
// plug corner (local x = 10)
const PC = new THREE.Group(); HQ.add(PC); PC.position.set(10, 0, 0);
mkWall(PC, 6, 5, 0, 2.5, -1.2, 0, 0x222a40);
box(0.7, 0.9, 0.12, 0xd8d8e0, 1.03, PC).position.set(0.55, 1.2, -1.12);
for (const x of [0.43, 0.67]) { const h = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.16), flat(0x111111)); h.position.set(x, 1.25, -1.05); PC.add(h); }
const PLUG = new THREE.Group(); PC.add(PLUG);
box(0.42, 0.42, 0.34, 0x1b1b22, 1.04, PLUG);
for (const x of [-0.12, 0.12]) box(0.05, 0.14, 0.14, 0xd0d0d8, 1.1, PLUG).position.set(x, 0.05, -0.22);
const CABLE = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0, 0, 0.17), V3(0, -0.2, 0.5), V3(-0.5, -0.9, 0.6), V3(-1.4, -1.15, 0.2), V3(-2.2, -1.2, -0.5)]), 40, 0.06, 8), toon(0x1b1b22)); PLUG.add(CABLE);
const PSIGN = labelPlane('TAY', '#7df9ff', 90, 384, 140, 0.8, 0.29, '#0a0a0e', '#7df9ff'); PSIGN.position.set(0.55, 1.9, -1.15); PC.add(PSIGN);
const PLEDS = []; for (let j = 0; j < 8; j++) { const l = new THREE.Mesh(new THREE.CircleGeometry(0.05, 10), flat(0x7df9ff)); l.position.set(-0.9 + (j % 4) * 0.22, 1.9 + Math.floor(j / 4) * 0.25, -1.17); PC.add(l); PLEDS.push(l); }
const HAND = new THREE.Group(); PC.add(HAND);
inked(new THREE.CapsuleGeometry(0.11, 0.9, 6, 12), toon(0x3a7bd5), 1.1, HAND).rotation.z = Math.PI / 2;
const HANDS = inked(new THREE.SphereGeometry(0.16, 14, 12), toon(SKIN), 1.1, HAND); HANDS.position.x = -0.55;
const SPARKS = []; for (let i = 0; i < 18; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 4), flat(i % 2 ? 0xffd23d : 0xffffff)); s.userData.seed = rnd(i * 4.4); PC.add(s); SPARKS.push(s); }

// =========================== CHINA (night street) ===========================
const CHINA = mkSet('china');
mkFloor(CHINA, 40, 60, 0x2a2026);
const SHOPT = canvasTex(256, 256); { const c = SHOPT.x; c.fillStyle = '#3a2a30'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#ffcc70'; c.fillRect(20, 120, 216, 120); c.fillStyle = '#c0302a'; c.fillRect(10, 40, 236, 50);
  c.fillStyle = '#ffd88a'; for (let i = 0; i < 4; i++) c.fillRect(30 + i * 52, 55, 30, 20); c.fillStyle = '#5a3a2a'; c.fillRect(120, 140, 16, 100); SHOPT.t.needsUpdate = true; }
for (const side of [-1, 1]) for (let i = 0; i < 6; i++) { const h = 4 + rnd(i + side * 7) * 3; const g2 = new THREE.BoxGeometry(3, h, 3);
  const m = new THREE.Mesh(g2, [toon(0x3a2a34), toon(0x3a2a34), toon(0x2a2026), toon(0x2a2026), new THREE.MeshToonMaterial({ map: SHOPT.t, gradientMap: ramp }), toon(0x3a2a34)]);
  m.position.set(side * 4.6, h / 2, 2 - i * 3.2); m.rotation.y = -side * Math.PI / 2; CHINA.add(m); const o = new THREE.Mesh(g2, INK); o.scale.setScalar(1.01); o.position.copy(m.position); o.rotation.copy(m.rotation); CHINA.add(o); }
const LANTERNS = [];
for (let r = 0; r < 6; r++) for (let k = 0; k < 5; k++) { const l = inked(new THREE.SphereGeometry(0.2, 16, 12), flat(0xff4030), 1.08, CHINA); l.scale.set(1, 0.85, 1); const x = -3 + k * 1.5; l.position.set(x, 4.2 - Math.cos((x / 3) * 1.2) * 0.35, 1 - r * 3.2); LANTERNS.push(l);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.05, 10), flat(0xffd23d)); cap.position.y = 0.2; l.add(cap); }
const CLIGHT = new THREE.PointLight(0xff8a50, 1.5, 16, 1.2); CLIGHT.position.set(0, 4, 0); CHINA.add(CLIGHT);
const CPEOPLE = [];
for (let i = 0; i < 7; i++) { const b = bean([0xe85a5a, 0x4a8bd9, 0xf0b23a, 0x5ab87a, 0xb06ad0, 0x3ac0c0, 0xf07a9a][i], { hair: 0x111111, skin: [0xf2d0b0, 0xe8c8a0, 0xf2d0b0, 0xe0b890, 0xf2d0b0, 0xe8c8a0, 0xf2d0b0][i] }); b.phone = phoneIn(b, 1, 0xC6FF3D); CHINA.add(b.g); CPEOPLE.push(b); }
const CBUB = mkBubbles(CHINA, 12); CBUB.forEach(m => m.material = BM.china[0]);
const CBOARD = mkBoard(CHINA, 1.8, 2.14);
