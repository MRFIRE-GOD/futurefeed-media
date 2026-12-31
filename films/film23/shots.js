
// ---------- shots ----------
const GRADE = { cell: { warm: -0.02, bloom: 0.9, sat: 1.0, contrast: 0.44, vignette: 0.5 }, night: { warm: 0.02, bloom: 1.15, sat: 1.12, contrast: 0.42, vignette: 0.45 }, street: { warm: 0.1, bloom: 0.9, sat: 1.12, contrast: 0.38, vignette: 0.32 },
  home: { warm: 0.05, bloom: 0.9, sat: 1.08, contrast: 0.4 }, corp: { warm: 0.0, bloom: 0.8, sat: 1.05, contrast: 0.36, vignette: 0.3 }, net: { bloom: 1.2, sat: 1.15, contrast: 0.44, vignette: 0.5 }, map: { bloom: 1.2, sat: 1.1, contrast: 0.44, vignette: 0.5 },
  xmas: { warm: 0.08, bloom: 1.0, sat: 1.1, contrast: 0.4 }, raleigh: { warm: -0.02, bloom: 1.1, sat: 1.08, contrast: 0.42, vignette: 0.45 }, court: { warm: 0.08, bloom: 0.85, sat: 1.04, contrast: 0.4 }, stage: { bloom: 1.15, sat: 1.12, contrast: 0.44, vignette: 0.42 } };
const RF = RFL;
const S = {
  // ---- hook: the cell door slams, then the 'whistle into a phone' claim at the night payphone
  hookCell: { set: 'cell', ease: 'out', c0: [0.92, 1.45, 3.1], c1: [0.55, 1.32, 2.35], l0: [-0.75, 1.55, -0.25], l1: [-0.8, 1.2, -0.25], fov: 46 },
  hookPhone: { dist: 2.0, set: 'night', antic: 0.06, c0: [1.25, 1.62, 0.95], c1: [0.95, 1.6, 0.45], l0: [0.0, 1.55, -1.0], l1: [0.0, 1.58, -1.0], fov: 46 },
  nameCard: { set: 'cell', antic: 0.06, c0: [1.3, 1.4, 1.4], c1: [1.0, 1.35, 0.95], l0: [-0.8, 1.1, -0.25], l1: [-0.8, 1.15, -0.25], fov: 46 },
  // ---- Los Angeles, the 1970s
  busArrive: { set: 'street', ease: 'drift', c0: [6.6, 0.95, -0.3], c1: [5.8, 1.05, -0.5], l0: [1.4, 1.0, 0.5], l1: [1.2, 1.05, 0.4], fov: 48, look: { warn: 40 } },
  askDriver: { dist: 1.3, set: 'street', antic: 0.05, c0: [-0.9, 1.25, -1.35], c1: [-0.7, 1.25, -1.15], l0: [-0.1, 1.25, 0.4], l1: [-0.15, 1.2, 0.4], fov: 50 },
  punchBuy: { dist: 1.12, set: 'street', antic: 0.07, c0: [-1.35, 1.05, 0.7], c1: [-1.65, 1.0, 0.15], l0: [-1.8, 1.0, -1.25], l1: [-1.8, 1.05, -1.25], fov: 46 },
  dumpster: { dist: 1.5, set: 'street', ease: 'drift', c0: [-4.9, 1.35, 1.05], c1: [-5.4, 1.2, 0.65], l0: [-6.6, 0.95, -0.8], l1: [-6.6, 1.0, -0.75], fov: 50 },
  punchClick: { set: 'street', antic: 0.06, look: { insert: 1, near: 0.2 }, c0: [2.95, 1.1, -1.25], c1: [2.85, 1.02, -1.0], l0: [2.6, 0.78, 0.25], l1: [2.6, 0.78, 0.25], fov: 44 },
  rideFree: { set: 'street', ease: 'drift', c0: [0.8, 1.25, -1.5], c1: [-3.6, 1.35, -1.7], l0: [-0.2, 1.1, 0.8], l1: [-2.6, 1.15, 0.8], fov: 50, look: { warn: 40 } },
  // ---- his room: the phone is his real superpower
  superpower: { dist: 1.5, set: 'home', antic: 0.05, c0: [1.0, 1.35, 1.35], c1: [0.55, 1.28, 0.55], l0: [0.1, 1.1, -1.2], l1: [0.15, 1.15, -1.2], fov: 48 },
  callOffice: { dist: 1.5, set: 'corp', antic: 0.06, c0: [-0.9, 1.3, 1.4], c1: [-0.55, 1.25, 0.7], l0: [0.0, 1.1, -1.0], l1: [0.05, 1.15, -1.0], fov: 48 },
  handOver: { set: 'corp', ease: 'drift', c0: [-1.5, 1.75, -1.35], c1: [-1.25, 1.65, -1.2], l0: [-0.25, 1.15, -0.7], l1: [-0.3, 1.18, -0.7], fov: 50 },
  pwInsert: { dist: 1.3, set: 'home', ease: 'drift', c0: [-0.6, 1.3, 0.9], c1: [-0.2, 1.25, 0.55], l0: [0.0, 1.1, -1.25], l1: [0.0, 1.1, -1.25], fov: 50, look: { aperture: 0.5 } },
  warrant: { set: 'home', antic: 0.06, c0: [0.55, 1.6, 2.7], c1: [0.85, 1.6, 2.25], l0: [1.75, 1.45, 0.45], l1: [1.78, 1.48, 0.45], fov: 46 },
  vanish: { set: 'home', ease: 'drift', c0: [-0.8, 1.7, 1.9], c1: [-0.2, 1.45, 1.1], l0: [0.4, 0.9, -0.9], l1: [0.5, 1.0, -0.9], fov: 52 },
  // ---- on the run
  onRun: { set: 'night', ease: 'drift', c0: [3.0, 1.2, 3.4], c1: [-0.8, 1.2, 3.2], l0: [2.4, 1.0, 0.3], l1: [-1.0, 1.05, 0.3], fov: 50 },
  fakeIds: { dist: 1.6, set: 'night', antic: 0.05, c0: [-0.45, 1.6, 1.9], c1: [-0.7, 1.55, 1.5], l0: [-1.0, 1.35, 0.2], l1: [-1.0, 1.4, 0.2], fov: 48, look: { aperture: 0.4 } },
  clones: { set: 'night', antic: 0.07, c0: [2.4, 0.9, 0.3], c1: [2.1, 0.95, 0.0], l0: [0.7, 1.3, -0.75], l1: [0.72, 1.35, -0.75], fov: 46 },
  // ---- inside the networks
  netDive: { set: 'net', ease: 'out', c0: [-2.2, 8.6, -4.0], c1: [0.75, 1.5, -0.5], l0: [-1.2, 3.0, -3.0], l1: [0.0, 1.2, 0.95], fov: 54, look: { warn: 40 } },
  corpCode: { dist: 1.6, set: 'net', ease: 'drift', c0: [-1.0, 1.0, -0.8], c1: [0.9, 1.05, -0.7], l0: [0.0, 1.3, 0.9], l1: [0.0, 1.35, 0.9], fov: 52, look: { warn: 40 } },
  // ---- Christmas Day 1994
  xmasHouse: { dist: 1.3, set: 'xmas', ease: 'drift', c0: [0.6, 2.0, 2.9], c1: [0.3, 1.8, 2.2], l0: [-0.2, 1.15, -1.0], l1: [0.0, 1.1, -0.9], fov: 52 },
  wrongPC: { dist: 1.35, set: 'xmas', antic: 0.06, look: { insert: 1 }, c0: [1.1, 1.0, -0.69], c1: [0.99, 0.99, -0.68], l0: [0.4, 0.99, -0.6], l1: [0.4, 0.99, -0.6], fov: 50 },
  expertTurn: { dist: 1.25, set: 'xmas', antic: 0.06, c0: [1.5, 1.5, 1.6], c1: [1.1, 1.5, 1.0], l0: [-0.4, 1.45, -0.3], l1: [-0.4, 1.45, -0.3], fov: 46 },
  hunt: { set: 'xmas', ease: 'reveal', c0: [1.2, 1.15, 0.2], c1: [1.8, 1.0, 1.0], l0: [0.85, 1.32, -1.05], l1: [0.85, 1.35, -1.05], fov: 48 },
  // ---- the trace
  traceMap: { set: 'map', ease: 'drift', c0: [-1.8, 3.0, 2.4], c1: [2.0, 2.5, 2.3], l0: [-1.6, 0, 0.0], l1: [2.2, 0, -0.1], fov: 54, look: { aperture: 0.3 } },
  raleigh: { set: 'raleigh', antic: 0.05, c0: [-3.2, 1.8, 9.2], c1: [-0.4, 3.0, 4.2], l0: [0.0, 3.0, -3.0], l1: [0.0, 3.4, -3.0], fov: 52, look: { warn: 40 } },
  scannerVan: { look: { near: 1.0 }, set: 'raleigh', antic: 0.05, c0: [0.2, 1.65, 6.4], c1: [0.6, 1.6, 5.8], l0: [2.0, 1.5, 4.35], l1: [2.05, 1.5, 4.35], fov: 46 },
  closeIn: { set: 'raleigh', ease: 'drift', c0: [-3.2, RF + 1.6, -1.95], c1: [-2.3, RF + 1.55, -2.0], l0: [1.2, RF + 1.3, -2.5], l1: [0.4, RF + 1.25, -2.6], fov: 48 },
  nightKnock: { dist: 1.4, set: 'raleigh', antic: 0.05, c0: [2.7, RF + 1.55, -1.95], c1: [2.1, RF + 1.5, -1.95], l0: [0.0, RF + 1.2, -2.8], l1: [0.0, RF + 1.25, -2.8], fov: 50 },
  doorOpen: { set: 'raleigh', antic: 0.08, c0: [0.5, RF + 1.6, -1.25], c1: [0.3, RF + 1.55, -2.05], l0: [0.0, RF + 1.5, -3.7], l1: [0.0, RF + 1.52, -3.7], fov: 46, look: { near: 1.5 } },
  // ---- court
  court: { look: { near: 1.4 }, set: 'court', antic: 0.05, c0: [1.0, 1.65, 2.1], c1: [0.5, 1.5, 1.7], l0: [-0.7, 1.2, -0.3], l1: [-0.8, 1.2, -0.3], fov: 50 },
  respect: { dist: 1.8, look: { near: 2.2 }, set: 'court', ease: 'drift', c0: [-0.35, 1.32, 1.05], c1: [-0.6, 1.3, 0.85], l0: [-0.9, 1.25, -0.35], l1: [-0.9, 1.25, -0.35], fov: 44 },
  // ---- locked up
  years: { set: 'cell', ease: 'drift', c0: [-0.2, 1.5, 2.8], c1: [0.3, 1.45, 2.6], l0: [0.15, 1.2, 0.1], l1: [0.15, 1.2, 0.1], fov: 50 },
  solitary: { set: 'cell', ease: 'reveal', c0: [0.2, 2.9, 0.6], c1: [0.4, 4.6, 1.5], l0: [-0.8, 0.6, -0.2], l1: [-0.6, 0.5, -0.3], fov: 50 },
  // ---- the twist
  twist: { set: 'stage', ease: 'drift', c0: [0.6, 2.1, 6.6], c1: [0.2, 1.95, 5.2], l0: [0.0, 1.9, -2.4], l1: [0.0, 1.95, -2.4], fov: 50, look: { warn: 40 } },
  stage: { dist: 1.05, look: { near: 1.8 }, set: 'stage', antic: 0.06, c0: [-0.5, 1.45, 0.9], c1: [0.1, 1.55, 0.2], l0: [1.15, 1.7, -2.6], l1: [1.2, 1.75, -2.6], fov: 48 },
  title: { set: 'stage', antic: 0.06, c0: [0.2, 1.3, -0.9], c1: [0.55, 1.4, -1.15], l0: [1.2, 2.0, -2.75], l1: [1.22, 2.05, -2.75], fov: 48 },
  youQ: { look: { near: 1.8 }, set: 'stage', antic: 0.06, c0: [0.4, 3.1, -2.3], c1: [-0.1, 2.8, -1.7], l0: [0.0, 0.9, 2.3], l1: [0.0, 0.95, 2.1], fov: 52 },
  youQ2: { look: { near: 2.2 }, set: 'stage', ease: 'drift', c0: [-0.9, 2.4, -1.0], c1: [0.9, 2.4, -1.0], l0: [0.0, 1.4, 1.6], l1: [0.0, 1.4, 1.6], fov: 46 },
  endLoop: { set: 'cell', ease: 'out', c0: [0.4, 1.32, 2.35], c1: [0.75, 1.45, 3.1], l0: [-0.8, 1.2, -0.25], l1: [-0.75, 1.2, -0.25], fov: 46 },
};
function shotAt(t) {
  const sh = window.SHOTS; let cur = sh[sh.length - 1];
  if (t < sh[0].start) return { name: sh[0].shot, p: 0, local: 0, s: sh[0] };
  for (const s of sh) if (t >= s.start && t < s.start + s.dur) { cur = s; break; }
  return { name: cur.shot, p: clamp((t - cur.start) / cur.dur), local: t - cur.start, s: cur };
}
const pop = popIn;
const keyFrom = (x, y, z, tx, ty, tz) => { key.position.set(x, y, z); key.target.position.set(tx, ty, tz); key.target.updateMatrixWorld(); };
const at = (b, x, y, z, ry = 0, s = 1) => { b.g.position.set(x, y, z); b.g.rotation.set(0, ry, 0); b.g.scale.setScalar(s); b.g.visible = true; };
const S0 = n => (window.SHOTS.find(s => s.shot === n) || { start: 0 }).start, SD = n => (window.SHOTS.find(s => s.shot === n) || { dur: 1 }).dur, PT = (n, f) => S0(n) + SD(n) * f;
const WT = (w, n = 0) => { const a = (window.WORDS || []).filter(x => x[2].toLowerCase().replace(/[^a-z0-9:]/g, '') === w); return a[Math.min(n, a.length - 1)]?.[0] ?? 0; };
const own = (b, set) => { if (b.g.parent !== SETS[set]) SETS[set].add(b.g); };
const wpos = o => { const v = new THREE.Vector3(); o.updateWorldMatrix(true, false); o.getWorldPosition(v); return v; };
const hold = (prop, hand, x = 0, y = -0.08, z = 0.05) => { if (prop.parent !== hand) hand.add(prop); prop.position.set(x, y, z); prop.visible = true; };
let SHK = 0;
const atK = (...a) => { at(KID, ...a); KID.g.scale.setScalar(0.74); }, atT = (...a) => { at(TEEN, ...a); TEEN.g.scale.setScalar(0.95); };
const ALLB = [KEVIN, KCELL, KSUIT, KOLD, KID, TEEN, EXPERT, DRIVER, WORKER, JUDGE, ...AGENTS, ...CROWD];

// ---------- 2D card painters (engine/overlay.js draws them) ----------
function hudDraw(c, W, H, kind, v) {
  c.clearRect(0, 0, W, H);
  if (kind === 'stamp') { c.save(); c.translate(W / 2, H / 2); c.rotate(-0.05); pill(c, -W / 2 + 14, -H / 2 + 14, W - 28, H - 28, v.bg ?? 'rgba(20,4,8,0.92)', v.col, 14); TXN(c, v.n, 0, 6, fitS(c, v.n, H * 0.52, W * 0.84), v.col); c.restore(); }
  if (kind === 'name') { pill(c, 10, 10, W - 20, H - 20, 'rgba(8,8,14,0.94)', LIME, 10); TXN(c, v.top, W / 2, H * 0.22, H * 0.11, '#B8B8C4'); TXN(c, v.n, W / 2, H * 0.52, fitS(c, v.n, H * 0.27, W * 0.88), '#ffffff'); TXN(c, v.sub, W / 2, H * 0.8, fitS(c, v.sub, H * 0.12, W * 0.86), LIME); }
  if (kind === 'id') { const cols = ['#3a6aa8', '#8a4a9a', '#3a8a6a'][v.i % 3]; rr(c, 8, 8, W - 16, H - 16, 28); c.fillStyle = '#f2ecdc'; c.fill(); c.lineWidth = 8; c.strokeStyle = '#07070c'; c.stroke(); c.fillStyle = cols; c.fillRect(8, 8, W - 16, H * 0.2); TXN(c, 'IDENTIFICATION', W / 2, H * 0.11, H * 0.1, '#ffffff');
    c.fillStyle = '#c8ccd8'; c.fillRect(W * 0.06, H * 0.28, W * 0.3, H * 0.6); c.fillStyle = '#4a3222'; c.beginPath(); c.arc(W * 0.21, H * 0.48, W * 0.08, 0, 7); c.fill(); c.fillStyle = '#f0c8a8'; c.beginPath(); c.arc(W * 0.21, H * 0.52, W * 0.07, 0, 7); c.fill(); c.fillStyle = ['#1b1b22', '#6a3a1e', '#2a2a6a'][v.i % 3]; c.fillRect(W * 0.12, H * 0.68, W * 0.18, H * 0.2);
    ['NAME', 'BORN', 'ADDRESS'].forEach((l, i) => { TXN(c, l, W * 0.42, H * (0.36 + i * 0.2), H * 0.07, '#6a6a74', 'left'); c.fillStyle = '#15151a'; c.fillRect(W * 0.42, H * (0.4 + i * 0.2), W * (0.46 - i * 0.06), H * 0.07); });
    c.save(); c.translate(W * 0.68, H * 0.62); c.rotate(-0.25); c.strokeStyle = REDC; c.lineWidth = 10; rr(c, -W * 0.18, -H * 0.1, W * 0.36, H * 0.2, 12); c.stroke(); TXN(c, 'FAKE', 0, 4, H * 0.14, REDC); c.restore(); }
  if (kind === 'note') { c.save(); c.translate(W / 2, H / 2); c.rotate(-0.04); c.fillStyle = '#ffe85a'; c.fillRect(-W / 2 + 20, -H / 2 + 20, W - 40, H - 40); c.fillStyle = 'rgba(0,0,0,0.08)'; c.fillRect(-W / 2 + 20, -H / 2 + 20, W - 40, 40);
    TXN(c, 'PASSWORD', 0, -H * 0.2, H * 0.13, '#2a2a6a'); const n = v.n ?? 8; TXN(c, '•'.repeat(n), 0, H * 0.08, H * 0.2, '#2a2a6a'); c.restore(); }
  if (kind === 'bubble') { const col = v.col ?? '#ffffff'; rr(c, 14, 14, W - 28, H * 0.74, 50); c.fillStyle = col; c.fill(); c.lineWidth = 10; c.strokeStyle = '#07070c'; c.stroke(); c.beginPath(); const tx = v.tail === 'l' ? W * 0.25 : W * 0.72; c.moveTo(tx - 40, H * 0.74 + 8); c.lineTo(tx + (v.tail === 'l' ? -50 : 50), H - 14); c.lineTo(tx + 40, H * 0.74 + 8); c.closePath(); c.fillStyle = col; c.fill(); c.stroke(); c.fillRect(tx - 34, H * 0.74 - 8, 68, 18);
    v.lines.forEach((s, i) => TXN(c, s, W / 2, H * 0.38 / v.lines.length * (i + 0.5) * 2 + 14, fitS(c, s, H * (v.lines.length > 1 ? 0.2 : 0.3), W * 0.86), v.ink ?? '#15151a')); }
  if (kind === 'count') { pill(c, 10, 10, W - 20, H - 20, 'rgba(6,6,12,0.94)', v.col, 12); TXN(c, v.top, W / 2, H * 0.24, H * 0.13, '#d8d8e4'); TXN(c, v.n, W / 2, H * 0.62, fitS(c, v.n, H * 0.42, W * 0.86), v.col); }
}
// ---------- screens ----------
function termDraw(c, W, H, kind, k, t) {
  c.fillStyle = kind === 'alarm' ? '#1a0408' : '#04100a'; c.fillRect(0, 0, W, H); const G = kind === 'alarm' ? '#ff5060' : '#5aff7a';
  if (kind === 'teen') { ['> DIAL 555-0139', '> CONNECT 300', '', 'LOGIN: _'].forEach((s, i) => MONO(c, s, 30, 60 + i * 60, 40, G)); }
  if (kind === 'office') { MONO(c, 'PAYROLL  v2.1', 30, 60, 40, G); MONO(c, 'USER: SMITH_J', 30, 130, 40, G); MONO(c, 'PASSWORD: ********', 30, 200, 40, G); }
  if (kind === 'xmas') { MONO(c, 'Mon Dec 25 1994', 30, 60, 38, G); MONO(c, 'all quiet.', 30, 130, 38, G); MONO(c, '$ _', 30, 200, 38, G); }
  if (kind === 'alarm') { const L = ['Dec 25 14:09  INTRUDER', 'login from: ???', 'copying files...', '  mail/  ' + '█'.repeat(Math.floor(k * 6)), '  tools/ ' + '█'.repeat(Math.floor(clamp(k - 0.3) * 8)), '']; L.forEach((s, i) => MONO(c, s, 26, 56 + i * 64, 38, i === 0 ? '#ffffff' : G)); if (Math.floor(t * 4) % 2) { c.fillStyle = 'rgba(255,40,60,0.25)'; c.fillRect(0, 0, W, 90); } }
  if (kind === 'logs') { for (let i = 0; i < 7; i++) { const n = Math.floor(t * 9) + i; MONO(c, `${String(14 + (n % 9)).padStart(2, '0')}:${String((n * 7) % 60).padStart(2, '0')} netcom ${['tcp', 'ssh', 'dial', 'cell'][n % 4]} ${['?', 'TRACE', 'log', 'NC?'][n % 4]}`, 24, 40 + i * 62, 34, i === 6 ? '#ffffff' : G); } }
  if (kind === 'blue') { c.fillStyle = '#0a1a3a'; c.fillRect(0, 0, W, H); for (let i = 0; i < 6; i++) MONO(c, ['$ modem: CONNECT', '$ cell: ON', '$ tail -f mail', '', '', ''][i], 30, 60 + i * 60, 38, '#7ab8ff'); }
}
function stageDraw(c, W, H, kind, k, t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0a0a18'); g.addColorStop(1, '#141432'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (kind === 'live') { TXN(c, 'LIVE HACK', W / 2, H * 0.28, 150, '#ffffff'); c.fillStyle = '#22222e'; c.fillRect(W * 0.15, H * 0.55, W * 0.7, 50); c.fillStyle = LIME; c.fillRect(W * 0.15, H * 0.55, W * 0.7 * k, 50); MONO(c, 'guessing... ' + Math.floor(k * 100) + ' %', W * 0.15, H * 0.72, 44, '#B8B8C4'); }
  if (kind === 'granted') { c.fillStyle = '#062a12'; c.fillRect(0, 0, W, H); TXN(c, 'ACCESS', W / 2, H * 0.4, 120, GRN); TXN(c, 'GRANTED', W / 2, H * 0.6, 120, GRN); }
  if (kind === 'q') { TXN(c, 'SECOND CHANCE?', W / 2, H * 0.4, 150, '#ffffff'); TXN(c, 'YES  /  NO', W / 2, H * 0.68, 120, LIME); } }

function render(t) {
  const { name, p, local, s: SH } = shotAt(t); const sh = S[name];
  for (const k in SETS) SETS[k].visible = k === sh.set;
  sky.visible = false; stars.visible = false; scene.fog = null; redL.intensity = 0; warmL.intensity = 0; SHK = 0.0012; window.FLASHV = 0; window.REDV = 0; window.CARDS = [];
  amb.color.set(0xe4e2ff); amb.intensity = 1.0; key.color.set(0xfff4e4); key.intensity = 2.0; keyFrom(3, 8, 8, 0, 1.5, 0); rim.intensity = 1.2; rim.color.set(0x9fc8ff); rim.position.set(-5, 6, -6);
  ALLB.forEach(b => { if (b.g.parent && b.g.parent !== SETS[sh.set]) b.g.visible = false; });
  for (const ph of [NPHONE, HPHONE, OPHONE]) { if (ph.handset.parent !== ph) ph.add(ph.handset); ph.handset.position.copy(ph.home); if (ph.homeR) ph.handset.rotation.copy(ph.homeR); else ph.handset.rotation.set(0, 0, 0); }
  RYAGI.visible = false; RHEAD.visible = false; NBRICK.visible = false; NBAG.visible = false; PUNCH.visible = false; SLIPHAND.visible = false; XMUG.visible = false; SCARDS.forEach(c => { c.visible = false; });
  const k = sh.ease === 'reveal' ? E('back.out(1.2)', p) : sh.ease === 'drift' ? camK(p, 0.03) : sh.ease === 'out' ? 0.8 * E('expo.out', p) + 0.2 * p : sh.ease === 'expo' ? E('expo.inOut', p) : camK(p, sh.antic ?? 0.035);
  let C = lerp3(sh.c0, sh.c1, k), L = lerp3(sh.l0, sh.l1, k); if (sh.dist) C = C.map((v, i) => L[i] + (v - L[i]) * sh.dist); camera.fov = lerp(sh.fov, sh.fov1 ?? sh.fov, k);
  const POST = [];
  const card = (kind, v, x, y, w, kk, o = {}) => { if (kk > 0) window.CARDS.push({ kind, v, x, y, w, k: kk, W: o.W ?? 900, H: o.H ?? 300, rot: o.rot ?? 0, op: o.op ?? 1 }); };
  const stamp = (n, col, y, w, kk, bg, rot = -0.03) => card('stamp', { n, col, bg }, 0, y, w, kk, { W: 900, H: 230, rot });
  const after = w => t - (WT(w) || 1e9);

  // ================= CELL =================
  if (sh.set === 'cell') { scene.background = new THREE.Color(0x0a0e12); own(KCELL, 'cell');
    amb.color.set(0x9ab0c8); amb.intensity = 0.55; key.color.set(0xcfe0ff); key.intensity = 1.4; keyFrom(1.5, 6, -4, -0.5, 0.5, 0.5); rim.color.set(0xffb070); rim.intensity = 1.0; rim.position.set(3, 3, 3); CBL.intensity = 5; CWL.intensity = 3.5;
    const nT = name === 'years' ? Math.floor(4 + 56 * clamp(p / 0.9)) : name === 'solitary' ? 60 : name === 'hookCell' || name === 'endLoop' ? 38 : 12; CTALLY.redraw('t' + nT, (c, W, H) => tallyDraw(c, W, H, nT));
    let door = 0; if (name === 'hookCell') { door = -0.75 * (1 - E('power3.in', clamp(local / 0.22))) + 0.04 * Math.sin(clamp(local - 0.22, 0, 1) * 30) * Math.exp(-(local - 0.22) * 6) * (local > 0.22 ? 1 : 0); SHK = 0.0012 + 0.012 * hit(local, 0.22, 0.3); window.FLASHV = 0.12 * hit(local, 0.22, 0.12); }
    if (name === 'endLoop') door = -0.75 * E('power2.out', clamp(p / 0.9));
    CBARS.door.rotation.y = door; CBULB.material.color.setRGB(2.4, 2.2, 1.7).multiplyScalar(0.85 + 0.15 * Math.sin(t * 23) * Math.sin(t * 7));
    if (name === 'hookCell' || name === 'nameCard' || name === 'endLoop') { const up = name === 'nameCard' ? 1 : name === 'endLoop' ? 1 - clamp(p * 2) : E('back.out(1.5)', clamp((t - (WT('alone') || 1.0)) / 0.45));
      at(KCELL, -0.88, 0, -0.2, 0.95); pose(KCELL, { t, sit: true, expr: name === 'nameCard' ? 'smirk' : up > 0.5 ? 'sad' : 'calm', look: up > 0.5 ? [0.0, 0.05] : [0.1, -0.6], nod: lerp(0.45, -0.02, up), turn: name === 'nameCard' ? lerp(-0.35, 0.2, antic(clamp((t - (WT('kevin') || 6) + 0.2) / 0.4))) : 0.08, lean: lerp(0.3, 0.05, up),
        armL: [lerp(-0.7, -0.45, up), -0.3], elL: lerp(1.5, 1.2, up), armR: name === 'nameCard' ? [lerp(-0.45, -2.3, Math.sin(Math.PI * clamp((t - (WT('kevin') || 6)) / 0.9))), 0.15] : [lerp(-0.7, -0.45, up), 0.3], elR: name === 'nameCard' ? lerp(1.2, 2.3, Math.sin(Math.PI * clamp((t - (WT('kevin') || 6)) / 0.9))) : lerp(1.5, 1.2, up), squash: 0.03 * hit(local, 0.22, 0.25) * (name === 'hookCell' ? 1 : 0) });
      if (name === 'nameCard') card('name', { top: 'HIS NAME', n: 'KEVIN MITNICK', sub: 'HACKER · LOS ANGELES' }, 0, 0.66, 0.72, clamp((t - (WT('kevin') || S0('nameCard') + 0.3) + 0.15) / 0.3), { W: 900, H: 380 }); }
    if (name === 'years') { const wk = E('power1.inOut', p); const ph = (p * 2.2) % 2, dir = ph < 1 ? 1 : -1, x = ph < 1 ? lerp(-0.4, 0.5, ease(ph)) : lerp(0.5, -0.4, ease(ph - 1));
      at(KCELL, x, 0, 0.15, dir > 0 ? Math.PI / 2 - 0.4 : -Math.PI / 2 + 0.4); pose(KCELL, { t, walk: t * 6.5, expr: 'sad', look: [0, -0.3], nod: 0.25 });
      const y0 = 1995 + Math.min(5, Math.floor(clamp(p / 0.85) * 5.99)); card('count', { top: 'LOCKED UP', n: String(y0), col: '#ffb02e' }, 0, 0.62, 0.52, clamp(local / 0.25), { W: 700, H: 330 }); }
    if (name === 'solitary') { at(KCELL, -0.9, 0, -0.35, Math.PI / 2 + 0.2); pose(KCELL, { t, sit: true, expr: 'sad', look: [0, -0.5], nod: 0.5, lean: 0.35, armL: [-0.9, -0.2], elL: 1.9, armR: [-0.9, 0.2], elR: 1.9 }); stamp('NO TRIAL', REDC, 0.6, 0.6, clamp((t - (WT('trial') || S0('solitary') + 0.6)) / 0.2)); }
  }

  // ================= NIGHT =================
  if (sh.set === 'night') { scene.background = new THREE.Color(0x070a18); stars.visible = true; own(KEVIN, 'night');
    amb.color.set(0x8a9aff); amb.intensity = 0.5; key.color.set(0x8aa8ff); key.intensity = 0.7; keyFrom(-3, 7, 5, 0, 1, -1); rim.color.set(0xff4aa0); rim.intensity = 1.4; rim.position.set(4, 4, -2); NLL.intensity = 18; NSL.intensity = 6 * (0.85 + 0.15 * Math.sin(t * 17) * Math.sin(t * 5));
    NRAIN.upd(t * 3.2, 0.03); NRINGS.upd(-1, 1, 1, 1, 0); NBRICK.visible = false; NCLONES.forEach(g => { g.visible = false; }); NBAG.visible = false;
    if (NPHONE.handset.parent !== NPHONE) { NPHONE.add(NPHONE.handset); } NPHONE.handset.position.copy(NPHONE.home); NPHONE.handset.rotation.set(0, 0, 0);
    if (name === 'hookPhone') { at(KEVIN, -0.08, 0, -0.95, 0.75); const lift = E('back.out(1.4)', clamp(local / 0.35)), nuc = after('nuclear'), wh = after('whistling');
      pose(KEVIN, { t, expr: wh > -0.3 ? 'shock' : 'focus', look: [0.15, 0.05], turn: 0.25, nod: -0.05, armR: [lerp(-0.4, -2.05, lift), lerp(0.1, -0.15, lift)], elR: lerp(0.5, 2.35, lift), armL: [-0.15, -0.15], grip: [0, 1], squash: 0.02 * hit(nuc, 0, 0.3) });
      hold(NPHONE.handset, KEVIN.hands[1], 0, -0.06, 0.06); NPHONE.handset.rotation.set(0.2, 0, 0.3); NPHONE.cordTo(0.12);
      const mo = wpos(KEVIN.mouth); NRINGS.position.copy(mo).add(V3(0.08, 0, 0.12)); NRINGS.upd(t, 3.2, 0.42, 0.9, wh > -0.2 ? 1 : 0.0);
      if (nuc > 0) { window.REDV = 0.35 * hit(nuc, 0, 0.5) + 0.08; SHK = 0.0012 + 0.01 * hit(nuc, 0, 0.35); NSL.color.set(0xff2a2a); } else NSL.color.set(0xff4aa0);
      stamp('NUCLEAR WAR?', REDC, 0.6, 0.72, clamp(nuc / 0.2)); } else { NPHONE.cordTo(0.25); }
    if (name === 'onRun') { const u = p; at(KEVIN, lerp(3.2, -1.2, u), 0, 0.35, -Math.PI / 2 + 0.35); pose(KEVIN, { t, walk: t * 8.5, expr: 'worry', look: [0.6, 0.0], turn: 0.4, armR: [-0.1, 0.12], elR: 0.3, grip: [0, 1] }); hold(NBAG, KEVIN.hands[1], 0, -0.2, 0.0); NBAG.rotation.set(0, Math.PI / 2, 0); stamp('ON THE RUN', '#ffd24a', 0.62, 0.62, clamp((local - 0.2) / 0.2), 'rgba(16,12,4,0.92)'); }
    if (name === 'fakeIds') { at(KEVIN, -1.0, 0, 0.2, 0.15); pose(KEVIN, { t, expr: 'focus', look: [0.0, -0.45], nod: 0.25, armL: [-0.95, -0.15], elL: 1.2, armR: [-0.95, 0.15], elR: 1.2, grip: [0.5, 0.5] });
      [0, 1, 2].forEach(i => { const kk = clamp((local - 0.1 - i * 0.28) / 0.3); card('id', { i }, -0.38 + i * 0.38, 0.68 - i * 0.05, 0.36, kk, { W: 700, H: 440, rot: -0.18 + i * 0.18 }); }); }
    if (name === 'clones') { at(KEVIN, 0.72, 0, -0.75, 0.35); pose(KEVIN, { t, expr: 'smirk', look: [-0.1, -0.2], nod: 0.15, turn: -0.15, armR: [-1.05, 0.05], elR: 1.35, armL: [-0.15, -0.1], grip: [0, 1] }); hold(NBRICK, KEVIN.hands[1], 0, -0.07, 0.07); NBRICK.rotation.set(-0.5, 0, 0);
      const base = wpos(NBRICK); NCLONES.forEach((g, i) => { const kk = E('back.out(1.8)', clamp((local - 0.35 - i * 0.25) / 0.35)); g.visible = kk > 0; g.position.copy(base).add(V3((i ? 0.28 : -0.28) * kk, -0.22 * kk, 0.05)); g.rotation.set(-0.3, (i ? 0.4 : -0.4) * kk + t * 0.6 * (i ? 1 : -1) * 0, (i ? -0.2 : 0.2) * kk); g.scale.setScalar(Math.max(0.01, kk)); g.scr.material.color.setRGB(2.4, 0.6, 2.4).multiplyScalar(0.7 + 0.3 * Math.sin(t * 20 + i)); });
      stamp('CLONED', '#ff7ae8', 0.62, 0.5, clamp((t - (WT('cloned') || S0('clones') + 0.3)) / 0.2), 'rgba(16,4,16,0.92)'); }
  }

  // ================= STREET (LA, 1970s) =================
  if (sh.set === 'street') { setSky(0x6a8ad8, 0xf2b07a, 0xffd8a0); sky.visible = true; scene.background = null; scene.fog = new THREE.Fog(0xf0c8a0, 25, 70); own(KID, 'street'); own(DRIVER, 'street'); [CROWD[24], CROWD[25]].forEach(b => own(b, 'street'));
    amb.color.set(0xffe0c8); amb.intensity = 0.9; key.color.set(0xffd0a0); key.intensity = 2.3; keyFrom(-14, 7, 10, 0, 0, 0); rim.color.set(0xff9a5a); rim.intensity = 1.4; rim.position.set(-8, 4, -6);
    PALMS.forEach((g, i) => { g.top.rotation.z = 0.03 * Math.sin(t * 1.2 + i); }); PUNCH.visible = false; SLIPHAND.visible = false; DSLIPS.forEach(m => { m.visible = false; }); SPUFF.forEach(m => { m.visible = false; }); DRIVER.g.visible = false; KID.g.visible = true;
    SCARS[0].position.set(lerp(-20, 25, ((t * 0.09) % 1)), 0, 4.0); SCARS[1].position.set(lerp(25, -20, ((t * 0.07 + 0.4) % 1)), 0, 5.8); SCARS[1].rotation.y = Math.PI;
    [CROWD[24], CROWD[25]].forEach((b, i) => { const u = ((t * 0.05 + i * 0.5) % 1); at(b, lerp(-12, 12, i ? 1 - u : u), 0, -1.1 - i * 0.5, i ? -Math.PI / 2 : Math.PI / 2); pose(b, { t, walk: t * 8 + i }); });
    let busX = 3.5, busRoll = 0; BUS.open(1);
    if (name === 'busArrive') { const u = E('power2.out', clamp(p / 0.82)); busX = lerp(15, 3.5, u); BUS.open(clamp((p - 0.85) / 0.12)); const stop = PT('busArrive', 0.82); for (let i = 0; i < SPUFF.length; i++) { const a = t - stop - i * 0.04; if (a < 0 || a > 1.2) continue; const m = SPUFF[i]; m.visible = true; m.position.set(busX + 4.3 + 0.2 * i, 0.4 + a * 0.6, 1.2 + 0.25 * (i % 3)); m.scale.setScalar(0.5 + a * 1.4); }
      atK(1.25, 0, 0.35, Math.PI / 2 + 0.25); const see = E('back.out(2)', clamp((p - 0.3) / 0.3)); pose(KID, { t, expr: see > 0.5 ? 'happy' : 'calm', look: [lerp(0.3, -0.1, see), 0.1], turn: lerp(0.4, 0.1, see), bob: 0.03 * Math.max(0, Math.sin(t * 9)) * see, armL: [-0.1, -0.15], armR: [lerp(-0.1, -2.6, see), 0.3], elR: 0.3 });
      SHK = 0.0012 + 0.004 * hit(t, stop, 0.3); }
    if (name === 'askDriver') { DRIVER.g.visible = true; at(DRIVER, 0.35, 0, 0.55, -Math.PI / 2 - 0.45); const pt = E('back.out(1.6)', clamp((p - 0.45) / 0.25)); pose(DRIVER, { t, expr: pt > 0.3 ? 'happy' : 'calm', look: [-0.2, -0.3], nod: 0.15, armR: [lerp(-0.2, -1.55, pt), lerp(0.1, -0.5, pt)], elR: lerp(0.4, 0.1, pt), pointR: pt, armL: [-0.1, -0.15], talk: pt > 0.3 && pt < 0.99 ? 0.4 : 0, noSync: true });
      atK(-0.55, 0, 0.25, Math.PI / 2 + 0.5); const tl = clamp(p / 0.5); pose(KID, { t, expr: 'happy', look: [0.2, 0.45], nod: -0.25, talk: p < 0.45 ? 0.5 : 0, noSync: true, armL: [lerp(-0.4, -0.9, tl * (1 - pt)), -0.2], elL: 1.0, armR: [-0.4, 0.2], elR: 1.1, bob: 0.02 * Math.sin(t * 7), turn: pt > 0.5 ? -0.5 * pt : 0 }); }
    if (name === 'punchBuy') { const tr = E('back.out(1.5)', clamp((p - 0.25) / 0.35)); atK(-1.8, 0, -1.25, lerp(Math.PI, 0.15, tr)); hold(PUNCH, KID.hands[1], 0, -0.08, 0.06); PUNCH.rotation.set(-1.2, 0, 0); PUNCH.close(0.5 + 0.5 * Math.sin(t * 9) * clamp((p - 0.6) * 4));
      pose(KID, { t, expr: tr > 0.5 ? 'happy' : 'focus', look: [0, 0.15], nod: -0.1, armR: [lerp(-0.9, -2.3, E('back.out(2)', clamp((p - 0.45) / 0.25))), 0.25], elR: 0.6, armL: [-0.3, -0.25], bob: 0.03 * hit(p, 0.5, 0.15) }); }
    if (name === 'dumpster') { const out = E('back.out(1.4)', clamp((p - 0.4) / 0.25)); atK(-6.6, 0, -0.5, lerp(Math.PI, 0.3, out)); pose(KID, { t, expr: out > 0.5 ? 'happy' : 'focus', lean: lerp(0.75 + 0.05 * Math.sin(t * 9), 0.0, out), look: [0, out > 0.5 ? 0.1 : -0.5], armL: [lerp(-1.6, -2.4, out), -0.2], elL: lerp(0.4, 0.3, out), armR: [lerp(-1.5 + 0.2 * Math.sin(t * 11), -1.2, out), 0.25], elR: 0.5, grip: [out, out], bob: 0.04 * hit(p, 0.55, 0.15) });
      SLIPHAND.visible = out > 0.3; DSLIPS.forEach((m, i) => { const a = (p - 0.42) * SD('dumpster') - i * 0.05; if (a < 0) return; m.visible = true; m.position.set(-6.6 + Math.sin(i * 2.3) * (0.3 + a * 1.2), 1.4 + a * 1.6 - a * a * 2.2, -0.9 + Math.cos(i * 1.7) * 0.3 + a * 0.6); m.rotation.set(a * 5 + i, a * 3, a * 4 + i); }); DLID.rotation.x = -1.9; }
    if (name === 'punchClick') { atK(2.6, 0, 0.32, Math.PI); pose(KID, { t, expr: 'happy', look: [0, -0.55], nod: 0.3, armL: [-1.1, 0.1], elL: 1.0, armR: [-1.1, -0.05], elR: 1.05 }); SLIPHAND.visible = true; SLIPHAND.position.set(0.02, -0.09, 0.07); SLIPHAND.rotation.set(-1.2 + Math.PI, 0, -0.2 + Math.PI); hold(PUNCH, KID.hands[1], 0.0, -0.06, 0.07); PUNCH.rotation.set(-0.5, 0.9, 0);
      const cl = clamp((p - 0.35) / 0.12) * (1 - clamp((p - 0.62) / 0.12)); PUNCH.close(cl); SLIPHAND.material.map = (p > 0.47 ? SLIPT[1] : SLIPT[0]).t; SHK = 0.0012 + 0.004 * hit(p, 0.47, 0.1); if (p > 0.47) stamp('FREE RIDE', LIME, -0.25, 0.5, clamp((p - 0.5) / 0.08), 'rgba(8,16,4,0.92)'); }
    else SLIPHAND.material.map = SLIPT[0].t;
    if (name === 'rideFree') { const u = E('power2.in', clamp(p / 1.0)); busX = lerp(3.5, -4.5, u); busRoll = (busX - 3.5); const dx = busX - 3.5; atK(dx + 0.0, 0.28, 0.68, Math.PI - 0.2); pose(KID, { t, expr: 'happy', look: [0, 0.1], armL: [-2.6 + 0.3 * Math.sin(t * 12), -0.4], elL: 0.4, armR: [-1.2, 0.5], elR: 0.8, grip: [0, 1], sway: 0.05 * Math.sin(t * 6) }); SLIPHAND.visible = true; SHK = 0.0018; }
    BUS.position.x = busX; BUS.roll(busX - 3.5);
  }

  // ================= HOME (his room) =================
  if (sh.set === 'home') { scene.background = new THREE.Color(0x0e1220); const adult = name === 'warrant' || name === 'vanish'; own(adult ? KEVIN : TEEN, 'home'); (adult ? TEEN : KEVIN).g.visible = false;
    amb.color.set(0xc8c0ff); amb.intensity = 0.7; key.color.set(0xffd8b0); key.intensity = 1.2; keyFrom(2, 5, 4, 0, 1, -1); rim.color.set(0x7ab8ff); rim.intensity = 1.2; rim.position.set(-3, 4, -3); HLAMPL.intensity = 7; HSIREN.intensity = 0; HBRICK.visible = false;
    HTERM.scr.draw('teen' + Math.floor(t * 2), (c, W, H) => termDraw(c, W, H, 'teen', 0, t)); HTERM.scr.upd?.(t);
    if (HPHONE.handset.parent !== HPHONE) HPHONE.add(HPHONE.handset); HPHONE.handset.position.copy(HPHONE.home); HPHONE.handset.rotation.copy(HPHONE.homeR); HBLINDS.forEach((s, i) => { s.rotation.x = 0; s.position.z = 0.05; }); HCHAIR.rotation.y = 0;
    if (name === 'superpower' || name === 'pwInsert') { atT(0, 0, -1.25, 0); const lift = name === 'pwInsert' ? 1 : E('back.out(1.5)', clamp((p - 0.25) / 0.35));
      pose(TEEN, { t, sit: true, expr: lift > 0.5 ? 'smirk' : 'focus', look: name === 'pwInsert' ? [-0.4, -0.3] : [lerp(0.35, 0.0, lift), lerp(-0.3, 0.05, lift)], turn: name === 'pwInsert' ? -0.45 : lerp(0.3, 0, lift), armR: [lerp(-0.9, -1.75, lift), lerp(0.12, -0.05, lift)], elR: lerp(1.1, 2.15, lift), armL: name === 'pwInsert' ? [-1.0 + 0.07 * Math.sin(t * 13), -0.25] : [-0.95, -0.12], elL: 1.3, grip: [0, 1], talk: lift > 0.6 ? 0.4 : 0, noSync: true });
      if (lift > 0.05) { hold(HPHONE.handset, TEEN.hands[1], 0, -0.05, 0.06); HPHONE.handset.rotation.set(0.2, 0, 0.4); } HPHONE.cordTo(0.12);
      if (name === 'superpower') stamp('SOCIAL ENGINEERING', LIME, 0.62, 0.78, clamp((t - (WT('superpower') || S0('superpower') + 0.8)) / 0.2), 'rgba(8,16,4,0.92)');
      if (name === 'pwInsert') { const n = Math.floor(clamp(local / (SD('pwInsert') * 0.6)) * 8); card('note', { n }, 0.38, 0.5, 0.44, clamp(local / 0.25), { W: 700, H: 560, rot: 0.04 }); stamp('HANDED OVER', LIME, -0.28, 0.55, clamp((p - 0.62) / 0.12), 'rgba(8,16,4,0.92)', 0.05); } }
    else HPHONE.cordTo(0.2);
    if (name === 'warrant') { at(KEVIN, 1.78, 0, 0.45, 0.5); const peek = E('back.out(1.4)', clamp((p - 0.15) / 0.3)); HSIREN.intensity = 9 * (0.5 + 0.5 * Math.sin(t * 12)); HSIREN.color.set(Math.sin(t * 6) > 0 ? 0xff2a3a : 0x2a5aff);
      pose(KEVIN, { t, expr: peek > 0.5 ? 'worry' : 'focus', look: [0.4, 0.0], turn: 0.12, lean: 0.12 * peek, armR: [lerp(-0.3, -1.6, peek), 0.1], elR: lerp(0.4, 1.4, peek), armL: [-0.2, -0.15], sweat: peek > 0.6 });
      HBLINDS.forEach((s, i) => { if (i >= 4 && i <= 6) s.rotation.x = 0.6 * peek; }); stamp('WANTED', REDC, -0.25, 0.48, clamp((t - (WT('fbi') || S0('warrant') + 0.6)) / 0.2)); }
    if (name === 'vanish') { const ex = E('power2.in', clamp((local - 0.1) / 0.7)); KEVIN.g.visible = ex < 1; at(KEVIN, lerp(0.4, -2.0, ex), 0, 0.2, -Math.PI / 2 + 0.4); pose(KEVIN, { t, walk: ex > 0 ? t * 10 : undefined, expr: 'worry', look: [0.4, 0], kneel: local < 0.1 ? 0.3 * Math.sin(local / 0.1 * Math.PI) : 0, armR: [-0.2, 0.12], grip: [0, 1] }); hold(NBAG, KEVIN.hands[1], 0, -0.2, 0); NBAG.rotation.set(0, Math.PI / 2, 0); NBAG.visible = ex < 1; const lc = Math.max(0, local - 0.8); HCHAIR.rotation.y = lc * 4.5 * Math.exp(-lc * 0.6); HSIREN.intensity = 4 * (0.5 + 0.5 * Math.sin(t * 12)); HSIREN.color.set(Math.sin(t * 6) > 0 ? 0xff2a3a : 0x2a5aff); HCURT.rotation.y = 0.2 * Math.sin(t * 3); HBLINDS.forEach((s, i) => { s.rotation.x = 0.15 * Math.sin(t * 5 + i); });
      stamp('GONE', '#ffffff', 0.62, 0.42, clamp((t - (WT('vanishes') || S0('vanish') + 0.3)) / 0.2), 'rgba(10,10,16,0.92)'); }
  }

  // ================= CORP (office) =================
  if (sh.set === 'corp') { scene.background = new THREE.Color(0xd8e4f0); own(WORKER, 'corp');
    amb.color.set(0xfff4ec); amb.intensity = 1.0; key.color.set(0xfff0e0); key.intensity = 1.8; keyFrom(1, 6, 5, 0, 1, -1); rim.color.set(0x9ad0ff); rim.intensity = 1.2; rim.position.set(0, 4, -5);
    OMON.scr.draw('office', (c, W, H) => termDraw(c, W, H, 'office', 0, t)); if (OPHONE.handset.parent !== OPHONE) OPHONE.add(OPHONE.handset); OPHONE.handset.position.copy(OPHONE.home); OPHONE.handset.rotation.copy(OPHONE.homeR); OPHONE.position.y = 0.77;
    at(WORKER, 0, 0, -1.05, 0);
    if (name === 'callOffice') { const ring = clamp(p / 0.4), pick = E('back.out(1.5)', clamp((p - 0.4) / 0.3)); if (pick <= 0) { OPHONE.position.y = 0.77 + 0.012 * Math.abs(Math.sin(t * 60)) * (Math.sin(t * 9) > 0 ? 1 : 0); }
      pose(WORKER, { t, sit: true, expr: pick > 0.5 ? 'happy' : 'calm', look: pick > 0.4 ? [0.1, 0.0] : [-0.3, -0.2], turn: pick > 0.4 ? 0.05 : -0.3, armR: [lerp(-0.95, -1.75, pick), lerp(0.12, -0.05, pick)], elR: lerp(1.2, 2.15, pick), armL: [-0.95, -0.12], elL: 1.3, grip: [0, 1], talk: pick > 0.6 ? 0.4 : 0, noSync: true });
      if (pick > 0.05) { hold(OPHONE.handset, WORKER.hands[1], 0, -0.05, 0.06); OPHONE.handset.rotation.set(0.2, 0, 0.4); }
      card('bubble', { lines: ['HI! IT’S YOUR', 'COWORKER FROM IT.'], tail: 'l' }, -0.1, 0.6, 0.72, clamp((t - (WT('pretends') || PT('callOffice', 0.35))) / 0.25), { W: 900, H: 380 }); }
    if (name === 'handOver') { pose(WORKER, { t, sit: true, expr: 'happy', look: [-0.55, 0.2], turn: -0.5, nod: -0.05, armR: [-1.75, -0.05], elR: 2.15, armL: [-1.2, -0.35], elL: 0.9, pointR: 0, grip: [0, 1], talk: 0.5, noSync: true }); hold(OPHONE.handset, WORKER.hands[1], 0, -0.05, 0.06); OPHONE.handset.rotation.set(0.2, 0, 0.4);
      card('bubble', { lines: ['SURE! IT’S…'], tail: 'r', col: '#C6FF3D' }, 0.1, 0.62, 0.6, clamp((local - 0.2) / 0.25), { W: 800, H: 320 }); }
    OPHONE.cordTo(0.12);
  }

  // ================= NET =================
  if (sh.set === 'net') { scene.background = new THREE.Color(0x02040a); scene.fog = new THREE.Fog(0x02040a, 10, 34); own(KEVIN, 'net');
    amb.color.set(0x8aa8ff); amb.intensity = 0.45; key.color.set(0x9ac8ff); key.intensity = 0.8; keyFrom(0, 8, -6, 0, 0, 1); rim.color.set(0x3de8ff); rim.intensity = 1.0; rim.position.set(0, 4, -8); NLAPL.intensity = 3; NLAPL.color.set(0xffe8d0);
    pkUpd(t, 1); NRAIN2.upd(t, 1.6); NLAP.scr.redraw('n' + Math.floor(t * 6), (c, W, H) => { c.fillStyle = '#04100a'; c.fillRect(0, 0, W, H); for (let i = 0; i < 7; i++) MONO(c, ['copy motorola/src', 'copy nokia/src', 'copy sun/src', '█'.repeat((Math.floor(t * 6) + i * 3) % 14)][i % 4], 24, 44 + i * 52, 30, i % 4 === 3 ? '#3de8ff' : '#5aff7a'); });
    TOWERS.forEach((g, i) => { g.lb.material.opacity = 1; });
    at(KEVIN, 0, 0, 0.95, Math.PI); pose(KEVIN, { t, sit: true, expr: 'focus', look: [0, -0.4], nod: 0.25, armL: [-0.95 + 0.07 * Math.sin(t * 12), -0.12], elL: 1.3, armR: [-0.95 + 0.07 * Math.sin(t * 14 + 1), 0.12], elR: 1.3, lean: 0.12 });
    if (name === 'corpCode') { const nm = ['motorola', 'nokia', 'sun']; nm.forEach((w, i) => { const a = t - (WT(w) || 1e9); if (a > -0.1) stamp(['MOTOROLA', 'NOKIA', 'SUN'][i], TOWERS[i].col, 0.66 - i * 0.16, 0.42, clamp((a + 0.1) / 0.18), 'rgba(4,8,16,0.92)', -0.04 + i * 0.04); }); }
  }

  // ================= MAP =================
  if (sh.set === 'map') { scene.background = new THREE.Color(0x020408); amb.intensity = 0.6; key.intensity = 0.6;
    const u = E('power2.inOut', clamp((p - 0.08) / 0.75)); arcUpd(u); const hp_ = arcAt(Math.max(0.001, u)); MHEAD.position.copy(hp_); MHEAD.visible = u > 0 && u < 0.99; MRINGS.upd(t, 2.2, 0.6, 1.0, clamp((p - 0.8) / 0.1)); MLAB[1].visible = p > 0.82; MLAB[1].scale.setScalar(E('back.out(2)', clamp((p - 0.82) / 0.12)) + 0.001); PIN2.visible = p > 0.8;
    POST.push(() => { MLAB.forEach(l => l.lookAt(camera.position)); }); card('stamp', { n: 'CELL PHONE SIGNAL', col: LIME, bg: 'rgba(4,12,8,0.92)' }, 0, 0.62, 0.66, clamp((local - 0.3) / 0.2), { W: 900, H: 230 }); }

  // ================= XMAS =================
  if (sh.set === 'xmas') { scene.background = new THREE.Color(0x120a10); own(EXPERT, 'xmas');
    amb.color.set(0xffd8c8); amb.intensity = 0.65; key.color.set(0xffc8a0); key.intensity = 1.1; keyFrom(-2, 5, 4, 0, 1, -1); rim.color.set(0x7ab8ff); rim.intensity = 1.2; rim.position.set(3, 4, -3); XTL.intensity = 5;
    XLIGHTS.forEach((m, i) => { m.visible = Math.sin(t * 3 + i * 1.7) > -0.5; }); const alarm = name !== 'xmasHouse' || p > 0.55; XTERM.scr.draw((alarm ? 'a' : 'x') + Math.floor(t * 4) + (name === 'hunt' ? 'L' : ''), (c, W, H) => termDraw(c, W, H, name === 'hunt' ? 'logs' : alarm ? 'alarm' : 'xmas', name === 'wrongPC' ? p : 1, t));
    XSCRL.color.set(alarm ? 0xff4050 : 0x7ae8ff); XSCRL.intensity = alarm ? 5 + 2 * Math.sin(t * 12) : 3; XMUG.visible = false; EXPERT.g.visible = false;
    if (name === 'xmasHouse') { if (p > 0.55) window.REDV = 0.06 * (0.5 + 0.5 * Math.sin(t * 12)); EXPERT.g.visible = true; const w = E('power2.out', clamp(p / 0.55)), sn = E('back.out(1.6)', clamp((p - 0.55) / 0.2)); at(EXPERT, lerp(-2.0, -0.6, w), 0, -0.1, lerp(Math.PI / 2 + 0.6, 0.9, sn));
      pose(EXPERT, { t, walk: w < 0.99 ? t * 7 : undefined, expr: sn > 0.4 ? 'shock' : 'happy', look: [0.1, 0], turn: 0.3 * sn, armR: [-1.3, 0.15], elR: 1.6, squash: 0.03 * hit(p, 0.6, 0.12) }); XMUG.visible = true; hold(XMUG, EXPERT.hands[1], 0, -0.09, 0.06); XMUG.rotation.set(0, 0, 0); }
    if (name === 'expertTurn') { EXPERT.g.visible = true; const tn = E('back.out(1.6)', clamp((p - 0.2) / 0.3)), drop = clamp((p - 0.55) / 0.25); at(EXPERT, -0.45, 0, -0.35, lerp(-Math.PI / 2 - 0.3, 0.9, tn));
      pose(EXPERT, { t, expr: tn > 0.4 ? (p > 0.7 ? 'angry' : 'shock') : 'happy', look: [0.1, 0.0], turn: 0.15, armR: drop > 0 ? [lerp(-1.3, -0.5, drop), 0.2] : [-1.3, 0.15], elR: drop > 0 ? lerp(1.6, 0.5, drop) : 1.6, armL: [-0.15, -0.12], squash: 0.03 * hit(p, 0.45, 0.15) });
      XMUG.visible = true; if (drop <= 0) { hold(XMUG, EXPERT.hands[1], 0, -0.09, 0.06); XMUG.rotation.set(0, 0, 0); } else { if (XMUG.parent !== xmas) xmas.add(XMUG); const hp = wpos(EXPERT.g).add(V3(0.3, 0, 0.3)); const fall = Math.min(1, drop * 1.6); XMUG.position.set(hp.x, lerp(1.05, 0.06, fall * fall), hp.z); XMUG.rotation.set(fall * 2.2, 0, fall * 1.4); } SHK = 0.0012 + 0.004 * hit(p, 0.8, 0.1); }
    if (name === 'hunt') { EXPERT.g.visible = true; at(EXPERT, 0.85, 0, -1.05, 0); pose(EXPERT, { t, sit: true, expr: 'angry', look: [-0.3, -0.15], turn: -0.25, lean: 0.18, armL: [-1.0 + 0.09 * Math.sin(t * 17), -0.25], elL: 1.25, armR: [-1.0 + 0.09 * Math.sin(t * 19 + 1), -0.05], elR: 1.25 });
      stamp('THE HUNT', '#ffb02e', 0.62, 0.46, clamp((t - (WT('hunts') || S0('hunt') + 0.4)) / 0.2), 'rgba(16,10,2,0.92)'); }
  }

  // ================= RALEIGH =================
  if (sh.set === 'raleigh') { setSky(0x05081a, 0x0e1838, 0x2a3060); sky.visible = true; stars.visible = true; scene.background = null; scene.fog = new THREE.Fog(0x0a0e22, 18, 60); own(EXPERT, 'raleigh'); AGENTS.forEach(b => own(b, 'raleigh')); own(KEVIN, 'raleigh');
    amb.color.set(0x8a9aff); amb.intensity = 0.55; key.color.set(0x9ab0ff); key.intensity = 0.8; keyFrom(-6, 10, 8, 0, 2, -2); rim.color.set(0xffc070); rim.intensity = 1.2; rim.position.set(5, 5, -2); RLL.intensity = 14; R202L.intensity = 6;
    R202.mon.scr.draw('b', (c, W, H) => termDraw(c, W, H, 'blue', 0, t)); RTREES.forEach((g, i) => g.sway(t, 0.6)); RRINGS.upd(-1, 1, 1, 1, 0); RRINGS2.upd(-1, 1, 1, 1, 0); RYAGI.visible = false; RHEAD.visible = false; EXPERT.g.visible = false; KEVIN.g.visible = false; AGENTS.forEach(b => { b.g.visible = false; });
    RDOOR.rotation.y = 0; VAN.vl.intensity = 3 * (0.7 + 0.3 * Math.sin(t * 9)); VAN.ant.rotation.y = 0.4 * Math.sin(t * 0.8);
    const winRing = (k2, rate = 2.4) => { RRINGS.position.set(0, RF + 1.15, -2.9); RRINGS.upd(t, rate, 0.9, 1.0, k2); };
    if (name === 'raleigh') winRing(0.8, 1.6);
    if (name === 'scannerVan') { EXPERT.g.visible = true; RHEAD.visible = true; at(EXPERT, 2.1, 0, 4.4, -1.0); const aim = E('back.out(1.5)', clamp((p - 0.15) / 0.3)); pose(EXPERT, { t, expr: 'focus', look: [0.05, 0.1], nod: -0.08 + 0.1 * Math.sin(t * 3), armR: [lerp(-0.4, -2.55, aim), lerp(0.1, 0.55, aim)], elR: lerp(0.5, 2.1, aim), armL: [lerp(-0.4, -2.55, aim), lerp(-0.1, -0.55, aim)], elL: lerp(0.5, 2.1, aim), grip: [0.5, 0.5] });
      RYAGI.visible = false; RYAGI.rotation.set(0.1, 0.0, 0); RYAGI.needle.rotation.z = -0.8 + 1.0 * aim + 0.15 * Math.sin(t * 13); const tip = wpos(VAN.ant).add(V3(0, 0.6, 0)); RRINGS2.position.copy(tip); RRINGS2.upd(t, 3, 0.8, 0.9, aim); }
    if (name === 'closeIn') { EXPERT.g.visible = true; RHEAD.visible = true; const u = E('power2.out', clamp(p / 0.7)), tn = E('back.out(1.4)', clamp((p - 0.68) / 0.25)); at(EXPERT, lerp(4.2, 0.75, u), RF, -2.3, lerp(-Math.PI / 2 + 0.3, Math.PI + 0.35, tn));
      pose(EXPERT, { t, walk: u < 0.99 ? t * 8 : undefined, expr: 'focus', look: [0.1, 0], armR: [-1.45, 0.05], elR: 0.25, armL: [-0.2, -0.15], grip: [0, 1] }); RYAGI.visible = true; RYAGI.needle.rotation.z = -0.8 + 1.5 * u + 0.1 * Math.sin(t * 15); winRing(0.4 + 0.6 * u, 2 + 2 * u);
      card('count', { top: 'SIGNAL', n: '▮'.repeat(1 + Math.floor(u * 4.99)) + '▯'.repeat(4 - Math.floor(u * 4.99)), col: LIME }, 0, 0.62, 0.46, clamp(local / 0.25), { W: 700, H: 330 }); }
    if (name === 'nightKnock' || name === 'doorOpen') { const op = name === 'doorOpen' ? E('back.out(1.2)', clamp((local - 0.15) / 0.5)) : 0; RDOOR.rotation.y = 1.5 * op;
      const P3 = [[-0.05, -2.5, Math.PI], [0.95, -2.2, Math.PI + 0.5], [-1.0, -2.15, Math.PI - 0.5]]; AGENTS.forEach((b, i) => { b.g.visible = true; const [x, z, ry] = P3[i]; at(b, x, RF, z, ry); const kn = name === 'nightKnock' && i === 0 ? Math.max(0, Math.sin((local - 0.25) * 28)) * (local > 0.25 && local < 1.0 ? 1 : 0) : 0;
        pose(b, { t, expr: 'focus', look: [0, 0], armR: i === 0 ? [-1.5 + 0.35 * kn, 0.1] : [-1.35, 0.08], elR: i === 0 ? 1.3 : 0.2, armL: [-0.2, -0.15], grip: [0, 1], lean: i === 0 ? 0.05 * kn : 0 }); b.flash.visible = i !== 0 || name === 'doorOpen'; });
      if (name === 'doorOpen') { KEVIN.g.visible = true; at(KEVIN, 0.0, RF, -3.75, 0); const sc = E('back.out(2)', clamp((local - 0.35) / 0.3)); pose(KEVIN, { t, expr: sc > 0.3 ? 'shock' : 'calm', look: [0, 0.05], lean: -0.1 * sc, armL: [lerp(-0.1, -1.3, sc), -0.35], elL: lerp(0.2, 1.4, sc), armR: [lerp(-0.1, -1.3, sc), 0.35], elR: lerp(0.2, 1.4, sc), squash: 0.03 * hit(local, 0.4, 0.2) }); window.FLASHV = 0.1 * hit(local, 0.35, 0.2); stamp('CAUGHT', REDC, 0.62, 0.48, clamp((p - 0.55) / 0.12)); } }
  }

  // ================= COURT =================
  if (sh.set === 'court') { scene.background = new THREE.Color(0x1a1410); own(KSUIT, 'court'); own(EXPERT, 'court'); own(JUDGE, 'court');
    amb.color.set(0xffe8d0); amb.intensity = 0.85; key.color.set(0xffe0b0); key.intensity = 1.5; keyFrom(-4, 7, -2, 0, 0, 0); rim.color.set(0x9ab8ff); rim.intensity = 1.0; rim.position.set(3, 4, 4);
    at(JUDGE, 0, 0.5, -3.3, 0); pose(JUDGE, { t, expr: 'calm', look: [-0.2, -0.2], nod: 0.1, armL: [-0.9, -0.2], elL: 1.2, armR: [-0.9, 0.2], elR: 1.2 }); CGAVEL.position.set(0.5, 1.42, -2.7);
    at(EXPERT, -0.9, 0, 1.3, Math.PI); pose(EXPERT, { t, sit: true, expr: name === 'respect' ? 'focus' : 'calm', look: [0, 0.05], armL: [-0.6, -0.2], elL: 1.4, armR: [-0.6, 0.2], elR: 1.4 });
    const tn = name === 'respect' ? 1 : E('back.out(1.4)', clamp((p - 0.3) / 0.4)); at(KSUIT, -0.9, 0, -0.35, lerp(Math.PI, Math.PI - 3.3, tn)); const rs = name === 'respect' ? antic(clamp((t - (WT('respect') || 99)) / 0.35)) : 0;
    pose(KSUIT, { t, sit: true, expr: name === 'respect' ? 'smirk' : tn > 0.5 ? 'smirk' : 'calm', look: [0, 0.08], turn: name === 'respect' ? 0.1 : 0, nod: -0.05 - 0.15 * hit(t, WT('respect') || 99, 0.4), armL: [-0.7, -0.2], elL: 1.2, armR: name === 'respect' ? [lerp(-0.7, -1.3, rs), lerp(0.2, -0.45, rs)] : [-0.7, 0.2], elR: name === 'respect' ? lerp(1.2, 1.9, rs) : 1.2, talk: name === 'respect' ? 0.35 : 0, noSync: true });
    if (name === 'respect') card('bubble', { lines: ['“HELLO, TSUTOMU.', 'I RESPECT YOUR SKILLS.”'], tail: 'l' }, 0, 0.58, 0.86, clamp((t - (WT('hello') || S0('respect') + 0.2) + 0.1) / 0.25), { W: 1000, H: 400 }); }

  // ================= STAGE =================
  if (sh.set === 'stage') { scene.background = new THREE.Color(0x06060c); own(KOLD, 'stage'); CROWD.slice(0, 24).forEach(b => own(b, 'stage'));
    amb.color.set(0xe0dcf0); amb.intensity = 0.6; key.color.set(0xfff0e0); key.intensity = 1.1; keyFrom(-2, 8, 6, 0, 1, -2); rim.color.set(0xb07aff); rim.intensity = 1.0; rim.position.set(0, 5, -6); SSPL.intensity = 60; if (name === 'youQ' || name === 'youQ2') { rim.intensity = 0.4; amb.color.set(0xfff0e4); amb.intensity = 0.8; key.intensity = 1.5; }
    const kind = name === 'twist' ? 'live' : name === 'stage' || name === 'title' ? 'granted' : 'q'; SSCR.redraw(kind + Math.floor((name === 'twist' ? p : 1) * 40), (c, W, H) => stageDraw(c, W, H, kind, name === 'twist' ? clamp(p / 0.95) : 1, t)); SSCRL.intensity = kind === 'granted' ? (name === 'title' ? 1.2 : 2.5) : 1.5; SSCR.material.color.setScalar(name === 'title' ? 0.45 : 1); SSCRL.color.set(kind === 'granted' ? 0x5aff7a : 0x8a7aff);
    SLAP.scr.redraw('l' + kind, (c, W, H) => { c.fillStyle = kind === 'granted' ? '#062a12' : '#0a0a18'; c.fillRect(0, 0, W, H); TXN(c, kind === 'granted' ? 'IN' : '...', W / 2, H / 2, 160, GRN); });
    const cheer = name === 'twist' ? clamp((p - 0.62) / 0.15) : name === 'stage' ? 1 : name === 'title' ? 0.4 : 0;
    CROWD.slice(0, 24).forEach((b, i) => { const [x, z] = SEATS[i]; at(b, x, 0, z, Math.PI); const yq = name === 'youQ' || name === 'youQ2', cardUp = name === 'youQ2' ? clamp((t - (SCARDS[i].yes ? WT('yes') : WT('no')) + 0.05) / 0.25) : name === 'youQ' ? 0 : 0;
      const ch = cheer * (0.6 + 0.4 * Math.sin(t * 8 + i * 1.3)); pose(b, { t, sit: true, expr: ch > 0.3 ? 'happy' : yq ? (cardUp > 0.5 ? 'smirk' : 'focus') : 'calm', look: [0, 0.2], armR: [lerp(-0.6, -2.7, Math.max(ch, cardUp)), 0.25], elR: lerp(1.3, 0.3, Math.max(ch, cardUp)), armL: [lerp(-0.6, -2.5, ch), -0.25], elL: lerp(1.3, 0.4, ch), grip: [0, cardUp] });
      SCARDS[i].visible = cardUp > 0; if (cardUp > 0) { SCARDS[i].scale.setScalar(1.6 * E('back.out(2)', cardUp) + 0.001); POST.push(() => { const q = new THREE.Quaternion(); SCARDS[i].parent.getWorldQuaternion(q); SCARDS[i].quaternion.copy(q.invert().multiply(camera.quaternion)); }); } });
    SCONF.visible = name === 'stage'; if (name === 'stage') SCONF.upd(t, S0('stage'), 1);
    if (name === 'twist' || name === 'stage' || name === 'title') { at(KOLD, name === 'twist' ? -0.6 : 1.22, 0.6, name === 'twist' ? -2.4 : -2.75, name === 'twist' ? 0.15 : 0); const typing = name === 'stage' && p < 0.35;
      pose(KOLD, { t, expr: name === 'twist' ? (p > 0.62 ? 'happy' : 'smirk') : 'happy', look: name === 'title' ? [0, 0.05] : typing ? [0.2, -0.4] : [0, 0.1], nod: typing ? 0.25 : 0, talk: name === 'twist' && p < 0.6 ? 0.4 : 0, noSync: true,
        armR: typing ? [-1.0 + 0.08 * Math.sin(t * 15), 0.1] : name === 'stage' ? [-2.7, 0.3] : name === 'title' ? [lerp(-0.9, -1.4, E('back.out(1.6)', clamp((t - (WT('chief') || 99)) / 0.35))), lerp(0.3, 1.0, E('back.out(1.6)', clamp((t - (WT('chief') || 99)) / 0.35)))] : [-0.9, 0.3], elR: typing ? 1.2 : name === 'stage' ? 0.3 : 1.1, armL: typing ? [-1.0 + 0.08 * Math.sin(t * 13), -0.1] : name === 'twist' && p > 0.62 ? [-2.6, -0.3] : name === 'title' ? [lerp(-0.4, -1.4, E('back.out(1.6)', clamp((t - (WT('chief') || 99)) / 0.35))), lerp(-0.2, -1.0, E('back.out(1.6)', clamp((t - (WT('chief') || 99)) / 0.35)))] : [-0.4, -0.2], elL: typing ? 1.2 : 0.5 });
      if (name === 'twist') stamp('PAID TO HACK', LIME, 0.62, 0.62, clamp((t - (WT('pay') || S0('twist') + 0.8)) / 0.2), 'rgba(8,16,4,0.92)');
      if (name === 'title') card('name', { top: 'HIS JOB TITLE', n: 'CHIEF HACKING OFFICER', sub: 'KEVIN MITNICK' }, 0, 0.72, 0.8, clamp((t - (WT('chief') || S0('title') + 0.4) + 0.1) / 0.3), { W: 1000, H: 380 }); }
    else KOLD.g.visible = false;
    if (name === 'youQ') card('count', { top: 'A HACKER, A SECOND CHANCE?', n: 'YES / NO', col: LIME }, 0, 0.62, 0.72, clamp((local - 0.15) / 0.25), { W: 900, H: 330 });
  }

  if (name === 'onRun') { const x = KEVIN.g.position.x; L = [x - 0.3, 1.1, 0.35]; C = [x + 0.9 - 0.8 * p, 1.3, 3.6]; }
  if (name === 'rideFree') { const x = KID.g.position.x; L = [x - 0.4, 0.95, 0.7]; C = [x + 1.4 - 0.5 * p, 1.3, -1.1]; }
  C[0] += Math.sin(t * 1.7) * 0.006 + Math.sin(t * 37) * SHK; C[1] += Math.sin(t * 2.3 + 1) * 0.006 + Math.cos(t * 41) * SHK;
  camera.position.set(...C); camera.lookAt(L[0] + Math.sin(t * 37) * SHK * 0.5, L[1], L[2]); camera.updateProjectionMatrix();
  POST.forEach(f => f());
  SHOOT(t, S, L, { ...GRADE[sh.set] });
}
window.FILM = { render }; window.HUDDRAW = hudDraw;
window.FILM_READY = true;
