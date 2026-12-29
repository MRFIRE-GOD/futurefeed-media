// ---------- shots ----------
await landDots(); { const GM = dotMapTex([-180, 180], [-90, 90], 2048, 1024, { step: 9, col: '#4a7ad8', bg: '#071228' }); GSPH.material.map = GM.T.t; GSPH.material.needsUpdate = true; }
const GRADE = { square: { warm: 0.0, bloom: 1.1, sat: 1.12, contrast: 0.42, vignette: 0.45 }, lab: { warm: 0.05, bloom: 0.8, sat: 1.0, contrast: 0.4 }, void: { bloom: 1.15, sat: 1.15, air: 0, contrast: 0.42 },
  office: { warm: 0.03, bloom: 0.85, sat: 1.04, contrast: 0.42 }, globe: { bloom: 1.1, sat: 1.15, air: 0, contrast: 0.4 }, home: { warm: 0.07, bloom: 0.85, sat: 1.06 }, store: { warm: -0.02, bloom: 1.0, sat: 1.15, contrast: 0.42 }, room: { bloom: 0.9, sat: 1.15, warm: 0.02 } };
const OX = 30, DX = 30, CX = -30, SX = 40, DZ = 40;
const S = {
  hookClock: { set: 'square', ease: 'out', c0: [1.2, 1.2, 2.2], c1: [0.6, 1.5, 0.2], l0: [0, 10.4, -15], l1: [0, 12.4, -15], fov: 56 },
  hookCrowd: { set: 'square', antic: 0.08, c0: [-1.1, 1.15, -10.6], c1: [-0.6, 1.35, -9.8], l0: [0.1, 1.85, -5.2], l1: [0.15, 1.8, -5.4], fov: 46, look: { near: 1.4 } },
  sixties: { set: 'lab', ease: 'drift', c0: [-3.6, 1.6, 1.6], c1: [-1.6, 1.45, 1.2], l0: [-2.6, 1.3, -3.4], l1: [-1.0, 1.25, -2.0], fov: 52 },
  tape: { set: 'lab', antic: 0.06, c0: [1.0, 1.55, 0.2], c1: [1.1, 1.8, -0.5], l0: [1.1, 1.95, -3.4], l1: [1.15, 2.2, -3.5], fov: 50 },
  cards: { set: 'lab', antic: 0.05, c0: [-0.1, 1.5, 2.3], c1: [-0.35, 1.4, 1.85], l0: [-0.75, 1.05, -0.2], l1: [-0.72, 1.0, -0.2], fov: 50 },
  cardClose: { set: 'lab', antic: 0.06, look: { insert: 1, aperture: 0.25 }, c0: [-0.5, 1.3, 0.75], c1: [-0.55, 1.1, 0.4], l0: [-0.75, 0.8, 0.1], l1: [-0.75, 0.8, 0.1], fov: 50 },
  smart: { set: 'void', antic: 0.06, c0: [-1.2, 2.0, 5.6], c1: [-0.5, 2.3, 4.6], l0: [0, 2.4, -2], l1: [0, 2.4, -2], fov: 46 },
  flip: { set: 'void', ease: 'drift', c0: [0.9, 1.9, 5.4], c1: [-0.4, 1.6, 3.4], l0: [0.4, 1.9, -1.4], l1: [0.6, 1.7, -1.4], fov: 52 },
  reader: { set: 'void', antic: 0.08, c0: [0.75, 1.45, 1.35], c1: [0.6, 1.3, 0.95], l0: [1.2, 1.15, -0.5], l1: [1.25, 1.12, -0.55], fov: 50 },
  banks: { set: 'void', antic: 0.07, c0: [DX - 4.0, 2.2, 4.8], c1: [DX - 4.4, 1.9, 3.3], l0: [DX - 4.5, 1.7, 0.3], l1: [DX - 4.5, 1.6, 0.6], fov: 48 },
  grid: { set: 'void', antic: 0.06, c0: [DX - 2.4, 2.4, 4.2], c1: [DX + 3.6, 2.2, 4.0], l0: [DX - 1.5, 1.6, -0.4], l1: [DX + 4.3, 2.1, -0.2], fov: 52 },
  warn: { set: 'lab', antic: 0.05, c0: [OX + 0.7, 1.5, 2.6], c1: [OX + 0.6, 1.5, 1.5], l0: [OX + 0.05, 1.5, -0.5], l1: [OX + 0.05, 1.55, -0.5], fov: 48 },
  ignored: { set: 'lab', ease: 'reveal', c0: [OX - 0.8, 1.55, 1.6], c1: [OX - 1.6, 1.8, 3.6], l0: [OX + 0.2, 1.3, -0.5], l1: [OX + 0.4, 1.2, -0.6], fov: 50 },
  panic: { set: 'office', antic: 0.08, c0: [0.35, 1.7, -5.9], c1: [0.2, 1.55, -4.9], l0: [0, 1.35, 1.0], l1: [0, 1.3, 0.0], fov: 58 },
  coders: { set: 'office', antic: 0.05, c0: [0.3, 1.5, 1.6], c1: [0.1, 1.4, -0.3], l0: [1.9, 1.15, -0.4], l1: [1.9, 1.15, -2.0], fov: 54 },
  money: { set: 'office', ease: 'reveal', c0: [0.5, 1.4, 4.2], c1: [0.2, 4.0, 5.4], l0: [0, 1.3, -1], l1: [0, 1.2, -2.5], fov: 54 },
  hoard: { set: 'home', antic: 0.05, c0: [0.9, 1.5, 3.4], c1: [0.2, 1.42, 2.5], l0: [-0.2, 1.2, -1.2], l1: [-0.4, 1.25, -1.6], fov: 52 },
  mid1: { set: 'globe', ease: 'drift', c0: [0.8, 1.2, 9.6], c1: [0.4, 0.6, 8.4], l0: [0, 0.2, 0], l1: [0, -0.9, 0], fov: 44 },
  mid2: { set: 'globe', antic: 0.08, c0: [3.2, 0.4, 7.2], c1: [-1.0, -0.2, 8.2], l0: [0, -0.3, 0], l1: [0, 0.1, 0], fov: 46 },
  mid3: { set: 'globe', ease: 'reveal', c0: [0.4, 1.0, 6.8], c1: [0.6, 1.6, 10.8], l0: [0, 0.8, 0], l1: [0, 0.6, 0], fov: 46 },
  lightsOn: { set: 'square', ease: 'reveal', c0: [0.4, 1.1, -10.2], c1: [0.8, 0.8, -11.6], l0: [0.2, 2.6, -4.8], l1: [0.2, 6.5, -1.0], fov: 58, look: { near: 1.4 } },
  spy: { set: 'globe', ease: 'reveal', c0: [-0.3, 2.3, 6.2], c1: [-1.3, 2.7, 9.4], l0: [0, 1.4, 2.0], l1: [0, 1.2, 1.5], fov: 46 },
  spyFix: { set: 'globe', antic: 0.06, c0: [SX - 2.4, 1.75, 0.3], c1: [SX - 2.1, 1.65, 0.0], l0: [SX + 0.25, 1.45, -1.5], l1: [SX + 0.25, 1.45, -1.5], fov: 60 },
  video: { set: 'store', antic: 0.05, c0: [3.0, 1.65, 2.5], c1: [2.6, 1.55, 2.0], l0: [1.3, 1.25, 0.1], l1: [1.25, 1.2, 0.1], fov: 52 },
  receipt: { set: 'store', ease: 'drift', c0: [-0.75, 1.62, -0.55], c1: [-0.55, 1.58, -0.3], l0: [0.9, 1.45, 0.75], l1: [0.9, 1.45, 0.75], fov: 52 },
  hoax: { set: 'office', antic: 0.05, c0: [0.6, 1.55, 4.0], c1: [0.4, 1.5, 3.2], l0: [0, 1.45, 0.6], l1: [0, 1.45, 0.6], fov: 50 },
  fixed: { set: 'office', ease: 'drift', c0: [-1.1, 1.45, DZ + 2.4], c1: [-0.8, 1.35, DZ + 1.8], l0: [-0.1, 1.1, DZ - 0.6], l1: [-0.1, 1.15, DZ - 0.6], fov: 50 },
  twist: { set: 'room', antic: 0.06, c0: [-0.5, 1.6, 2.6], c1: [-0.1, 1.45, 1.6], l0: [0.0, 1.1, -0.5], l1: [0.35, 1.15, -0.6], fov: 52 },
  date2038: { set: 'room', antic: 0.06, look: { insert: 1 }, c0: [1.4, 1.18, 0.15], c1: [1.34, 1.1, -0.2], l0: [1.3, 0.94, -1.55], l1: [1.3, 0.94, -1.55], fov: 46 },
  count: { set: 'void', ease: 'drift', c0: [CX - 1.0, 2.2, 5.2], c1: [CX - 0.3, 2.5, 4.2], l0: [CX, 1.9, -2.6], l1: [CX, 2.0, -2.6], fov: 52 },
  tick: { set: 'void', antic: 0.06, c0: [CX - 1.0, 2.9, 4.6], c1: [CX + 0.3, 2.8, 4.0], l0: [CX, 2.75, -2.6], l1: [CX, 2.75, -2.6], fov: 52 },
  wrap: { set: 'void', antic: 0.1, c0: [CX + 0.4, 1.8, 4.8], c1: [CX + 0.1, 1.9, 6.0], l0: [CX, 2.1, -2.0], l1: [CX, 2.2, -2.0], fov: 54 },
  youQ: { set: 'room', ease: 'drift', c0: [-0.3, 1.5, 2.6], c1: [-0.1, 1.45, 2.15], l0: [0.05, 1.2, -0.4], l1: [0.05, 1.25, -0.4], fov: 54 },
  youQ2: { set: 'room', antic: 0.08, c0: [0.25, 1.45, 1.6], c1: [0.7, 1.35, 2.7], l0: [0.0, 1.35, -0.4], l1: [0.0, 1.4, -0.4], fov: 54 },
  endLoop: { set: 'square', ease: 'out', c0: [0.6, 1.5, 0.2], c1: [1.2, 1.2, 2.2], l0: [0, 12.4, -15], l1: [0, 10.4, -15], fov: 56 },
};
function shotAt(t) {
  const sh = window.SHOTS; let cur = sh[sh.length - 1];
  if (t < sh[0].start) return { name: sh[0].shot, p: 0, local: 0, s: sh[0] };
  for (const s of sh) if (t >= s.start && t < s.start + s.dur) { cur = s; break; }
  return { name: cur.shot, p: clamp((t - cur.start) / cur.dur), local: t - cur.start, s: cur };
}
const pop = popIn;
const keyFrom = (x, y, z, tx, ty, tz) => { key.position.set(x, y, z); key.target.position.set(tx, ty, tz); key.target.updateMatrixWorld(); };
const at = (b, x, y, z, ry = 0, s = 1) => { b.g.position.set(x, y, z); b.g.rotation.y = ry; b.g.scale.setScalar(s); b.g.visible = true; };
const S0 = n => (window.SHOTS.find(s => s.shot === n) || { start: 0 }).start, SD = n => (window.SHOTS.find(s => s.shot === n) || { dur: 1 }).dur;
const WT = (w, n = 0) => { const a = (window.WORDS || []).filter(x => x[2].toLowerCase().replace(/[^a-z0-9:]/g, '') === w); return a[Math.min(n, a.length - 1)]?.[0] ?? 0; };
let SHK = 0;
const MIDNIGHT = () => S0('lightsOn');
// HUD painter
function hudDraw(c, W, H, kind, v) {
  c.clearRect(0, 0, W, H);
  if (kind === 'count') { pill(c, 8, 8, W - 16, H - 16, 'rgba(8,8,14,0.97)', v.col, 10); TXT(c, v.top, W / 2, H * 0.22, H * 0.12, '#ffffff'); TXT(c, v.n, W / 2, H * 0.55, fitS(c, v.n, H * 0.3, W * 0.88), v.col); if (v.bot) TXT(c, v.bot, W / 2, H * 0.84, H * 0.1, '#c8c8d4'); }
  if (kind === 'stamp') { c.save(); c.translate(W / 2, H / 2); c.rotate(-0.06); pill(c, -W / 2 + 14, -H / 2 + 14, W - 28, H - 28, v.bg ?? 'rgba(20,4,8,0.88)', v.col, 14); TXT(c, v.n, 0, 6, fitS(c, v.n, H * 0.46, W * 0.82), v.col); c.restore(); }
  if (kind === 'card') { // a punch card: 80 columns, the YEAR field, two digits punched
    c.fillStyle = '#f2e2b0'; c.beginPath(); c.moveTo(40, 0); c.lineTo(W, 0); c.lineTo(W, H); c.lineTo(0, H); c.lineTo(0, 40); c.closePath(); c.fill(); c.strokeStyle = '#c8b480'; c.lineWidth = 6; c.stroke();
    MONO(c, 'NAME           DATE OF BIRTH   ACCOUNT', 30, 34, 22, '#8a6a3a');
    for (let col = 0; col < 26; col++) for (let row = 0; row < 8; row++) { MONO(c, String(row), 34 + col * 23.5, 74 + row * 31, 17, '#b89a60'); }
    const k = v.k ?? 1; // punches appear one by one
    const holes = [[11, 1], [12, 9], [14, 6], [15, 9], [3, 4], [4, 7], [20, 2], [21, 5], [22, 0], [7, 3]]; holes.forEach(([cx, r], i) => { if (i / holes.length < k) { c.fillStyle = '#14141a'; c.fillRect(30 + cx * 23.5, 64 + r * 31, 13, 21); } });
    pill(c, 300, 300, 340, 92, 'rgba(255,255,255,0.0)', null); TXT(c, 'YEAR:', 360, 346, 52, '#14141a'); TXT(c, '19', 470, 346, 64, v.strike > 0 ? '#9a8a6a' : '#14141a'); TXT(c, '69', 560, 346, 64, v.strike > 0 ? '#3a8a1a' : '#14141a');
    if (v.strike > 0) { c.strokeStyle = '#e8302a'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(432, 370); c.lineTo(432 + 80 * clamp(v.strike * 2), 370 - 50 * clamp(v.strike * 2)); c.stroke(); }
    if (v.strike > 0.5) { TXT(c, 'SAVES 2 DIGITS', 700, 400, 34, '#3a8a1a'); }
  }
  if (kind === 'receipt') { c.fillStyle = '#fbfaf4'; c.fillRect(0, 0, W, H); for (let x = 0; x < W; x += 24) { c.fillStyle = '#d8d4c8'; c.beginPath(); c.moveTo(x, H); c.lineTo(x + 12, H - 14); c.lineTo(x + 24, H); c.fill(); }
    const L = [['VIDEO RENTAL', 40, '#14141a'], ['------------------------', 30, '#5a5a64'], ['RETURNED  01/01/00', 34, '#14141a'], ['TAPE #4471', 34, '#14141a'], ['DAYS LATE:', 34, '#14141a'], ['36,500', 52, '#c8302a'], ['(100 YEARS)', 32, '#c8302a'], ['------------------------', 30, '#5a5a64'], ['LATE FEE', 38, '#14141a'], ['$91,250.00', 66, '#c8302a']];
    const n = Math.floor((v.k ?? 1) * L.length + 0.001); L.slice(0, n).forEach(([s, sz, col], i) => { c.font = `500 ${sz}px "JetBrains Mono", monospace`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, W / 2, 60 + i * 62 + (i >= 9 ? 14 : 0)); }); }
  if (kind === 'news') { c.fillStyle = 'rgba(8,8,14,0.92)'; rr(c, 8, 8, W - 16, H - 16, 30); c.fill(); c.strokeStyle = v.col; c.lineWidth = 10; c.stroke(); TXT(c, v.a, W / 2, H * 0.33, fitS(c, v.a, H * 0.22, W * 0.86), '#ffffff'); TXT(c, v.b, W / 2, H * 0.68, fitS(c, v.b, H * 0.2, W * 0.86), v.col); }
}
// CRT painters
function codeDraw(c, W, H, t, seed, mode) { c.fillStyle = '#04120a'; c.fillRect(0, 0, W, H); const L = ['IF YY > 99 THEN', '  MOVE 19 TO CC', 'DATE = YYMMDD', 'COMPUTE AGE =', '  YY - BIRTH-YY', 'FIX: YYYY', 'CHECK 0001 OK', 'IF YY < 50 THEN', '  CC = 20', 'END-IF'];
  const off = Math.floor(t * 3 + seed * 7); for (let i = 0; i < 9; i++) { const s = L[(i + off) % L.length]; MONO(c, s, 16, 24 + i * (H - 30) / 9, H / 13, s.includes('YY') && mode ? '#ffd24a' : '#5aff7a'); }
  if (mode === 'ok') { c.fillStyle = 'rgba(4,18,10,0.85)'; c.fillRect(0, H * 0.3, W, H * 0.4); TXN(c, 'ALL DATES OK ✓', W / 2, H / 2, H * 0.12, '#5aff7a'); } }
function faceDraw(c, W, H, mood, txt) { const bg = mood === 'err' ? '#2a0408' : '#06121e', fg = mood === 'err' ? '#ff4a5a' : mood === 'ok' ? '#5aff7a' : '#7ad8ff'; c.fillStyle = bg; c.fillRect(0, 0, W, H);
  c.fillStyle = fg; const ey = H * 0.36; if (mood === 'err') { c.font = `700 ${H * 0.22}px Space Grotesk`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('X', W * 0.34, ey); c.fillText('X', W * 0.66, ey); } else if (mood === 'huh') { c.fillRect(W * 0.28, ey - 12, W * 0.12, 24); c.beginPath(); c.arc(W * 0.66, ey, H * 0.07, 0, 7); c.fill(); } else { c.beginPath(); c.arc(W * 0.34, ey, H * 0.07, 0, 7); c.arc(W * 0.66, ey, H * 0.07, 0, 7); c.fill(); }
  c.strokeStyle = fg; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); if (mood === 'err') { c.moveTo(W * 0.35, H * 0.62); c.quadraticCurveTo(W / 2, H * 0.5, W * 0.65, H * 0.62); } else if (mood === 'huh') { c.moveTo(W * 0.38, H * 0.6); c.lineTo(W * 0.62, H * 0.56); } else { c.moveTo(W * 0.35, H * 0.55); c.quadraticCurveTo(W / 2, H * 0.68, W * 0.65, H * 0.55); } c.stroke();
  if (txt) { MONO(c, txt, W / 2, H * 0.84, H * 0.1, fg, 'center'); } }
const PANCOL = ['#ff4a3a', '#ffb02e', '#5aff7a', '#f5f5f7'];
function panelDraw(t) { const k = Math.floor(t * 5); if (PANLT.k === k) return; PANLT.k = k; const c = PANLT.x; c.fillStyle = '#1a1a20'; c.fillRect(0, 0, 256, 256); for (let r = 0; r < 8; r++) for (let q = 0; q < 8; q++) { const on = rnd(r * 8 + q + k * 0.37 + Math.floor(rnd(r + q) * 3 + k / 3)) < 0.45; c.fillStyle = on ? PANCOL[(r + q) % 4] : '#3a3a44'; c.beginPath(); c.arc(20 + q * 31, 20 + r * 31, 9, 0, 7); c.fill(); } PANLT.t.needsUpdate = true; }
let FWP = null;

function render(t) {
  const { name, p, local, s: SH } = shotAt(t); const sh = S[name];
  for (const k in SETS) SETS[k].visible = k === sh.set;
  sky.visible = false; stars.visible = false; scene.fog = null; redL.intensity = 0; warmL.intensity = 0; SHK = 0.0015; HUD.visible = STAMP.visible = PCARD.visible = RCARD.visible = false; window.FLASHV = 0; window.INS = null;
  amb.color.set(0xe4e2ff); amb.intensity = 1.0; key.color.set(0xfff4e4); key.intensity = 2.0; keyFrom(3, 8, 8, 0, 1.5, 0); rim.intensity = 1.2; rim.color.set(0x9fc8ff); rim.position.set(-5, 6, -6);
  const k = sh.ease === 'sine' ? E('sine.inOut', p) : sh.ease === 'reveal' ? E('back.out(1.2)', p) : sh.ease === 'drift' ? camK(p, 0.03) : sh.ease === 'out' ? 0.8 * E('expo.out', p) + 0.2 * p : sh.ease === 'expo' ? E('expo.inOut', p) : camK(p, sh.antic ?? 0.035);
  let C = lerp3(sh.c0, sh.c1, k), L = lerp3(sh.l0, sh.l1, k); camera.fov = lerp(sh.fov, sh.fov1 ?? sh.fov, k);
  const POST = [];
  const hud = (kind, v, d, x, y, w, sc = 1) => POST.push(() => { HUD.redraw(kind + JSON.stringify(v), (c, W, H) => hudDraw(c, W, H, kind, v)); camCard(HUD, d, x, y, w); HUD.scale.multiplyScalar(sc + 0.001); });
  const stamp = (n, col, d, x, y, w, k2, bg) => POST.push(() => { if (k2 <= 0) return; STAMP.material.depthTest = false; STAMP.renderOrder = 40; STAMP.redraw('s' + n + col, (c, W, H) => hudDraw(c, W, H, 'stamp', { n, col, bg })); camCard(STAMP, d, x, y, w); STAMP.scale.multiplyScalar(lerp(1.8, 1, E('expo.out', k2)) + 0.001); STAMP.material.opacity = clamp(k2 * 3); });
  const card = (kind, v, d, x, y, w, sc = 1) => { window.INS = { kind, v, x, y, w: w * sc, W: kind === 'receipt' ? 450 : 900, H: kind === 'receipt' ? 1000 : 400, rot: kind === 'receipt' ? -0.04 : 0.02 }; };

  // ================= SQUARE =================
  if (sh.set === 'square') { scene.background = new THREE.Color(0x080a1c); setSky(0x04061a, 0x121640, 0x3a2a5a); sky.visible = true; stars.visible = true;
    amb.color.set(0xa8b0e8); amb.intensity = 0.7; key.color.set(0xc8d4ff); key.intensity = 0.9; keyFrom(-6, 12, 10, 0, 1, -4); rim.color.set(0xff7ac8); rim.intensity = 1.3; rim.position.set(6, 6, 8);
    const mid = MIDNIGHT(), toMid = name === 'lightsOn' ? 0 : name === 'endLoop' ? 10 - local : Math.max(0, 10 - t), sec = Math.ceil(toMid - 1e-6);
    const after = name === 'lightsOn'; CTL.intensity = 26; BALLL.intensity = 6;
    // the ball comes down the mast in the last 10 seconds
    BALL.position.set(0, lerp(21.2, 25.6, clamp(toMid / 10)), 0); BALL.rotation.y = t * 0.6; BALL.core.material.color.setRGB(1.6, 1.8, 2.0).multiplyScalar(after ? 1.4 : 1);
    // the countdown and the date
    const zeroAt = WT('zeros') || 3.6, lp_ = t - zeroAt;
    CDOWN.redraw('c' + (after ? 'happy' : sec) + (name === 'hookCrowd' && lp_ > 0 ? 'r' : ''), (c, W, H) => { c.fillStyle = '#05060c'; c.fillRect(0, 0, W, H); if (after) { TXN(c, 'HAPPY', W / 2, H * 0.3, 150, '#ffd24a'); TXN(c, '2000!', W / 2, H * 0.68, 220, '#C6FF3D'); } else { seg7(c, String(sec).padStart(2, '0'), W / 2 - 230, 60, 430, name === 'hookCrowd' && lp_ > 0 ? '#ff3b50' : '#ffd24a', 'rgba(255,210,74,0.07)'); } });
    const dPrev = '31.12.99', dCur = after ? '01.01.00' : '31.12.99';
    CDATE.show(after ? dCur : (name === 'hookClock' || name === 'endLoop') ? '31.12.99' : (lp_ > 0 ? '31.12.00' : '31.12.99'), dPrev, after ? i => (local - 0.1 - i * 0.05) / 0.25 : i => (lp_ - (i - 6) * 0.08) / 0.2, { cols: after ? undefined : lp_ > 0 && name === 'hookCrowd' ? [0, 0, 0, 0, 0, 0, REDC, REDC] : undefined });
    // skylines: in lightsOn every light flickers for a breath at midnight, then comes back
    const fl = after ? clamp(local / 0.3) * (1 - clamp((local - 0.35) / 0.25)) : 0, lit = (x, z) => 1 - 0.85 * fl * (rnd(Math.floor(x * 3 + z) + Math.floor(t * 14)) < 0.7 ? 1 : 0.2);
    SKY1.upd(lit, t); SKY2.upd(lit, t); SIDE.forEach((g, i) => { g.win.material.color.setScalar(1.25 * (1 - 0.8 * fl * (rnd(i + Math.floor(t * 12)) < 0.6))); });
    // the crowd
    const cheer = after ? clamp((local - 0.55) / 0.25) : 0;
    CROWD.forEach((b, i) => { const jump = cheer * Math.max(0, Math.sin(t * 7 + i * 1.7)) * 0.12, worry = name === 'hookCrowd' && lp_ > 0.1;
      at(b, b.x, jump, b.z, Math.PI + (rnd(i) - 0.5) * 0.3); const up = 0.55 + 0.25 * cheer;
      pose(b, { t: t + i, expr: cheer > 0.3 ? 'happy' : worry ? 'worry' : i % 3 ? 'focus' : 'happy', look: [0, up], nod: -0.32 - 0.1 * cheer, armL: cheer > 0 ? [lerp(0, -2.85, E('back.out(2)', cheer)), -0.35] : undefined, armR: cheer > 0 ? [lerp(0, -2.75, E('back.out(2)', clamp(cheer * 1.2 - 0.1))), 0.35] : (i % 4 === 1 ? [-1.3, 0.2] : undefined), elR: cheer > 0 ? 0.3 : 1.2, elL: cheer > 0 ? 0.25 : undefined, sway: 0.03 * Math.sin(t * 2 + i) }); });
    { const jump = cheer * Math.abs(Math.sin(t * 6.5)) * 0.18, worry = name === 'hookCrowd' && lp_ > 0.1; at(KID, 0.25, jump, -6.5, Math.PI - 0.1);
      const lookK = name === 'hookCrowd' ? clamp((local - 0.15) / 0.3) : 1;
      pose(KID, { t, expr: cheer > 0.3 ? 'happy' : worry ? 'shock' : 'focus', look: [0.05, 0.55], nod: -0.35 * lookK, turn: name === 'hookCrowd' ? lerp(0.5, 0, E('back.out(1.6)', lookK)) : 0, armL: cheer > 0 ? [lerp(-0.2, -2.9, E('back.out(2.2)', cheer)), -0.3] : worry ? [-0.9, -0.2] : [-0.2, -0.15], elL: cheer > 0 ? 0.2 : worry ? 1.9 : 0.4, armR: cheer > 0 ? [lerp(-0.2, -2.9, E('back.out(2.2)', clamp(cheer * 1.15))), 0.3] : worry ? [-0.9, 0.2] : [-0.2, 0.15], elR: cheer > 0 ? 0.2 : worry ? 1.9 : 0.4 }); }
    // fireworks behind the crowd at midnight (and far ones over the tower in the loop)
    if (!FWP) FWP = [...fwPlan(mid + 0.45, mid + 9, 2.6, 21, [-14, 14, 14, 26, 18, 34]), ...fwPlan(mid + 0.5, mid + 9, 1.4, 22, [-10, 10, 22, 34, -40, -28])];
    const fb = FW.upd(t, after ? FWP : [], 2.2); window.FLASHV = after ? fb.flash * 0.5 : 0;
    CONF.visible = after; if (after) CONF.upd(t, mid + 0.6, 1);
    SQL.forEach((L_, i) => { L_.intensity = after ? 6 + 6 * Math.sin(t * 5 + i * 2) ** 2 : 1.5; });
    if (name === 'hookCrowd') { redL.position.set(0.2, 3, -9); redL.intensity = lp_ > 0 ? 30 * (0.6 + 0.4 * Math.sin(lp_ * 14)) : 0; }
    if (name === 'hookClock' || name === 'endLoop') SHK = 0.002 + 0.012 * hit(local, 0, 0.3);
    if (after) { SHK = 0.002 + 0.006 * fb.flash; }
  }

  // ================= LAB (1960s) + 1971 office =================
  if (sh.set === 'lab') { scene.background = new THREE.Color(0x1a2a30);
    amb.color.set(0xe8f0e8); amb.intensity = 0.95; key.color.set(0xfff0dc); key.intensity = 1.7; keyFrom(3, 7, 6, -1, 1, -2); rim.color.set(0x8ad8ff); rim.intensity = 0.9; LABL.intensity = 5; O71L.intensity = 6;
    REELS.forEach((r, i) => { const sp = (i % 2 ? 1 : -1) * (2 + (i % 3)) * (Math.sin(t * 0.7 + i) > -0.3 ? 1 : 0.2); r.rotation.z = t * sp; }); panelDraw(t);
    const sixty = ['sixties', 'tape', 'cards', 'cardClose'].includes(name); LABPRICE.visible = name !== 'sixties';
    if (sixty) { at(P60, -0.75, 0, -0.3, 0); const typing = name === 'cards' || name === 'sixties';
      pose(P60, { t, sit: true, expr: name === 'cards' && p > 0.55 ? 'smirk' : 'focus', look: name === 'cards' && p > 0.55 ? [0.3, 0.1] : [0, -0.55], nod: name === 'cards' && p > 0.55 ? 0.05 : 0.38, turn: name === 'cards' && p > 0.55 ? 0.25 : 0, armL: [-0.95 + 0.08 * Math.sin(t * 11), -0.12], elL: 1.25, armR: [-0.95 + 0.08 * Math.sin(t * 13 + 1), 0.12], elR: 1.25 + (typing ? 0.1 * Math.sin(t * 17) : 0) });
      COLS60.forEach((b, i) => { const w = ((t * 0.6 + i * 3) % 8) - 4; at(b, i ? lerp(3.5, -3.5, ((t * 0.12 + 0.4) % 1)) : 2.6, 0, i ? -2.6 : -2.3, i ? -Math.PI / 2 : 0.4); pose(b, i ? { t: t + i, walk: t * 7, expr: 'calm', armR: [-0.9, 0.12], elR: 1.5 } : { t, expr: 'focus', look: [0, -0.3], nod: 0.25, armR: [-0.8, 0.2], elR: 1.3, armL: [-0.6, -0.2], elL: 1.0 }); }); }
    if (name === 'tape') { SHK = 0.001; }
    if (name === 'cardClose') { const k2 = clamp((local - 0.1) / 0.9), strike = clamp((t - (WT('69') || S0('cardClose') + 1.2) + 0.5) / 0.4); card('card', { k: Math.round(k2 * 10) / 10, strike: Math.round(strike * 10) / 10 }, 1.1, 0, 0.12 + 0.02 * Math.sin(t), 0.92, lerp(0.9, 1, E('expo.out', clamp(local / 0.4)))); }
    if (name === 'warn' || name === 'ignored') { at(WARN, 0.05, 0, -0.55, 0.05); const ig = name === 'ignored', dr = ig ? E('power2.inOut', clamp((p - 0.25) / 0.6)) : 0;
      pose(WARN, { t, talk: ig ? 0 : 1, noSync: true, expr: ig ? (p > 0.4 ? 'sad' : 'worry') : 'worry', look: ig ? [lerp(0.4, -0.2, dr), -0.1 - 0.3 * dr] : [0.35, 0.05], turn: ig ? lerp(0.45, 0.0, dr) : 0.4 + 0.08 * Math.sin(t * 1.3), nod: ig ? 0.25 * dr : -0.05,
        armR: [lerp(-1.35 + 0.15 * antic(clamp((t - WT('warns') + 0.25) / 0.5), 0.2) - 0.35 * spring(Math.max(0, t - WT('warns')), 2.2, 0.4) * (ig ? 0 : 1), -0.35, dr), 0.25], elR: lerp(1.25, 0.6, dr), armL: ig ? [-0.1, -0.1] : [-0.7 - 0.2 * Math.sin(t * 2.6), -0.25], elL: ig ? 0.3 : 1.3, lean: ig ? 0.08 * dr : 0.04 + 0.12 * spring(Math.max(0, t - WT('warns')), 2.2, 0.4) });
      COL71.forEach((b, i) => { const leave = ig ? E('power2.in', clamp((p - 0.1 - i * 0.12) / 0.5)) : 0, ang = [-0.9, -1.4, -2.2][i], x0 = [1.3, 1.6, -1.2][i], z0 = [-0.3, 0.6, 0.3][i];
        const xx = lerp(x0, x0 + [3.5, 3.6, -3.4][i], leave), zz = lerp(z0, z0 + [1.0, 1.4, 0.5][i], leave); at(b, xx, 0, zz, leave > 0.02 ? [Math.PI / 2, Math.PI / 2 + 0.3, -Math.PI / 2][i] : ang);
        pose(b, { t: t + i * 2, walk: leave > 0.02 && leave < 0.99 ? t * 8 : undefined, expr: ig ? (i === 1 ? 'smirk' : 'calm') : i === 2 ? 'smirk' : 'calm', look: ig ? [0, 0] : [0.3, 0.05], armR: i < 2 ? [-1.1, 0.2] : (ig ? [-0.6, 0.3] : [-0.2, 0.15]), elR: i < 2 ? 1.6 : (ig ? 1.0 : 0.3) }); });
      if (ig) SHK = 0.001; }
  }

  // ================= VOID (inside the computer) =================
  if (sh.set === 'void') { scene.background = new THREE.Color(0x060816); const act3 = ['count', 'tick', 'wrap'].includes(name);
    amb.color.set(act3 ? 0xc8b0ff : 0xb8c8ff); amb.intensity = 0.75; key.color.set(0xffffff); key.intensity = 1.5; keyFrom(3, 8, 6, 0, 1.5, -1); rim.color.set(act3 ? 0xb07aff : 0x4a8aff); rim.intensity = 1.4; VL.intensity = 8; VREDL.intensity = 0; CNTL.intensity = act3 ? 10 : 0;
    VFLOOR.material.color.setRGB(act3 ? 1.0 : 0.6, act3 ? 0.55 : 0.8, 1.0); VBACK.material.color.set(act3 ? 0x140a26 : 0x0a0e24); VBITS.children.forEach((m, i) => { m.position.y = 1 + ((rnd(i + 3) * 12 + t * (0.3 + rnd(i) * 0.4)) % 12); });
    DTAGS.forEach(m => { m.visible = false; });
    if (name === 'smart') { const k2 = clamp((local - 0.25) / 0.35); VDATE.show('  69', '1969', i => i < 2 ? (local - 0.2 - i * 0.07) / 0.22 : 1, { cols: [0, 0, LIME, LIME] }); READER.scr.draw('happy', (c, W, H) => faceDraw(c, W, H, 'ok', '2 DIGITS SAVED')); READER.scr.upd(t);
      stamp('SMART.', LIME, 1.2, 0, 0.55, 0.42, (local - 0.45) / 0.2, 'rgba(6,16,4,0.88)'); }
    if (name === 'flip' || name === 'reader') { const z0 = WT('zero') || S0('flip') + 0.7, z1 = WT('1900') || S0('flip') + 2.2, a = t - z0, b2 = t - z1;
      VDATE.show(a < 0 ? '  99' : b2 < -0.1 ? '  00' : '1900', a < 0 ? '  99' : b2 < -0.1 ? '  99' : '  00', a < 0 ? 1 : b2 < -0.1 ? i => (a - (i - 2) * 0.06) / 0.2 : i => (b2 + 0.1 - i * 0.07) / 0.2, { cols: b2 > -0.1 ? [REDC, REDC, REDC, REDC] : [0, 0, '#ffd24a', '#ffd24a'] });
      const err = b2 > 0; READER.scr.draw(err ? 'err' : a > 0 ? 'huh' : 'n', (c, W, H) => faceDraw(c, W, H, err ? 'err' : a > 0 ? 'huh' : 'n', err ? 'YEAR = 1900' : a > 0 ? 'YEAR = ??' : 'YEAR = 1999')); READER.scr.flick = err ? 0.8 : 0; READER.scr.upd(t);
      VREDL.intensity = err ? 14 * (0.6 + 0.4 * Math.sin(t * 12)) : 0; SHK = 0.0015 + 0.012 * hit(t, z1, 0.3) + 0.006 * hit(t, z0, 0.25); if (err) stamp('1900?!', REDC, 1.2, 0.15, 0.7, 0.44, (b2) / 0.18); VDATE.scale.set(1, 1 - 0.12 * hit(t, z0, 0.3), 1); }
    if (name === 'banks' || name === 'grid') { PLANE.position.set(1.5 + Math.cos(t * 0.9) * 1.3, 2.6 + 0.1 * Math.sin(t * 2), 0.3 + Math.sin(t * 0.9) * 1.3); PLANE.rotation.y = -t * 0.9 + Math.PI; PLAMP.material.color.setRGB(Math.sin(t * 8) > 0 ? 4 : 0.3, 0.2, 0.1);
      const words = ['banks', 'power', 'planes']; DTAGS.forEach((m, i) => { const w = WT(words[i]) || S0('banks') + i * 0.9, a = t - w; pop(m, a / 0.25, 1); if (a > 0) { m.position.y = [2.9, 2.9, 3.3, 3.0][i] + 0.04 * Math.sin(t * 3 + i); m.lookAt(camera.position); } });
      ATM.redraw('atm' + (t > (WT('banks') || 0) + 0.3 ? 1 : 0), (c, W, H) => { c.fillStyle = '#081a10'; c.fillRect(0, 0, W, H); MONO(c, 'LOAN DUE: 1999', 30, 70, 40, '#5aff7a'); MONO(c, 'TODAY:    1900', 30, 140, 40, t > (WT('banks') || 0) + 0.3 ? '#ff4a5a' : '#5aff7a'); if (t > (WT('banks') || 0) + 0.3) { TXN(c, '-99 YEARS LATE?', W / 2, 240, 52, '#ff4a5a'); } });
      HWIN.material.color.setRGB(1.6, 1.4, 0.8).multiplyScalar(t > (WT('power') || 0) ? (Math.sin(t * 30) > 0 ? 1 : 0.15) : 1);
      VL.position.set(DX, 6, 4); VL.intensity = 14; VREDL.position.set(DX, 3, 2); VREDL.intensity = 4; }
    if (act3) { const z = WT('1901') || S0('wrap') + 1.6, w0 = S0('count'), lim = 2147483647;
      const runK = name === 'count' ? local / SD('count') : name === 'tick' ? 1 : 1, n = name === 'count' ? Math.floor(2147483000 + 600 * E('power2.in', runK)) : name === 'tick' ? Math.min(lim, 2147483640 + Math.floor(local * 3.2)) : (t < z - 0.3 ? lim : -2147483648);
      const over = name === 'wrap' && t >= z - 0.3;
      CNTB.redraw('n' + n, (c, W, H) => { c.fillStyle = '#0c0816'; c.fillRect(0, 0, W, H); c.strokeStyle = over ? REDC : VIO; c.lineWidth = 10; c.strokeRect(10, 10, W - 20, H - 20); TXN(c, 'SECONDS SINCE 1970', W / 2, 80, 58, '#ffffff');
        const s = fmt(n); TXN(c, (n < 0 ? '−' : '') + s.replace('-', ''), W / 2, 270, fitS(c, s, 150, W - 80), over ? '#ff4a5a' : '#d8c8ff'); const fr = over ? 0 : clamp((n - 2147482000) / 1647); c.fillStyle = '#2a2040'; c.fillRect(80, 430, W - 160, 50); c.fillStyle = fr > 0.97 ? '#ff4a5a' : VIO; c.fillRect(80, 430, (W - 160) * (over ? 0 : Math.max(0.8, fr)), 50); TXN(c, over ? 'COUNTER RAN OUT' : '32-BIT LIMIT', W / 2, 530, 48, over ? '#ff4a5a' : '#b8a8e0'); });
      CYEAR.visible = name !== 'tick'; CYEAR.show(over ? '1901' : '2038', '2038', over ? i => (t - z + 0.25 - i * 0.07) / 0.2 : 1, { cols: over ? [REDC, REDC, REDC, REDC] : [VIO, VIO, VIO, VIO] });
      CSH.upd(name === 'wrap' ? t - z : -1, 1); CNTL.color.set(over ? 0xff3040 : 0xa070ff); if (name === 'wrap') SHK = 0.0015 + 0.016 * hit(t, z - 0.3, 0.35); if (name === 'tick') SHK = 0.0015 + 0.002 * Math.sin(t * 40); }
  }

  // ================= OFFICE (1999) =================
  if (sh.set === 'office') { scene.background = new THREE.Color(0x14141c);
    amb.color.set(0xf0ecff); amb.intensity = 0.9; key.color.set(0xfff4e0); key.intensity = 1.6; keyFrom(2, 8, 4, 0, 1, -2); rim.color.set(0x9ab8ff); rim.intensity = 1.0; OFFL.intensity = 10; SUNL.intensity = 0;
    BANNER.visible = DAYSL.visible = DAYS.visible = name !== 'money' && name !== 'hoax'; const night = name === 'panic' || name === 'coders' || name === 'money', days = name === 'panic' ? 312 : name === 'coders' ? 311 : name === 'money' ? 0 : 0;
    DAYS.show(name === 'hoax' ? '000' : String(days).padStart(3, '0'), name === 'coders' ? '312' : String(days).padStart(3, '0'), name === 'coders' ? i => (local - 0.6 - i * 0.08) / 0.25 : 1, { cols: name === 'hoax' ? [LIME, LIME, LIME] : ['#ffd24a', '#ffd24a', '#ffd24a'] });
    OTERMS.forEach((T_, i) => { T_.scr.draw('c' + Math.floor(t * 3 + i * 7) % 10, (c, W, H) => codeDraw(c, W, H, t, i, 1)); T_.scr.upd(t + i); });
    const run = name === 'panic' ? E('power1.in', clamp(p / 0.95)) : 0, alarmed = name === 'panic' ? clamp((p - 0.3) / 0.2) : 0;
    CODERS.forEach((b, i) => { const g = b.cube; const side = g.position.x > 0 ? 1 : -1; b.g.visible = true; b.g.position.set(0, 0, -0.6); b.g.rotation.y = 0;
      const stand = name === 'panic' ? E('back.out(2)', clamp((p - 0.3 - (i % 3) * 0.06) / 0.25)) : 0;
      if (name === 'hoax' && i < 2) { b.g.visible = false; return; }
      if (stand > 0.02) pose(b, { t: t + i, expr: 'shock', look: [0, 0.1], turn: side * 0.3, armL: [lerp(-0.9, -1.6, stand), -0.4], elL: lerp(1.2, 0.6, stand), armR: [lerp(-0.9, -1.6, stand), 0.4], elR: lerp(1.2, 0.6, stand), bob: -0.25 * (1 - stand), sit: stand < 0.3 });
      else pose(b, { t: t + i, sit: true, expr: name === 'hoax' ? 'calm' : 'focus', look: [side * -0.4, -0.4], turn: side * -0.45 + (name === 'coders' ? -side * 0.35 * spring(Math.max(0, t - WT('line')), 2.2, 0.4) : 0), nod: 0.25, armL: [-0.95 + 0.07 * Math.sin(t * 12 + i), -0.12], elL: 1.3, armR: [-0.95 + 0.07 * Math.sin(t * 14 + i * 2), 0.12], elR: 1.3 + 0.08 * Math.sin(t * 19 + i) }); });
    BOSS99.g.visible = name === 'panic' || name === 'hoax'; DEV.g.visible = name === 'hoax' || name === 'fixed'; MONEY.visible = name === 'money';
    if (name === 'panic') { at(BOSS99, 0.15, 0.04 * Math.abs(Math.sin(t * 9)), lerp(2.4, -3.0, run), Math.PI); pose(BOSS99, { t, walk: t * 13, expr: 'shock', talk: 0.6, noSync: true, look: [0, 0.1], armR: [-2.4 + 0.25 * Math.sin(t * 16), 0.25], elR: 0.4, lean: 0.18 }); }
    
    if (name === 'money') { MONEY.upd(t, S0('money') - 1.0, 1); const n = 300e9 * E('expo.out', clamp(p / 0.7)); hud('count', { top: 'SPENT ON Y2K', n: '$' + fmt(n), col: GOLD, bot: 'WORLDWIDE · OVER' }, 1.2, 0, 0.42, 0.78, E('back.out(1.6)', clamp(local / 0.35))); }
    if (name === 'hoax') { const lp2 = local; BANNER.visible = false; DAYSL.visible = false; DAYS.visible = false; at(BOSS99, -0.35, 0, 0.4, 0.15); BOSS99.hands[1].add(NEWS); NEWS.position.set(0.12, 0.02, 0.16); NEWS.rotation.set(-0.1, 0.25, 0); NEWS.visible = true; PRINT.visible = false;
      pose(BOSS99, { t, expr: 'happy', talk: 0.8, noSync: true, look: [0.4, 0.1], turn: 0.35, armR: [-1.15, 0.1], elR: 1.25, armL: [-0.5 + 0.2 * Math.sin(t * 8), -0.3], elL: 1.4, lean: -0.06 + 0.05 * Math.sin(t * 9), squash: 0.02 * Math.sin(t * 18) });
      at(DEV, 0.75, 0, 0.1, -0.35); const arms = E('back.out(1.8)', clamp((t - (WT('but') || S0('fixed') - 0.6)) / 0.3)); pose(DEV, { t, expr: arms > 0.5 ? 'smirk' : 'calm', look: [-0.5, 0.0], turn: -0.35, armL: [-1.0, -0.6 * arms - 0.1], elL: 1.6 * arms + 0.3, armR: [-1.0, 0.6 * arms + 0.1], elR: 1.6 * arms + 0.3 });
      hud('news', { a: 'JANUARY 2000', b: '"ALL THAT FOR NOTHING?"', col: '#ffb02e' }, 1.2, 0, 0.55, 0.64, E('back.out(1.8)', clamp((lp2 - 0.25) / 0.3))); } else { NEWS.visible = false; PRINT.visible = true; }
    if (name === 'fixed') { SUNL.intensity = 9; amb.intensity = 0.7; key.color.set(0xffd0a0); keyFrom(0.5, 3, DZ - 3, 0, 1, DZ + 1);
      at(DEV, -0.1, 0, DZ - 0.6, 0); const st = E('back.out(1.6)', clamp((p - 0.3) / 0.35)); pose(DEV, { t, sit: true, expr: p > 0.45 ? 'happy' : 'calm', look: p > 0.45 ? [0.1, 0.25] : [0.5, -0.2], turn: p > 0.45 ? 0.05 : 0.5, nod: p > 0.45 ? -0.15 : 0.15, armL: [lerp(-0.9, -2.7, st), lerp(-0.15, -0.5, st)], elL: lerp(1.2, 1.5, st), armR: [lerp(-0.9, -2.7, st), lerp(0.15, 0.5, st)], elR: lerp(1.2, 1.5, st), lean: -0.12 * st });
      DEVT.scr.draw('ok', (c, W, H) => codeDraw(c, W, H, 0, 3, 'ok')); DEVT.scr.upd(t); DEVMUG.visible = false; stamp('FIXED IN TIME ✓', LIME, 1.2, 0, 0.55, 0.6, (local - 0.6) / 0.2, 'rgba(6,16,4,0.88)'); } else DEVMUG.visible = true;
  }

  // ================= GLOBE (+ the station at x = 40) =================
  if (sh.set === 'globe') { scene.background = new THREE.Color(0x03050e); stars.visible = true; amb.intensity = 0.9;
    const mids = ['mid1', 'mid2', 'mid3'].includes(name), spy = name === 'spy';
    // midnight longitude (keeps going west: -157 Kiribati → -185 NZ → -238 Asia → -358 Europe → -434 America)
    const lam = name === 'mid1' ? lerp(-150, -168, p) : name === 'mid2' ? lerp(-178, -246, p) : name === 'mid3' ? lerp(-340, -440, p) : -440, facing = spy ? -77 : lam;
    GL.rotation.set(0.32, -(facing + 90) * Math.PI / 180, 0); if (spy) GL.rotation.x = 0.55;
    MIDR.rotation.y = (lam + 180) * Math.PI / 180; MIDR.visible = mids; NIGHT.visible = false;
    const pl = PLACES.map(q => q[1] > 0 && q[0] !== 'KIRIBATI' ? q[1] - 360 : q[1]); pl[3] = 2.35 - 360; pl[4] = -74 - 360;
    PINS.forEach((g, i) => { const on = mids && lam <= pl[i] + 0.5, a = on ? (pl[i] - lam) / 14 : 0; g.visible = on; if (on) { pop(g.dot, a * 2, 1); g.ring.scale.setScalar(1 + 0.6 * Math.max(0, 1 - a)); g.ring.material.color.setRGB(0.8, 2, 0.3).multiplyScalar(0.4 + 0.6 * Math.max(0, 1 - a * 0.5));
        const wp = new THREE.Vector3(); g.getWorldPosition(wp); const front = wp.clone().normalize().dot(camera.position.clone().normalize()) > 0.25; g.lb.visible = front; if (front) { pop(g.lb, a * 1.6, 1); g.lb.quaternion.copy(camera.quaternion); g.lb.quaternion.premultiply(GL.quaternion.clone().invert()); } } else g.lb.visible = false; });
    SAT.visible = BEAM.visible = STNM.visible = spy;
    if (spy) { const sp = ll3(STN_LL[0] + 14, STN_LL[1] + 8, 3.9); SAT.scale.setScalar(0.6); SAT.position.copy(sp); SAT.lookAt(0, 0, 0); SAT.rotateX(Math.PI / 2); const blind = t > (WT('blind') || S0('spy') + 1.2) - 0.05;
      const A = SAT.position, B = STNM.position, d = A.distanceTo(B); BEAM.position.copy(A).add(B).multiplyScalar(0.5); BEAM.scale.set(1, d, 1); BEAM.lookAt(B); BEAM.rotateX(Math.PI / 2); BEAM.material.opacity = blind ? (Math.sin(t * 40) > 0.6 && t < (WT('blind') || 0) + 0.3 ? 0.4 : 0) : 0.45 + 0.1 * Math.sin(t * 12);
      SATEYE.material.color.setRGB(blind ? 3 : 0.4, blind ? 0.2 : 2.6, blind ? 0.2 : 0.6); STNM.material.color.setRGB(blind ? 3 : 0.4, blind ? 0.2 : 2.6, 0.3);
      { const sw = new THREE.Vector3(); GL.updateMatrixWorld(); SAT.getWorldPosition(sw); L = lerp3([0, 0.4, 0], [sw.x, sw.y, sw.z], 0.55 + 0.1 * k); }
      if (blind) stamp('NO DATA', REDC, 1.2, 0.0, 0.52, 0.48, (t - (WT('blind') || 0)) / 0.18); }
    if (name === 'spyFix') { STNL.intensity = 10; amb.intensity = 0.85; keyFrom(SX + 3, 6, 4, SX, 1, -1); const cr = t > (WT('crashed') || S0('spyFix') + 0.4) - 0.05;
      SCRS.forEach((s, i) => { s.draw((cr ? 'e' : 'o') + i + (cr ? Math.floor(t * 4) % 2 : 0), (c, W, H) => { c.fillStyle = cr ? '#200406' : '#04140a'; c.fillRect(0, 0, W, H); if (cr) { TXN(c, i === 1 ? 'ERROR' : 'NO DATA', W / 2, H * 0.42, 86, '#ff4a5a'); MONO(c, 'SAT LINK ' + (i + 1) + ' DOWN', W / 2, H * 0.7, 32, '#ff8a8a', 'center'); } else { MONO(c, 'Y2K PATCH', W / 2, H * 0.35, 46, '#5aff7a', 'center'); MONO(c, 'INSTALLED ✓', W / 2, H * 0.6, 46, '#5aff7a', 'center'); } }); s.flick = cr ? 0.7 : 0; s.upd(t + i); });
      STNR.intensity = cr ? 8 * (0.5 + 0.5 * Math.sin(t * 9)) : 0; STN.children.forEach(m => { if (m.blink != null) m.material.color.setScalar(cr ? (m.blink % 3 === 0 ? 2.6 * (Math.sin(t * 10 + m.blink) > 0) : 0.2) : 2.2 * (Math.sin(t * 3 + m.blink) > -0.5)); });
      at(OP, 0.2, 0, -0.85, -1.16); const hk = cr ? E('back.out(1.8)', clamp((t - (WT('crashed') || 0)) / 0.35)) : 0; pose(OP, { t, sit: true, expr: cr ? 'shock' : 'focus', look: cr ? [0, 0.1] : [0.5, 0.2], nod: -0.1, turn: lerp(0.9, 0.0, hk), armL: [lerp(-0.9, -2.6, hk), lerp(-0.1, -0.5, hk)], elL: lerp(1.2, 2.0, hk), armR: [lerp(-0.9, -2.6, hk), lerp(0.1, 0.5, hk)], elR: lerp(1.2, 2.0, hk), lean: -0.12 * hk }); }
    if (mids) { const hh = name === 'mid1' ? 'FIRST: A TINY ISLAND' : name === 'mid2' ? 'THEN THE WORLD' : 'ONE BY ONE'; }
  }

  // ================= HOME (garage stockpile) =================
  if (sh.set === 'home') { scene.background = new THREE.Color(0x1a1612); amb.color.set(0xfff0dc); amb.intensity = 0.85; key.color.set(0xffe8c8); key.intensity = 1.4; keyFrom(2, 6, 5, -0.5, 1, -1.5); HOMEL.intensity = 8; rim.color.set(0x7aa8ff); rim.intensity = 0.8;
    const wk = clamp(p / 0.55), put = E('back.out(1.6)', clamp((p - 0.58) / 0.25)); at(DAD, lerp(2.3, 0.1, E('power1.out', wk)), 0, lerp(-0.2, -1.35, E('power1.out', wk)), lerp(-1.9, -2.9, wk) + Math.PI * 0 + (put > 0 ? 0 : 0));
    DAD.g.rotation.y = lerp(-1.7, Math.PI + 0.25, E('power2.inOut', clamp((p - 0.45) / 0.2)));
    pose(DAD, { t, walk: wk < 1 ? t * 8 : undefined, expr: put > 0.5 ? 'smirk' : 'focus', look: [0.2, 0], armL: [lerp(-1.15, -1.5, put), -0.25], elL: 0.9, armR: [lerp(-1.15, -1.5, put), 0.25], elR: 0.9, lean: 0.05 });
    DAD.hands[1].add(CARRY); CARRY.position.set(-0.1, -0.07, 0.12); CARRY.visible = true;
    HTV.scr.draw('tv' + Math.floor(t * 2) % 2, (c, W, H) => { c.fillStyle = '#0a1a4a'; c.fillRect(0, 0, W, H); c.fillStyle = '#c8302a'; c.fillRect(0, H * 0.7, W, H * 0.3); TXN(c, 'Y2K', W / 2, H * 0.3, 140, '#ffd24a'); TXN(c, 'ARE YOU READY?', W / 2, H * 0.84, 64, '#ffffff'); if (Math.floor(t * 2) % 2) { c.fillStyle = '#ff3b50'; c.beginPath(); c.arc(60, 50, 16, 0, 7); c.fill(); } }); HTV.scr.upd(t);
    BULB.material.color.setRGB(2.6, 2.3, 1.6).multiplyScalar(0.9 + 0.1 * Math.sin(t * 30)); }

  // ================= STORE (video rental) =================
  if (sh.set === 'store') { scene.background = new THREE.Color(0x100c24); amb.color.set(0xe8e0ff); amb.intensity = 0.85; key.color.set(0xffffff); key.intensity = 1.6; keyFrom(4, 6, 5, 1, 1, 0); rim.color.set(0xff4ad8); rim.intensity = 1.4; rim.position.set(3, 4, -4); NEONL.intensity = 8 * (0.85 + 0.15 * Math.sin(t * 23) ** 8); STOREL.intensity = 8;
    const z_ = WT('ninetyone') || S0('video') + 1.2, giv = name === 'video' ? E('back.out(1.6)', clamp((p - 0.1) / 0.35)) : 1;
    at(CLERK, 1.65, 0, -0.65, 0.15); at(RENTER, 1.0, 0, 0.75, Math.PI + 0.25);
    const rec = name === 'receipt', shock = rec ? E('back.out(2.2)', clamp((local - 0.5) / 0.3)) : 0;
    pose(CLERK, { t, expr: rec ? 'worry' : name === 'video' && p > 0.6 ? 'shock' : 'happy', look: rec ? [0.3, -0.2] : [-0.3, -0.3], nod: 0.15, armR: [-0.9, 0.1], elR: 1.2, armL: name === 'video' && p > 0.55 ? [-1.4, -0.3] : [-0.4, -0.15], elL: 1.0, talk: rec ? 0 : 0.4, noSync: true });
    pose(RENTER, { t, expr: rec ? (shock > 0.4 ? 'shock' : 'calm') : 'calm', look: rec ? [0, 0.15] : [0, -0.2], nod: rec ? -0.1 * shock : 0.1, turn: rec ? lerp(0, -0.55, shock) : 0, armR: rec ? [lerp(-0.8, -1.3, shock), 0.1] : [lerp(-0.2, -1.05, giv), 0.15], elR: rec ? 1.4 : lerp(0.3, 0.6, giv), armL: rec ? [lerp(-0.2, -1.9, shock), -0.3] : [-0.1, -0.1], elL: rec ? lerp(0.3, 2.1, shock) : 0.3, lean: rec ? -0.1 * shock : 0.05 * giv, squash: rec ? 0.04 * hit(local, 0.6, 0.3) : 0 });
    if (name === 'video') { const pr = clamp((t - z_) / 1.2); REGS.material.color.setScalar(1.3); }
    if (rec) { const pk = clamp((local + 0.5) / 1.7); card('receipt', { k: Math.round(pk * 10) / 10 }, 1.15, -0.6, 0.25, 0.38, lerp(0.75, 1, E('back.out(1.6)', clamp(local / 0.3)))); SHK = 0.0015 + 0.008 * hit(local, 0.6, 0.3); }
  }

  // ================= ROOM (today) =================
  if (sh.set === 'room') { scene.background = new THREE.Color(0x0c0e2a); amb.color.set(0xd8d8ff); amb.intensity = 0.8; keyFrom(2, 7, 7, 0, 1.5, -1); key.intensity = 1.1; rim.color.set(0x9a6aff); rim.intensity = 1.4; RLAMP.intensity = 6; BHOAX.visible = BSAVED.visible = false;
    const tw = name === 'twist', d38 = name === 'date2038', flipT = S0('date2038') + 0.3;
    const cur = t < flipT ? '29.12.26' : '19.01.38', cur2 = t < flipT + 0.5 ? '21:43:00' : '03:14:07';
    RFLAP.show(cur, '29.12.26', t < flipT ? 1 : i => (t - flipT - i * 0.05) / 0.2, { cols: t < flipT ? undefined : Array(8).fill(REDC) }); RFLAP2.show(cur2, '21:43:00', t < flipT + 0.5 ? 1 : i => (t - flipT - 0.5 - i * 0.05) / 0.2, { cols: t < flipT + 0.5 ? undefined : Array(8).fill(REDC) });
    RCL.intensity = t > flipT ? 3 + 2 * Math.sin(t * 6) : 0;
    at(YOU, -0.15, 0.06, -0.35, 0.15);
    if (tw) { const lk = E('back.out(1.8)', clamp((p - 0.35) / 0.25)); pose(YOU, { t, sit: true, expr: lk > 0.5 ? 'worry' : 'calm', armR: [-1.2, 0.15], elR: 1.35, armL: [-0.5, -0.15], elL: 0.7, look: lk > 0.5 ? [0.6, -0.15] : [0.15, -0.5], turn: 0.55 * lk, nod: lerp(0.25, 0.05, lk) }); }
    else if (!d38) { const hh = spring(Math.max(0, t - WT('hoax', 1) + 0.05), 2.0, 0.45), hs = spring(Math.max(0, t - WT('save', 1) + 0.05), 2.0, 0.45), tn = 0.5 * hh - 0.95 * hs;
      const yk = spring(Math.max(0, t - WT('y2k', 1)), 2.0, 0.45); pose(YOU, { t, sit: true, expr: hs > 0.3 ? 'smirk' : hh > 0.3 ? 'worry' : 'focus', armR: [-1.2, 0.15], elR: 1.35, armL: [-0.5, -0.15], elL: 0.7, look: hh > 0.3 ? [-tn * 1.2, 0.3] : [0.15 * (1 - yk), 0.1], nod: 0, turn: -tn + 0.3 * (1 - yk), talk: 0 });
      pop(BHOAX, (t - WT('hoax', 1) + 0.05) / 0.2, 1); BHOAX.position.set(-0.45, 1.95, -0.35); BHOAX.scale.multiplyScalar(0.85); BHOAX.rotation.z = 0.08; pop(BSAVED, (t - WT('save', 1) + 0.05) / 0.2, 1); BSAVED.position.set(0.42, 1.95, -0.35); BSAVED.scale.multiplyScalar(0.85); BSAVED.rotation.z = -0.08; POST.push(() => { BHOAX.lookAt(camera.position); BSAVED.lookAt(camera.position); }); }
    else pose(YOU, { t, sit: true, expr: 'shock', look: [0.6, -0.15], turn: 0.55 });
    YPH.scr.material.color.setRGB(1.6, 1.5, 0.6);
    if (d38) SHK = 0.0015 + 0.01 * hit(t, flipT, 0.3);
  }

  C[0] += Math.sin(t * 1.7) * 0.006 + Math.sin(t * 37) * SHK; C[1] += Math.sin(t * 2.3 + 1) * 0.006 + Math.cos(t * 41) * SHK;
  camera.position.set(...C); camera.lookAt(L[0] + Math.sin(t * 37) * SHK * 0.5, L[1], L[2]); camera.updateProjectionMatrix();
  POST.forEach(f => f());
  SHOOT(t, S, L, { ...GRADE[sh.set] });
}
window.FILM = { render }; window.HUDDRAW = hudDraw;
window.FILM_READY = true;
