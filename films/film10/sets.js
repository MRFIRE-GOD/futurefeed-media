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

// counter board (portrait)
const CB = canvasTex(640, 760); let cbKey = '';
function drawCB(top, n, bottom, col) { const key = top + n + bottom + col; if (key === cbKey) return; cbKey = key; const c = CB.x;
  c.fillStyle = '#0a0a0e'; rr(c, 4, 4, 632, 752, 40); c.fill(); c.strokeStyle = col; c.lineWidth = 16; rr(c, 10, 10, 620, 740, 36); c.stroke(); c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  c.font = '700 68px Space Grotesk, sans-serif'; c.fillStyle = '#ffffff'; c.fillText(top, 320, 130);
  let fs = 200; c.font = `700 ${fs}px Space Grotesk, sans-serif`; while (c.measureText(n).width > 580) { fs -= 6; c.font = `700 ${fs}px Space Grotesk, sans-serif`; } c.fillStyle = col; c.fillText(n, 320, 420);
  c.font = '700 64px Space Grotesk, sans-serif'; c.fillStyle = '#b8b8c4'; bottom.split('\n').forEach((l, k) => c.fillText(l, 320, 570 + k * 76)); CB.t.needsUpdate = true; }
const CBM = texMat(CB);
function mkBoard(parent, w, h) { const g = new THREE.Group(); parent.add(g); box(w + 0.1, h + 0.1, 0.06, 0x07070c, 1.0, g); const m = plane(w, h, CBM, g); m.position.z = 0.06; return g; }

// ============================ shared textures ============================
// original bird design (NOT the real game's bird): round teal bird, white belly, lime crest, orange beak
function drawBirdIcon(c, x, y, s) {
  c.save(); c.translate(x, y); c.scale(s / 100, s / 100);
  c.fillStyle = '#3fd0e0'; c.beginPath(); c.arc(0, 0, 40, 0, 7); c.fill(); c.lineWidth = 7; c.strokeStyle = '#07070c'; c.stroke();
  c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(-4, 16, 24, 16, 0, 0, 7); c.fill();
  c.fillStyle = '#C6FF3D'; for (const [dx, dy] of [[-12, -44], [0, -50], [12, -44]]) { c.beginPath(); c.arc(dx, dy, 8, 0, 7); c.fill(); }
  c.fillStyle = '#ff9a2a'; c.beginPath(); c.moveTo(34, -2); c.lineTo(58, 6); c.lineTo(34, 14); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#fff'; c.beginPath(); c.arc(14, -10, 13, 0, 7); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(18, -10, 6, 0, 7); c.fill();
  c.restore(); }
function iconCanvas(c, x, y, s, col) { c.fillStyle = col; rr(c, x, y, s, s, s * 0.22); c.fill(); }
const BILLT = canvasTex(256, 128);
{ const c = BILLT.x; c.fillStyle = '#7fc46a'; c.fillRect(0, 0, 256, 128); c.strokeStyle = '#2f6a2a'; c.lineWidth = 8; c.strokeRect(8, 8, 240, 112);
  c.fillStyle = '#c8eab8'; c.beginPath(); c.arc(128, 64, 38, 0, 7); c.fill(); c.fillStyle = '#2f6a2a'; c.font = '700 64px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('$', 128, 66);
  c.font = '700 30px Space Grotesk, sans-serif'; c.fillText('100', 44, 34); c.fillText('100', 212, 96); BILLT.t.needsUpdate = true; }
const BILLM = new THREE.MeshBasicMaterial({ map: BILLT.t, side: THREE.DoubleSide, toneMapped: false });
const BILLGEO = new THREE.PlaneGeometry(0.46, 0.23);
function mkBills(parent, n) { const a = []; for (let i = 0; i < n; i++) { const m = new THREE.Mesh(BILLGEO, BILLM); m.userData.seed = rnd(i * 3.7 + 1); parent.add(m); a.push(m); } return a; }
function rainBills(arr, t, o) { arr.forEach((m, i) => { const s = m.userData.seed; const u = (t * (o.speed ?? 0.35) + s) % 1;
  m.position.set(o.x0 + (rnd(i + 2) - 0.5) * o.w, o.top - u * (o.top - o.bot), o.z0 + (rnd(i + 5) - 0.5) * o.d);
  m.rotation.set(t * 2.2 + i, t * 1.7 + i * 2, Math.sin(t * 3 + i) * 0.6); m.visible = o.on; }); }
// angry message bubbles (no real text: angry face + censored)
function angryTex(v) { const T = canvasTex(512, 220); const c = T.x; c.fillStyle = '#e0201a'; rr(c, 8, 8, 496, 170, 40); c.fill(); c.beginPath(); c.moveTo(80, 170); c.lineTo(50, 214); c.lineTo(140, 175); c.fill();
  c.lineWidth = 9; c.strokeStyle = '#07070c'; rr(c, 8, 8, 496, 170, 40); c.stroke();
  c.fillStyle = '#ffd23d'; c.beginPath(); c.arc(100, 93, 56, 0, 7); c.fill(); c.strokeStyle = '#07070c'; c.lineWidth = 6; c.stroke();
  c.fillStyle = '#07070c'; c.beginPath(); c.arc(80, 98, 8, 0, 7); c.arc(120, 98, 8, 0, 7); c.fill(); c.lineWidth = 7; c.beginPath(); c.moveTo(64, 74); c.lineTo(92, 86); c.moveTo(136, 74); c.lineTo(108, 86); c.stroke();
  c.beginPath(); c.arc(100, 136, 18, 1.15 * Math.PI, 1.85 * Math.PI); c.stroke();
  c.fillStyle = '#fff'; c.font = '700 84px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(['#@%!', '!!!!', '%&#!', 'WHY?!'][v], 330, 96);
  T.t.needsUpdate = true; return new THREE.MeshBasicMaterial({ map: T.t, transparent: true, toneMapped: false, side: THREE.DoubleSide }); }
const ANGRY = [0, 1, 2, 3].map(angryTex);
const ANGGEO = new THREE.PlaneGeometry(1.2, 0.52);
function mkAngry(parent, n) { const a = []; for (let i = 0; i < n; i++) { const m = new THREE.Mesh(ANGGEO, ANGRY[i % 4]); m.userData.seed = rnd(i * 5.3 + 2); parent.add(m); a.push(m); } return a; }
// tweet card (portrait)
const TWT = canvasTex(512, 680); let twtKey = '';
function drawTwt(mode) { if (mode === twtKey) return; twtKey = mode; const c = TWT.x, W = 512, H = 680;
  c.fillStyle = '#ffffff'; c.fillRect(0, 0, W, H);
  c.fillStyle = '#2a2a36'; c.beginPath(); c.arc(90, 90, 54, 0, 7); c.fill(); c.fillStyle = '#9a9aa6'; c.beginPath(); c.arc(90, 76, 20, 0, 7); c.fill(); c.beginPath(); c.ellipse(90, 124, 34, 22, 0, Math.PI, 0); c.fill();
  c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = '#0d0d12'; c.font = '700 42px Space Grotesk, sans-serif'; c.fillText('Dong Nguyen', 160, 72);
  c.fillStyle = '#6a6a78'; c.font = '600 28px Inter, sans-serif'; c.fillText(mode === 'down' ? 'Feb 8, 2014' : 'Feb 2014', 160, 114);
  const L = mode === 'hate' ? ['"Flappy Bird" is a', 'success of mine.', 'But it also ruins', 'my simple life.', 'So now I hate it.'] : ['I am sorry "Flappy', 'Bird" users, 22 hours', 'from now, I will take', '"Flappy Bird" down.', 'I cannot take', 'this anymore.'];
  c.fillStyle = '#0d0d12'; c.font = '700 44px Space Grotesk, sans-serif';
  L.forEach((l, i) => { const hot = (mode === 'hate' && i >= 3) || (mode === 'down' && (i === 1 || i === 2 || i === 3)); c.fillStyle = hot ? '#e0201a' : '#0d0d12'; c.fillText(l, 36, 210 + i * 66); });
  c.lineWidth = 14; c.strokeStyle = '#07070c'; c.strokeRect(7, 7, W - 14, H - 14); TWT.t.needsUpdate = true; }
const TWTM = texMat(TWT);

// ============================ the bird (original character) ============================
function mkBird() {
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
  inked(new THREE.SphereGeometry(0.5, 32, 24), toon(0x3fd0e0), 1.05, body);
  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.36, 24, 16), toon(0xffffff)); belly.position.set(0, -0.16, 0.25); belly.scale.set(1, 0.8, 0.6); body.add(belly);
  for (const [x, y, z] of [[-0.1, 0.52, 0.02], [0, 0.58, -0.06], [0.1, 0.52, 0.02]]) inked(new THREE.SphereGeometry(0.09, 12, 10), toon(0xC6FF3D), 1.1, body).position.set(x, y, z);
  const beak = inked(new THREE.ConeGeometry(0.12, 0.3, 16), toon(0xff9a2a), 1.08, body); beak.rotation.x = Math.PI / 2; beak.position.set(0, 0.0, 0.55);
  const eyes = [];
  for (const sx of [-1, 1]) { const e = new THREE.Group(); e.position.set(sx * 0.2, 0.16, 0.42); body.add(e);
    const w = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), flat(0xffffff)); w.scale.set(1, 1.15, 0.5); e.add(w);
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 10), flat(0x111111)); p.position.set(0, 0, 0.06); e.add(p);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.016, 6, 20), flat(0x07070c)); ring.scale.set(1, 1.15, 1); e.add(ring); eyes.push({ e, w, p }); }
  const wings = [];
  for (const sx of [-1, 1]) { const piv = new THREE.Group(); piv.position.set(sx * 0.46, 0.0, -0.05); body.add(piv);
    const w = inked(new THREE.SphereGeometry(0.2, 16, 12), toon(0x2aa8c0), 1.08, piv); w.scale.set(0.5, 1, 1.2); w.position.set(sx * 0.12, -0.12, 0); wings.push({ piv, sx }); }
  const dizzy = new THREE.Group(); g.add(dizzy); dizzy.position.y = 0.75;
  for (let i = 0; i < 3; i++) { const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.08), flat(0xffd23d)); dizzy.add(s); }
  return { g, body, eyes, wings, dizzy };
}
function poseBird(B, t, o = {}) {
  const fl = o.flap ?? 1; const a = Math.sin(t * (o.flapSpeed ?? 22)) * 0.9 * fl;
  B.wings.forEach(({ piv, sx }) => piv.rotation.z = sx * (0.3 + a));
  B.body.rotation.z = o.tilt ?? 0; B.body.rotation.y = o.turn ?? 0; B.body.rotation.x = o.pitch ?? 0;
  const ex = o.expr ?? 'happy';
  B.eyes.forEach(({ w, p }) => { const sc = ex === 'shock' ? 1.3 : 1; w.scale.set(sc, 1.15 * sc * ((t % 2.9) / 2.9 > 0.95 ? 0.15 : 1), 0.5); p.scale.setScalar(ex === 'shock' ? 0.6 : ex === 'dizzy' ? 0.01 : 1); });
  B.dizzy.visible = ex === 'dizzy'; B.dizzy.children.forEach((s, i) => { const an = t * 6 + i * 2.1; s.position.set(Math.cos(an) * 0.42, Math.sin(t * 8 + i) * 0.04, Math.sin(an) * 0.42); s.rotation.y = t * 5; });
}
const BIRD = mkBird();

// ============================ VOID (dark lime world) ============================
const VOID = mkSet('void');
mkFloor(VOID, 80, 80, 0x0a0c18);
{ const g = new THREE.GridHelper(80, 80, 0xC6FF3D, 0x1e2a20); g.position.y = 0.01; g.material.transparent = true; g.material.opacity = 0.45; VOID.add(g); }
const VSTAR = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: 900 }, (_, i) => [(rnd(i) - 0.5) * 60, rnd(i + 5) * 25, -8 - rnd(i + 9) * 30]).flat(), 3)), new THREE.PointsMaterial({ color: 0xc8ffa0, size: 3, sizeAttenuation: false }));
VOID.add(VSTAR);
const VLIGHT = new THREE.PointLight(0xC6FF3D, 1.2, 14, 1.2); VLIGHT.position.set(0, 4, 3); VOID.add(VLIGHT);
// giant phone
const PH = new THREE.Group(); VOID.add(PH);
box(2.2, 4.2, 0.22, 0x15151c, 1.02, PH);
const PHS = canvasTex(640, 1200); let phsKey = '';
const ICOLS = ['#ff6a5a', '#ffd23d', '#5ab87a', '#4a8bd9', '#b06ad0', '#ff9a2a', '#3ac0c0', '#e85a9a', '#8a9ab0', '#f0b23a', '#6a7ad8'];
function drawPhone(mode, k = 0, t = 0) { const jig = mode === 'delete' ? Math.round(Math.sin(t * 30) * 3) : 0; const key = mode + Math.round(k * 10) + jig; if (key === phsKey) return; phsKey = key; const c = PHS.x;
  const gr = c.createLinearGradient(0, 0, 0, 1200); gr.addColorStop(0, '#2a1f5a'); gr.addColorStop(1, '#0b3a4a'); c.fillStyle = gr; c.fillRect(0, 0, 640, 1200);
  c.fillStyle = '#fff'; c.font = '600 34px Inter, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('9:41', 40, 44);
  for (let i = 0; i < 16; i++) { const x = 48 + (i % 4) * 142, y = 110 + Math.floor(i / 4) * 170; if (i === 5) continue; iconCanvas(c, x, y, 118, ICOLS[i % ICOLS.length]); c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.arc(x + 59, y + 59, 30, 0, 7); c.fill(); }
  if (mode !== 'gone') { const x = 48 + 142 + jig, y = 280; c.save(); c.translate(x + 59, y + 59); c.rotate(jig * 0.02); iconCanvas(c, -59, -59, 118, '#8ad8ff'); drawBirdIcon(c, -2, 6, 82); c.restore();
    if (mode === 'delete' || mode === 'pressed') { c.fillStyle = '#8a8a9a'; c.beginPath(); c.arc(x + 4, y + 4, 20, 0, 7); c.fill(); c.strokeStyle = '#111'; c.lineWidth = 6; c.beginPath(); c.moveTo(x - 4, y - 4); c.lineTo(x + 12, y + 12); c.moveTo(x + 12, y - 4); c.lineTo(x - 4, y + 12); c.stroke(); } }
  if (mode === 'delete' || mode === 'pressed') { c.fillStyle = 'rgba(0,0,0,0.55)'; c.fillRect(0, 0, 640, 1200);
    c.fillStyle = '#16161e'; rr(c, 50, 600, 540, 470, 40); c.fill(); c.lineWidth = 8; c.strokeStyle = '#2a2a36'; c.stroke();
    c.textAlign = 'center'; c.fillStyle = '#fff'; c.font = '700 54px Space Grotesk, sans-serif'; c.fillText('Delete this game?', 320, 680);
    c.fillStyle = '#b8b8c4'; c.font = '600 32px Inter, sans-serif'; c.fillText('It makes $50,000 a day.', 320, 745);
    c.fillStyle = mode === 'pressed' ? '#a01010' : '#ff3b30'; rr(c, 90, 800, 460, 130, 34); c.fill(); c.fillStyle = '#fff'; c.font = '700 70px Space Grotesk, sans-serif'; c.fillText('DELETE', 320, 868);
    c.fillStyle = '#9a9aa6'; c.font = '600 36px Inter, sans-serif'; c.fillText('Cancel', 320, 1000); }
  if (mode === 'gone') { c.strokeStyle = 'rgba(255,255,255,0.35)'; c.setLineDash([14, 12]); c.lineWidth = 5; rr(c, 190, 280, 118, 118, 26); c.stroke(); c.setLineDash([]); }
  PHS.t.needsUpdate = true; }
const PHM = plane(2.0, 3.75, texMat(PHS), PH); PHM.position.z = 0.15;
// DELETE button centre on the phone (canvas 320,865 of 640x1200 -> local)
const DELPOS = V3(0, 3.75 * (0.5 - 865 / 1200), 0.16);
const ICONPOS = V3(2.0 * ((190 + 59) / 640 - 0.5), 3.75 * (0.5 - (280 + 59) / 1200), 0.16);
// giant finger (from bottom right)
const FING = new THREE.Group(); VOID.add(FING);
{ const arm = inked(new THREE.CapsuleGeometry(0.32, 2.4, 8, 16), toon(0x4a8bd9), 1.05, FING); arm.rotation.x = Math.PI / 2; arm.position.z = 1.9;
  const fist = inked(new THREE.SphereGeometry(0.42, 20, 16), toon(SKIN), 1.06, FING); fist.position.z = 0.55; fist.scale.set(1, 0.85, 1.1);
  const idx = inked(new THREE.CapsuleGeometry(0.13, 0.45, 8, 12), toon(SKIN), 1.08, FING); idx.rotation.x = Math.PI / 2; idx.position.set(0, 0.12, 0.05);
  const nail = new THREE.Mesh(new THREE.CircleGeometry(0.08, 14), flat(0xffe8e0)); nail.position.set(0, 0.255, -0.12); nail.rotation.x = -Math.PI / 2; FING.add(nail); }
// poof feathers
const FEATH = []; for (let i = 0; i < 26; i++) { const m = inked(new THREE.SphereGeometry(0.07, 8, 6), toon(i % 3 ? 0x3fd0e0 : 0xC6FF3D), 1.1, VOID); m.scale.set(1, 0.4, 2); m.userData.seed = rnd(i * 2.9); FEATH.push(m); }
const VBILLS = mkBills(VOID, 60);
// rank cards (portrait stack)
function cardTex(rank, mine) { const T = canvasTex(640, 160); const c = T.x; c.fillStyle = mine ? '#16161e' : '#1e1e28'; rr(c, 6, 6, 628, 148, 30); c.fill(); c.lineWidth = 8; c.strokeStyle = mine ? '#C6FF3D' : '#2a2a36'; c.stroke();
  c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = mine ? '#C6FF3D' : '#6a6a78'; let fs = 64; c.font = `700 ${fs}px Space Grotesk, sans-serif`; while (c.measureText(rank).width > 118) { fs -= 3; c.font = `700 ${fs}px Space Grotesk, sans-serif`; } c.fillText(rank, 22, 82);
  if (mine) { iconCanvas(c, 150, 24, 112, '#8ad8ff'); drawBirdIcon(c, 204, 84, 78); c.fillStyle = '#fff'; c.font = '700 52px Space Grotesk, sans-serif'; c.fillText('FLAPPY BIRD', 290, 82); }
  else { c.fillStyle = '#1e1e28'; c.fillRect(20, 20, 120, 120); iconCanvas(c, 150, 24, 112, ICOLS[rank.length * 3 % ICOLS.length]); c.fillStyle = '#3a3a48'; rr(c, 290, 56, 280, 22, 10); c.fill(); rr(c, 290, 92, 180, 18, 8); c.fill(); }
  T.t.needsUpdate = true; return T; }
const RANKS = []; for (let i = 0; i < 5; i++) { const T = cardTex('#' + (i + 1), false); const m = plane(2.4, 0.6, texMat(T, { transparent: true }), VOID); RANKS.push(m); }
const MYCARD = canvasTex(640, 160); let myKey = '';
function drawMyCard(rank) { if (rank === myKey) return; myKey = rank; const T = cardTex(rank, true); MYCARD.x.clearRect(0, 0, 640, 160); MYCARD.x.drawImage(T.c, 0, 0); MYCARD.t.needsUpdate = true; }
const MYC = plane(2.5, 0.625, texMat(MYCARD, { transparent: true }), VOID);
const NO1A = labelPlane('#1 IN AMERICA', '#C6FF3D', 84, 900, 170, 2.4, 0.45, '#0a0a0e', '#C6FF3D'); VOID.add(NO1A);
const NO1B = labelPlane('#1 IN CHINA', '#ffd23d', 84, 900, 170, 2.4, 0.45, '#0a0a0e', '#ffd23d'); VOID.add(NO1B);
const VBOARD = mkBoard(VOID, 1.8, 2.14);
const TWB = new THREE.Group(); VOID.add(TWB); box(2.25, 2.95, 0.06, 0x07070c, 1.0, TWB); { const m = plane(2.1, 2.79, TWTM, TWB); m.position.z = 0.06; }
const QA = labelPlane('MONEY?', '#C6FF3D', 130, 900, 210, 2.3, 0.54, '#0a0a0e', '#C6FF3D'); VOID.add(QA);
const QB = labelPlane('PEACE?', '#7df9ff', 130, 900, 210, 2.3, 0.54, '#0a0a0e', '#7df9ff'); VOID.add(QB);

// ============================ GAME (side-scroller sky) ============================
const GAME = mkSet('game');
{ const hills = canvasTex(1024, 256); const c = hills.x; c.fillStyle = '#5a3a8a'; c.beginPath(); c.moveTo(0, 256); for (let x = 0; x <= 1024; x += 16) c.lineTo(x, 150 - Math.sin(x * 0.012) * 50 - Math.sin(x * 0.031) * 20); c.lineTo(1024, 256); c.fill(); hills.t.needsUpdate = true; hills.t.wrapS = THREE.RepeatWrapping;
  const m = plane(60, 15, texMat(hills, { transparent: true }), GAME); m.position.set(0, 3.5, -14); GAME.userData.hills = m; }
const GROUND = new THREE.Group(); GAME.add(GROUND);
{ box(80, 1.2, 4, 0x3a8a4a, 1.0, GROUND).position.set(0, -0.6, 0); const strip = canvasTex(256, 32); const c = strip.x; for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#4aa85a' : '#3a8a4a'; c.beginPath(); c.moveTo(i * 32, 0); c.lineTo(i * 32 + 32, 0); c.lineTo(i * 32 + 16, 32); c.lineTo(i * 32 - 16, 32); c.fill(); } strip.t.needsUpdate = true; strip.t.wrapS = THREE.RepeatWrapping; strip.t.repeat.set(20, 1);
  const s = plane(80, 0.3, texMat(strip), GROUND); s.position.set(0, -0.15, 2.02); GROUND.userData.strip = strip; }
const CLOUDS = []; for (let i = 0; i < 10; i++) { const cg = new THREE.Group(); for (let k = 0; k < 4; k++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.6 + rnd(i * 4 + k) * 0.4, 14, 10), toon(0xfff0f8)); s.position.set(k * 0.7 - 1, Math.sin(k) * 0.2, 0); cg.add(s); } cg.position.set((i - 5) * 6, 5 + rnd(i) * 5, -8 - rnd(i + 3) * 4); GAME.add(cg); CLOUDS.push(cg); }
// pipes: metal purple-grey columns with bolted rings (our own look)
const PIPES = [];
function mkPipe() { const g = new THREE.Group(); inked(new THREE.CylinderGeometry(0.55, 0.55, 12, 24), toon(0x8a7ab8), 1.04, g).position.y = -6;
  const ring = inked(new THREE.CylinderGeometry(0.7, 0.7, 0.4, 24), toon(0x6a5a98), 1.05, g); ring.position.y = -0.2;
  for (let k = 0; k < 6; k++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), flat(0xd8d0f0)); const a = k / 6 * Math.PI * 2; b.position.set(Math.cos(a) * 0.71, -0.2, Math.sin(a) * 0.71); g.add(b); } return g; }
for (let i = 0; i < 5; i++) { const lo = mkPipe(); const hi = mkPipe(); hi.rotation.z = Math.PI; GAME.add(lo); GAME.add(hi); PIPES.push({ lo, hi, gap: 2.6 + rnd(i * 7) * 1.6 }); }
const TAPR = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.38, 32), flat(0xC6FF3D, { transparent: true, side: THREE.DoubleSide })); GAME.add(TAPR);
const SCORE = canvasTex(256, 160); let scoreKey = '';
function drawScore(n) { if (n === scoreKey) return; scoreKey = n; const c = SCORE.x; c.clearRect(0, 0, 256, 160); c.font = '700 130px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 16; c.strokeStyle = '#07070c'; c.strokeText(n, 128, 84); c.fillStyle = '#fff'; c.fillText(n, 128, 84); SCORE.t.needsUpdate = true; }
const SCOREM = plane(0.9, 0.56, texMat(SCORE, { transparent: true }), GAME);
const GOVER = labelPlane('GAME OVER', '#ff3b30', 110, 900, 190, 2.6, 0.55, '#0a0a0e', '#ff3b30'); GAME.add(GOVER);
const TRYT = canvasTex(640, 160); let tryKey = '';
function drawTry(n) { if (n === tryKey) return; tryKey = n; const c = TRYT.x; c.clearRect(0, 0, 640, 160); c.fillStyle = '#0a0a0e'; rr(c, 6, 6, 628, 148, 30); c.fill(); c.lineWidth = 8; c.strokeStyle = '#ffd23d'; c.stroke(); c.font = '700 76px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#ffd23d'; c.fillText('TRY #' + n, 320, 84); TRYT.t.needsUpdate = true; }
const TRYM = plane(2.0, 0.5, texMat(TRYT, { transparent: true }), GAME);
const BONK = []; for (let i = 0; i < 8; i++) { const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.1), flat(i % 2 ? 0xffd23d : 0xffffff)); s.userData.seed = rnd(i * 6.1); GAME.add(s); BONK.push(s); }

// ============================ ROOM (Hanoi apartment at night) ============================
const ROOM = mkSet('room');
mkFloor(ROOM, 14, 14, 0x5a3e2a);
mkWall(ROOM, 14, 6, 0, 3, -3.2, 0, 0x1f3a40); mkWall(ROOM, 14, 6, -3.4, 3, 0, Math.PI / 2, 0x234046); mkWall(ROOM, 14, 6, 3.4, 3, 0, -Math.PI / 2, 0x234046);
const CITYT = canvasTex(512, 384);
{ const c = CITYT.x; const g = c.createLinearGradient(0, 0, 0, 384); g.addColorStop(0, '#0a0a24'); g.addColorStop(1, '#3a1f4a'); c.fillStyle = g; c.fillRect(0, 0, 512, 384);
  for (let i = 0; i < 14; i++) { const w = 30 + rnd(i) * 40, h = 120 + rnd(i + 4) * 200, x = i * 38 - 10; c.fillStyle = ['#1a1a30', '#22223a', '#2a2040'][i % 3]; c.fillRect(x, 384 - h, w, h);
    for (let y = 384 - h + 10; y < 380; y += 18) for (let xx = x + 5; xx < x + w - 8; xx += 12) if (rnd(xx * 3 + y) > 0.55) { c.fillStyle = rnd(xx + y) > 0.5 ? '#ffd88a' : '#ffb060'; c.fillRect(xx, y, 6, 9); } }
  // tangle of street wires
  c.strokeStyle = '#05050a'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(0, 150 + i * 14); c.quadraticCurveTo(256, 200 + i * 18, 512, 140 + i * 12); c.stroke(); }
  CITYT.t.needsUpdate = true; }
const WIN = plane(3.0, 2.25, texMat(CITYT), ROOM); WIN.position.set(0.6, 3.0, -3.17);
{ for (const [w, h, x, y] of [[3.2, 0.1, 0.6, 4.17], [3.2, 0.1, 0.6, 1.83], [0.1, 2.4, -0.95, 3.0], [0.1, 2.4, 2.15, 3.0], [0.06, 2.3, 0.6, 3.0]]) box(w, h, 0.08, 0x2a1a10, 1.02, ROOM).position.set(x, y, -3.12); }
// desk turned toward the camera, laptop angled to dev's side (LESSONS: no back-of-head, keep face clear)
const DESK = new THREE.Group(); ROOM.add(DESK); DESK.position.set(0, 0, -0.6);
box(2.2, 0.08, 0.9, 0x8a5a3a, 1.03, DESK).position.set(0, 0.86, 0);
for (const x of [-1.0, 1.0]) for (const z of [-0.38, 0.38]) box(0.07, 0.86, 0.07, 0x5a3a24, 1.05, DESK).position.set(x, 0.43, z);
const LAP = new THREE.Group(); DESK.add(LAP); LAP.position.set(0.55, 0.9, 0.05); LAP.rotation.y = -0.9;
box(0.7, 0.03, 0.48, 0xb8b8c4, 1.05, LAP).position.y = 0.015;
const LID = new THREE.Group(); LAP.add(LID); LID.position.set(0, 0.03, -0.24); LID.rotation.x = -0.25;
box(0.7, 0.46, 0.025, 0xb8b8c4, 1.05, LID).position.y = 0.23;
const LSCR = canvasTex(512, 336); let lsKey = '';
function drawLap(mode, k = 0) { const key = mode + Math.round(k * 12); if (key === lsKey) return; lsKey = key; const c = LSCR.x; c.fillStyle = '#0d1020'; c.fillRect(0, 0, 512, 336);
  if (mode === 'code') { c.font = '500 22px JetBrains Mono, monospace'; c.textBaseline = 'top'; const n = Math.floor(k * 12); for (let i = 0; i < n; i++) { c.fillStyle = ['#C6FF3D', '#7df9ff', '#ff9a2a', '#b8b8c4'][i % 4]; c.fillText(['tap() {', '  bird.vy = -8', '}', 'update() {', '  bird.y += vy', '  if (hit(pipe))', '    gameOver()', '}', 'score++', 'draw()', '// v1.0', 'ship it'][i], 24 + (i % 3 === 1 ? 24 : 0), 20 + i * 25); } }
  if (mode === 'sky') { const g = c.createLinearGradient(0, 0, 0, 336); g.addColorStop(0, '#6a4ab8'); g.addColorStop(1, '#ff9a6a'); c.fillStyle = g; c.fillRect(0, 0, 512, 336); c.fillStyle = '#8a7ab8'; c.fillRect(380, 200, 60, 136); c.fillRect(380, 0, 60, 90); }
  if (mode === 'flat') { c.fillStyle = '#16161e'; c.fillRect(0, 0, 512, 336); c.font = '700 40px Space Grotesk, sans-serif'; c.fillStyle = '#9a9aa6'; c.textAlign = 'center'; c.fillText('DOWNLOADS', 256, 70); c.strokeStyle = '#ff3b30'; c.lineWidth = 8; c.beginPath(); c.moveTo(40, 250); for (let x = 40; x <= 470; x += 30) c.lineTo(x, 250 - Math.sin(x) * 6); c.stroke(); }
  if (mode === 'off') { c.fillStyle = '#050508'; c.fillRect(0, 0, 512, 336); }
  LSCR.t.needsUpdate = true; }
const LSM = plane(0.64, 0.42, texMat(LSCR), LID); LSM.position.set(0, 0.23, 0.014);
const LGLOW = new THREE.PointLight(0x7df9ff, 0.6, 3, 1.5); LGLOW.position.set(0.3, 1.3, 0); DESK.add(LGLOW);
const LAMP = new THREE.PointLight(0xffb060, 1.4, 8, 1.3); LAMP.position.set(-1.2, 2.0, 0.6); ROOM.add(LAMP);
{ const lb = new THREE.Group(); DESK.add(lb); lb.position.set(-0.85, 0.9, -0.15); inked(new THREE.CylinderGeometry(0.12, 0.14, 0.04, 16), toon(0x2a2a30), 1.08, lb); inked(new THREE.CylinderGeometry(0.015, 0.015, 0.5, 6), toon(0x2a2a30), 1.2, lb).position.y = 0.25;
  const sh = inked(new THREE.ConeGeometry(0.16, 0.18, 16, 1, true), toon(0xC6FF3D, { side: THREE.DoubleSide }), 1.06, lb); sh.position.set(0.08, 0.5, 0.05); sh.rotation.z = 0.5; }
// cup of coffee + noodle box for life
inked(new THREE.CylinderGeometry(0.06, 0.05, 0.13, 12), toon(0xffffff), 1.1, DESK).position.set(-0.45, 0.965, 0.25);
box(0.18, 0.16, 0.14, 0xff6a5a, 1.06, DESK).position.set(-0.7, 0.98, 0.25);
// ceiling fan
const FAN = new THREE.Group(); ROOM.add(FAN); FAN.position.set(0, 4.6, 0.3);
inked(new THREE.CylinderGeometry(0.12, 0.12, 0.12, 12), toon(0xd8d8e0), 1.1, FAN); for (let i = 0; i < 3; i++) { const b = box(1.2, 0.03, 0.22, 0xd8d8e0, 1.05, FAN); b.position.set(Math.cos(i * 2.09) * 0.6, -0.05, Math.sin(i * 2.09) * 0.6); b.rotation.y = -i * 2.09; }
inked(new THREE.CylinderGeometry(0.02, 0.02, 1.2, 6), toon(0xd8d8e0), 1.2, ROOM).position.set(0, 5.2, 0.3);
const DEV = bean(0x4a8bd9, { hair: 0x111111, skin: 0xe8c8a0 }); glasses(DEV); ROOM.add(DEV.g);
DEV.phone = phoneIn(DEV, 1, 0x8ad8ff);
const STOOL = box(0.6, 0.5, 0.6, 0x3a2a20, 1.04, ROOM);
const RBILLS = mkBills(ROOM, 50);
const RBOARD = mkBoard(ROOM, 1.4, 1.66);
const RANG = mkAngry(ROOM, 14);
const NOTIF = []; for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(0.12, 16), flat(0xff3b30)); ROOM.add(m); NOTIF.push(m); }

// ============================ STREET (city day) ============================
const STREET = mkSet('street');
mkFloor(STREET, 60, 60, 0x6a6e7a);
{ const sw = new THREE.Mesh(new THREE.PlaneGeometry(60, 6), toon(0xb0a898)); sw.rotation.x = -Math.PI / 2; sw.position.set(0, 0.01, -1); STREET.add(sw);
  for (let i = 0; i < 12; i++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.15), flat(0xf0f0e0)); l.rotation.x = -Math.PI / 2; l.position.set(-14 + i * 2.6, 0.02, 3.6); STREET.add(l); } }
const BWIN = canvasTex(128, 256); { const c = BWIN.x; c.fillStyle = '#c8a888'; c.fillRect(0, 0, 128, 256); for (let y = 0; y < 8; y++) for (let x = 0; x < 3; x++) { c.fillStyle = rnd(x * 7 + y * 3) > 0.4 ? '#8ac8e8' : '#4a6a88'; c.fillRect(12 + x * 38, 14 + y * 30, 26, 18); } BWIN.t.needsUpdate = true; }
for (let i = 0; i < 10; i++) { const h = 7 + rnd(i * 3) * 9, w = 3.2 + rnd(i + 2) * 1.5; const geo = new THREE.BoxGeometry(w, h, 3);
  const m = new THREE.Mesh(geo, new THREE.MeshToonMaterial({ map: BWIN.t, gradientMap: ramp, color: [0xffffff, 0xffd8c8, 0xd8e8ff, 0xe8ffd8][i % 4] })); m.position.set((i - 5) * 4.4, h / 2, -6 - rnd(i + 9) * 2); STREET.add(m);
  const o = new THREE.Mesh(geo, INK); o.scale.setScalar(1.01); o.position.copy(m.position); STREET.add(o); }
// big screen on a building (countdown)
const BIGS = new THREE.Group(); STREET.add(BIGS); BIGS.position.set(0, 6.2, -4.3);
box(3.0, 3.5, 0.12, 0x07070c, 1.0, BIGS); { const m = plane(2.8, 3.32, CBM, BIGS); m.position.z = 0.08; }
// bus stop
const BUS = new THREE.Group(); STREET.add(BUS); BUS.position.set(8, 0, -1.6);
box(3.4, 0.08, 1.2, 0x3a3a48, 1.03, BUS).position.set(0, 2.6, 0); box(3.4, 2.5, 0.05, 0x8ac8e8, 1.0, BUS).position.set(0, 1.35, -0.58);
for (const x of [-1.65, 1.65]) box(0.08, 2.6, 0.08, 0x3a3a48, 1.05, BUS).position.set(x, 1.3, -0.55);
box(2.8, 0.1, 0.5, 0x8a5a3a, 1.04, BUS).position.set(0, 0.55, -0.25);
const LAMPP = new THREE.Group(); STREET.add(LAMPP); LAMPP.position.set(-6, 0, 0.6);
inked(new THREE.CylinderGeometry(0.09, 0.11, 4.2, 10), toon(0x2a2a30), 1.08, LAMPP).position.y = 2.1; inked(new THREE.SphereGeometry(0.25, 12, 10), flat(0xffe8a0), 1.08, LAMPP).position.y = 4.3;
const WALKERS = [], SITTERS = [];
const WCOL = [0xe85a5a, 0x4a8bd9, 0xf0b23a, 0x5ab87a, 0xb06ad0, 0x3ac0c0, 0xf07a9a, 0x8a6ad8];
for (let i = 0; i < 8; i++) { const b = bean(WCOL[i], { hair: [0x2a1d14, 0x111111, 0x8a5a2a, 0x3a2a1a, 0xd8b060, 0x111111, 0x6a3a1a, 0x111111][i], skin: [0xf2dcc6, 0xc08a60, 0xf2dcc6, 0x8a5a3a, 0xf2dcc6, 0xd8a880, 0xe8c8a0, 0xa06a48][i] }); b.phone = phoneIn(b, 1, 0x8ad8ff); STREET.add(b.g); WALKERS.push(b); }
for (let i = 0; i < 3; i++) { const b = bean([0xff9a2a, 0x5a8a5a, 0xd85a8a][i], { hair: [0x111111, 0x8a5a2a, 0x2a1d14][i], skin: [0xe8c8a0, 0xf2dcc6, 0xc08a60][i] }); b.phone = phoneIn(b, 1, 0x8ad8ff); BUS.add(b.g); SITTERS.push(b); }
const RAGEB = mkAngry(STREET, 6);
const SBONK = []; for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.09), flat(0xffd23d)); STREET.add(s); SBONK.push(s); }

// ============================ DOOR (press outside his home, night) ============================
const DOOR = mkSet('door');
mkFloor(DOOR, 30, 30, 0x2a2a30);
mkWall(DOOR, 14, 6, 0, 3, 3.2, Math.PI, 0x2a3a3a); // house wall behind the camera side (the door we look out of)
const DLIGHT = new THREE.PointLight(0xffc890, 2.2, 14, 1.1); DLIGHT.position.set(0, 3, 1.8); DOOR.add(DLIGHT);
const FLASHL = new THREE.PointLight(0xffffff, 0, 14, 1.2); FLASHL.position.set(0, 2.2, -1); DOOR.add(FLASHL);
{ // street opposite: low houses + gate
  for (let i = 0; i < 6; i++) { const h = 3 + rnd(i * 5) * 3; box(3, h, 3, [0x3a3040, 0x30384a, 0x403a30][i % 3], 1.01, DOOR).position.set((i - 2.5) * 3.2, h / 2, -9); }
  for (let i = 0; i < 6; i++) { const w = plane(0.5, 0.6, flat(rnd(i) > 0.4 ? 0xffd88a : 0x30304a), DOOR); w.position.set((i - 2.5) * 3.2, 2.0, -7.47); } }
const REPS = []; const CAMS = [];
for (let i = 0; i < 6; i++) { const b = bean([0x3a3a46, 0x5a4a3a, 0x2a3a5a, 0x4a2a3a, 0x3a5a4a, 0x5a5a5a][i], { hair: [0x111111, 0x2a1d14, 0x8a5a2a, 0x111111, 0x3a2a1a, 0xd8b060][i], skin: [0xf2dcc6, 0xc08a60, 0xe8c8a0, 0x8a5a3a, 0xf2dcc6, 0xd8a880][i] });
  DOOR.add(b.g); REPS.push(b);
  // held with arm x-rotation ~ -1.4: local -y = forward, local +z = up
  const cam = new THREE.Group(); b.arms[1].add(cam); cam.position.set(0, -0.6, 0.05); box(0.3, 0.2, 0.24, 0x15151c, 1.06, cam); const lens = inked(new THREE.CylinderGeometry(0.08, 0.08, 0.16, 14), toon(0x2a2a30), 1.08, cam); lens.position.y = -0.17;
  const fl = new THREE.Mesh(new THREE.CircleGeometry(0.11, 16), flat(0xffffff, { transparent: true })); fl.position.set(0, -0.11, 0.2); fl.rotation.x = Math.PI / 2; cam.add(fl); cam.flash = fl; CAMS.push(cam);
  if (i % 2) { const mic = new THREE.Group(); b.arms[0].add(mic); mic.position.set(0, -0.6, 0.05); inked(new THREE.CylinderGeometry(0.025, 0.03, 0.3, 8), toon(0x15151c), 1.15, mic).position.y = -0.15; inked(new THREE.SphereGeometry(0.07, 10, 8), toon(0x3a3a46), 1.1, mic).position.y = -0.32; } }

// ============================ AUCTION ============================
const AUC = mkSet('auction');
mkFloor(AUC, 30, 30, 0x3a1a20);
mkWall(AUC, 30, 8, 0, 4, -4, 0, 0x2a1418);
const CURT = canvasTex(256, 256); { const c = CURT.x; for (let x = 0; x < 256; x += 32) { const g = c.createLinearGradient(x, 0, x + 32, 0); g.addColorStop(0, '#5a0a14'); g.addColorStop(0.5, '#a01a2a'); g.addColorStop(1, '#5a0a14'); c.fillStyle = g; c.fillRect(x, 0, 32, 256); } CURT.t.needsUpdate = true; CURT.t.wrapS = THREE.RepeatWrapping; CURT.t.repeat.set(4, 1); }
{ const m = plane(14, 7, texMat(CURT), AUC); m.position.set(0, 3.5, -3.95); }
const PEDA = new THREE.Group(); AUC.add(PEDA); PEDA.position.set(0, 0, -1.2);
inked(new THREE.CylinderGeometry(0.45, 0.55, 1.1, 24), toon(0xe8e0d0), 1.04, PEDA).position.y = 0.55;
inked(new THREE.CylinderGeometry(0.5, 0.5, 0.08, 24), toon(0x8a1a2a), 1.05, PEDA).position.y = 1.14;
const APH = new THREE.Group(); PEDA.add(APH); APH.position.set(0, 1.55, 0); APH.rotation.x = -0.15;
box(0.42, 0.8, 0.05, 0x15151c, 1.06, APH);
const APS = canvasTex(256, 480); { const c = APS.x; const g = c.createLinearGradient(0, 0, 0, 480); g.addColorStop(0, '#2a1f5a'); g.addColorStop(1, '#0b3a4a'); c.fillStyle = g; c.fillRect(0, 0, 256, 480); iconCanvas(c, 68, 150, 120, '#8ad8ff'); drawBirdIcon(c, 126, 214, 84);
  c.fillStyle = '#fff'; c.font = '700 30px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.fillText('STILL HERE', 128, 330); APS.t.needsUpdate = true; }
{ const m = plane(0.38, 0.72, texMat(APS), APH); m.position.z = 0.03; }
const SPOT = new THREE.SpotLight(0xfff0d0, 3, 12, 0.35, 0.5, 1); SPOT.position.set(0, 6, 1); SPOT.target.position.set(0, 1.4, -1.2); AUC.add(SPOT); AUC.add(SPOT.target);
const AUCT = bean(0x1b1b22, { hair: 0x8a8a90, collar: 1, skin: 0xf2dcc6 }); AUC.add(AUCT.g);
const POD = box(0.9, 1.1, 0.6, 0x6a3a24, 1.04, AUC);
const GAVEL = new THREE.Group(); AUCT.arms[1].add(GAVEL); GAVEL.position.set(0, -0.62, 0.05); { const h = inked(new THREE.CylinderGeometry(0.02, 0.02, 0.4, 8), toon(0x5a3a24), 1.2, GAVEL); h.rotation.x = Math.PI / 2; h.position.z = 0.15; const hd = inked(new THREE.CylinderGeometry(0.07, 0.07, 0.22, 12), toon(0x6a4a2a), 1.1, GAVEL); hd.position.z = 0.35; hd.rotation.z = Math.PI / 2; }
const BLIT = new THREE.PointLight(0xffd8b0, 1.6, 10, 1.2); BLIT.position.set(0, 3, 0.5); AUC.add(BLIT);
const BIDDERS = [];
for (let i = 0; i < 5; i++) { const b = bean([0xe85a5a, 0x4a8bd9, 0xf0b23a, 0x5ab87a, 0xb06ad0][i], { hair: [0x2a1d14, 0x111111, 0x8a5a2a, 0x3a2a1a, 0xd8b060][i], skin: [0xf2dcc6, 0xc08a60, 0xf2dcc6, 0x8a5a3a, 0xe8c8a0][i] }); AUC.add(b.g); BIDDERS.push(b);
  const pad = new THREE.Group(); b.arms[1].add(pad); pad.position.set(0, -0.75, 0); inked(new THREE.CylinderGeometry(0.015, 0.015, 0.3, 6), toon(0x5a3a24), 1.2, pad).position.y = -0.05;
  const disc = labelPlane(String(10 + i * 7), '#0d0d12', 110, 256, 256, 0.32, 0.32, '#ffffff'); disc.position.set(0, -0.3, 0); pad.add(disc); b.pad = pad; }
const ABOARD = mkBoard(AUC, 1.6, 1.9);
