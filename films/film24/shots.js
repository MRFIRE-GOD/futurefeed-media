
// ---------- shots ----------
const GRADE = { airport: { warm: 0.06, bloom: 0.95, sat: 1.1, contrast: 0.4, vignette: 0.35 }, wall: { warm: -0.06, bloom: 1.25, sat: 1.15, contrast: 0.46, vignette: 0.5 }, hq: { warm: -0.02, bloom: 1.05, sat: 1.08, contrast: 0.42, vignette: 0.45 },
  core: { warm: -0.05, bloom: 1.3, sat: 1.2, contrast: 0.46, vignette: 0.5 }, globe: { bloom: 1.2, sat: 1.15, contrast: 0.44, vignette: 0.5 }, office: { warm: 0.02, bloom: 0.9, sat: 1.05, contrast: 0.38, vignette: 0.32 },
  hosp: { warm: -0.03, bloom: 0.9, sat: 1.02, contrast: 0.38, vignette: 0.35 }, room: { warm: 0.08, bloom: 1.05, sat: 1.1, contrast: 0.42, vignette: 0.45 } };
const S = {
  // ---- hook: the departures board flips to CANCELLED; then the world's screens go blue
  hookAirport: { set: 'airport', ease: 'out', c0: [-1.6, 1.9, 6.6], c1: [-1.0, 2.0, 5.6], l0: [2.4, 2.6, -4.5], l1: [2.8, 3.0, -5.0], fov: 52, look: { near: 1.6 } },
  hookWall: { set: 'wall', ease: 'out', c0: [0.0, 2.35, -4.4], c1: [0.4, 2.9, 4.2], l0: [0.0, 2.35, -6.0], l1: [0.0, 3.3, -6.0], fov: 50, look: { aperture: 0.2 } },
  airCheck: { set: 'airport', antic: 0.05, c0: [5.2, 1.65, 0.9], c1: [4.7, 1.6, 0.4], l0: [2.8, 1.4, -2.5], l1: [2.8, 1.45, -2.5], fov: 46, look: { near: 2.2 } },
  hospQuick: { set: 'hosp', antic: 0.06, c0: [-0.6, 1.6, 1.2], c1: [0.4, 1.6, 1.2], l0: [-2.0, 1.55, -1.5], l1: [-2.0, 1.55, -1.5], fov: 46 },
  newsOff: { set: 'wall', antic: 0.06, c0: [10.0, 1.45, 2.0], c1: [9.6, 1.4, 1.5], l0: [9.0, 1.45, -1.3], l1: [9.0, 1.5, -1.3], fov: 46 },
  // ---- not a hacker: a safety update
  hackerNo: { set: 'wall', ease: 'drift', c0: [1.2, 1.5, 0.9], c1: [0.6, 1.55, 0.2], l0: [0.0, 1.45, -2.5], l1: [0.0, 1.5, -2.5], fov: 48 },
  updateBox: { set: 'hq', antic: 0.05, c0: [0.8, 1.2, 1.0], c1: [1.3, 1.5, 1.6], l0: [0.1, 1.15, -0.9], l1: [0.1, 1.15, -0.9], fov: 46 },
  hqSend: { set: 'hq', antic: 0.07, c0: [-0.9, 0.9, 0.9], c1: [-0.6, 0.95, 0.6], l0: [0.05, 1.0, -0.9], l1: [0.05, 1.05, -0.9], fov: 46 },
  fileFly: { set: 'core', ease: 'drift', c0: [-14, 2.2, 3.5], c1: [-14, 2.2, -20], l0: [-14, 2.0, 0], l1: [-14, 2.0, -24], fov: 56, look: { warn: 60 } },
  // ---- deep inside Windows
  coreDive: { set: 'core', ease: 'out', c0: [3.5, 15, 5.5], c1: [2.6, 3.2, 1.8], l0: [0, 6, -9], l1: [0, 3.0, -9], fov: 54, look: { warn: 60 } },
  coreDown: { set: 'core', ease: 'drift', c0: [-5.5, 1.0, 1.5], c1: [-2.8, 2.6, -1.0], l0: [0, 4.0, -9], l1: [0, 4.5, -9], fov: 52, look: { warn: 60 } },
  slots: { set: 'core', ease: 'drift', c0: [-3.2, 1.6, 3.0], c1: [2.4, 1.6, 3.0], l0: [-2.0, 0.5, 0], l1: [3.6, 0.5, 0], fov: 50 },
  expects: { set: 'core', antic: 0.06, c0: [0.6, 1.2, 3.2], c1: [1.6, 1.4, 2.8], l0: [0.0, 1.8, -0.2], l1: [2.2, 1.6, -0.2], fov: 50 },
  reach: { set: 'core', antic: 0.06, c0: [3.0, 1.0, 2.6], c1: [3.6, 1.5, 2.2], l0: [4.8, 1.3, 0], l1: [5.0, 0.15, 0], fov: 48 },
  crashRed: { set: 'core', ease: 'reveal', c0: [7.2, 1.8, 3.4], c1: [8.2, 3.4, 6.6], l0: [4.2, 0.4, 0], l1: [1.5, 1.0, -2.5], fov: 52, look: { warn: 60 } },
  // ---- restart, blue screen
  boot1: { set: 'office', antic: 0.05, c0: [0.25, 1.2, 1.85], c1: [0.1, 1.17, 1.62], l0: [0, 1.135, 1.05], l1: [0, 1.135, 1.05], fov: 44, look: { insert: 1, near: 0.3 } },
  boot2: { set: 'wall', ease: 'drift', c0: [-3.0, 1.8, 0.5], c1: [2.8, 2.4, 0.9], l0: [-1.0, 2.6, -6], l1: [1.2, 2.8, -6], fov: 52 },
  // ---- around the world
  globeAus: { set: 'globe', ease: 'drift', c0: [2.0, 1.6, 7.6], c1: [0.2, 1.9, 6.8], l0: [0, 2.8, 0], l1: [0, 2.9, 0], fov: 46, look: { warn: 60, aperture: 0.3 } },
  globeEu: { set: 'globe', ease: 'drift', c0: [-0.8, 4.2, 7.4], c1: [0.4, 4.3, 6.8], l0: [0, 3.9, 0], l1: [0, 3.95, 0], fov: 46, look: { warn: 60, aperture: 0.3 } },
  // ---- airports, hospitals, 911
  departures: { set: 'airport', antic: 0.05, c0: [4.6, 2.0, 0.4], c1: [4.0, 2.3, -0.4], l0: [3.4, 4.3, -6.3], l1: [3.3, 4.5, -6.3], fov: 50, look: { near: 1.6 } },
  handPass: { set: 'airport', antic: 0.05, c0: [3.55, 1.6, -1.35], c1: [3.45, 1.52, -1.5], l0: [3.1, 1.16, -1.95], l1: [3.1, 1.16, -1.95], fov: 42, look: { insert: 1, near: 0.25 } },
  hospOR: { set: 'hosp', ease: 'drift', c0: [2.8, 1.5, 2.6], c1: [2.2, 1.55, 2.2], l0: [0.6, 1.5, -1.8], l1: [0.8, 1.5, -1.8], fov: 48 },
  dispatch: { set: 'hosp', antic: 0.06, c0: [8.4, 1.3, 1.5], c1: [9.2, 1.5, 1.9], l0: [8.0, 1.35, -1.2], l1: [8.0, 1.38, -1.2], fov: 46 },
  // ---- 78 minutes later
  undo: { set: 'hq', antic: 0.06, c0: [1.2, 1.5, 1.7], c1: [0.9, 1.45, 1.3], l0: [-0.6, 1.6, -1.6], l1: [-0.6, 1.6, -1.6], fov: 48 },
  tooLate: { set: 'office', antic: 0.05, c0: [-1.6, 1.4, 3.6], c1: [-1.0, 1.35, 3.1], l0: [0.6, 1.1, 1.0], l1: [0.4, 1.1, 1.0], fov: 46 },
  cantFix: { set: 'office', ease: 'drift', c0: [-4.6, 2.5, 4.4], c1: [-2.8, 2.3, 3.8], l0: [0.5, 1.0, -1.0], l1: [1.2, 1.0, -1.0], fov: 50, look: { near: 1.8 } },
  itWalk: { set: 'office', ease: 'drift', c0: [-3.0, 1.55, 5.4], c1: [-0.9, 1.5, 5.3], l0: [-3.6, 1.15, 2.2], l1: [-0.6, 1.15, 2.2], fov: 48 },
  deleteFile: { set: 'office', antic: 0.05, c0: [-0.55, 1.5, 2.55], c1: [0.04, 1.15, 1.55], l0: [0, 1.135, 1.05], l1: [0, 1.135, 1.05], fov: 43, look: { near: 0.6 } },
  manyDesks: { set: 'office', ease: 'drift', c0: [-1.5, 8.5, 5.0], c1: [1.5, 7.6, 4.2], l0: [-0.5, 0, -0.8], l1: [0.8, 0, -0.9], fov: 50, look: { aperture: 0.2 } },
  days: { set: 'office', antic: 0.05, c0: [2.0, 0.95, 4.6], c1: [1.6, 0.9, 4.0], l0: [0.4, 0.6, 2.2], l1: [0.4, 0.62, 2.2], fov: 46 },
  // ---- the damage
  damage: { set: 'hq', antic: 0.05, c0: [1.4, 1.3, 1.6], c1: [1.0, 1.3, 1.1], l0: [0.0, 1.25, -1.4], l1: [0.0, 1.25, -1.4], fov: 48 },
  damage2: { set: 'hq', ease: 'reveal', c0: [-0.4, 0.5, 0.9], c1: [-1.2, 0.8, 1.8], l0: [0.2, 1.3, -1.4], l1: [0.2, 1.5, -1.4], fov: 52 },
  // ---- the twist
  twist: { set: 'room', antic: 0.05, c0: [0.8, 1.35, 1.6], c1: [0.4, 1.3, 1.2], l0: [-0.9, 1.05, -1.3], l1: [-0.9, 1.05, -1.3], fov: 46 },
  voucher: { dist: 1.7, set: 'room', antic: 0.05, c0: [-0.6, 1.2, 0.5], c1: [-0.2, 1.15, 0.5], l0: [-0.9, 1.2, -1.3], l1: [-0.9, 1.2, -1.3], fov: 44, look: { near: 0.6 } },
  fraud: { set: 'room', ease: 'drift', c0: [-2.2, 1.2, 1.5], c1: [-1.8, 1.15, 1.1], l0: [-0.8, 0.8, -1.3], l1: [-0.8, 0.8, -1.3], fov: 46 },
  youQ: { set: 'room', antic: 0.06, c0: [-1.0, 1.55, -1.85], c1: [-0.6, 1.5, -1.6], l0: [1.6, 1.15, -1.4], l1: [1.6, 1.18, -1.4], fov: 44 },
  youQ2: { set: 'room', ease: 'drift', c0: [1.35, 1.32, -1.2], c1: [1.75, 1.3, -1.25], l0: [1.6, 0.92, -1.75], l1: [1.6, 0.92, -1.75], fov: 46, look: { near: 1.5, insert: 1 } },
  endLoop: { set: 'airport', ease: 'out', c0: [-1.0, 2.0, 5.6], c1: [-1.6, 1.9, 6.6], l0: [2.8, 3.0, -5.0], l1: [2.4, 2.6, -4.5], fov: 52, look: { near: 1.6 } },
};
function shotAt(t) {
  const sh = window.SHOTS; let cur = sh[sh.length - 1];
  if (t < sh[0].start) return { name: sh[0].shot, p: 0, local: 0, s: sh[0] };
  for (const s of sh) if (t >= s.start && t < s.start + s.dur) { cur = s; break; }
  return { name: cur.shot, p: clamp((t - cur.start) / cur.dur), local: t - cur.start, s: cur };
}
const keyFrom = (x, y, z, tx, ty, tz) => { key.position.set(x, y, z); key.target.position.set(tx, ty, tz); key.target.updateMatrixWorld(); };
const at = (b, x, y, z, ry = 0, s = 1) => { b.g.position.set(x, y, z); b.g.rotation.set(0, ry, 0); b.g.scale.setScalar(s); b.g.visible = true; };
const S0 = n => (window.SHOTS.find(s => s.shot === n) || { start: 0 }).start, SD = n => (window.SHOTS.find(s => s.shot === n) || { dur: 1 }).dur, PT = (n, f) => S0(n) + SD(n) * f;
const WT = (w, n = 0) => { const a = (window.WORDS || []).filter(x => x[2].toLowerCase().replace(/[^a-z0-9:]/g, '') === w); return a[Math.min(n, a.length - 1)]?.[0] ?? 0; };
const own = (b, set, parent) => { const P = parent ?? SETS[set]; if (b.g.parent !== P) P.add(b.g); };
const wpos = o => { const v = new THREE.Vector3(); o.updateWorldMatrix(true, false); o.getWorldPosition(v); return v; };
let SHK = 0;
const ALLB = [ENG, ITW, AGENT, NURSE, DISP, ANCHOR, HACK, TEEN, ...CROWD];

// ---------- 2D card painters (engine/overlay.js draws them) ----------
function hudDraw(c, W, H, kind, v) {
  c.clearRect(0, 0, W, H);
  if (kind === 'stamp') { c.save(); c.translate(W / 2, H / 2); c.rotate(-0.04); pill(c, -W / 2 + 14, -H / 2 + 14, W - 28, H - 28, v.bg ?? 'rgba(20,4,8,0.92)', v.col, 14); TXN(c, v.n, 0, 6, fitS(c, v.n, H * 0.5, W * 0.84), v.col); c.restore(); }
  if (kind === 'count') { pill(c, 10, 10, W - 20, H - 20, 'rgba(6,6,12,0.94)', v.col, 12); TXN(c, v.top, W / 2, H * 0.24, fitS(c, v.top, H * 0.13, W * 0.86), '#d8d8e4'); TXN(c, v.n, W / 2, H * 0.62, fitS(c, v.n, H * 0.42, W * 0.86), v.col); }
  if (kind === 'gift') { const can = v.cancel ?? 0; rr(c, 12, 12, W - 24, H - 24, 44); const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#1a1a22'); g.addColorStop(1, '#0a0a10'); c.fillStyle = g; c.fill(); c.lineWidth = 10; c.strokeStyle = can > 0.5 ? REDC : '#5aff7a'; c.stroke();
    TXN(c, 'THANK YOU FOR YOUR HELP', W / 2, H * 0.16, H * 0.065, '#B8B8C4'); TXN(c, '$10', W / 2, H * 0.42, H * 0.3, can > 0.5 ? '#6a6a74' : '#5aff7a'); TXN(c, 'UBER EATS VOUCHER', W / 2, H * 0.66, H * 0.085, can > 0.5 ? '#6a6a74' : '#ffffff');
    if (can > 0.5) { pill(c, W * 0.12, H * 0.76, W * 0.76, H * 0.15, 'rgba(40,6,10,0.95)', REDC, 6); TXN(c, 'CANCELED · NO LONGER VALID', W / 2, H * 0.835, fitS(c, 'CANCELED · NO LONGER VALID', H * 0.07, W * 0.7), REDC); } else { pill(c, W * 0.3, H * 0.77, W * 0.4, H * 0.13, '#5aff7a'); TXN(c, 'REDEEM', W / 2, H * 0.835, H * 0.07, '#04200a'); } }
  if (kind === 'del') { const k = v.k; pill(c, 8, 8, W - 16, H - 16, '#0a0a10', '#8a90a0', 6); MONO(c, 'C:\\Windows\\System32\\drivers\\CrowdStrike', 30, 50, 30, '#B8B8C4'); const files = ['C-00000285-...sys', 'C-00000289-...sys', 'C-00000291-...sys', 'C-00000294-...sys'];
    files.forEach((f, i) => { const y = 120 + i * 62; if (i === 2) { if (k > 0.75) return; c.fillStyle = k > 0.35 ? 'rgba(255,59,80,0.9)' : 'rgba(58,140,255,0.55)'; c.fillRect(22, y - 26, W - 44, 52); } MONO(c, f, 40, y, 34, i === 2 ? '#ffffff' : '#9aa0b0'); });
    if (k > 0.35 && k < 0.75) { pill(c, W * 0.58, H * 0.74, W * 0.34, H * 0.16, REDC); TXN(c, 'DELETE', W * 0.75, H * 0.82, H * 0.08, '#ffffff'); } }
}
// the hero PC's own screen (safe mode -> file list)
function heroDraw(c, W, H, k) { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); MONO(c, 'Safe Mode', 18, 26, 26, '#ffffff'); MONO(c, 'Safe Mode', W - 18, 26, 26, '#ffffff', 'right'); MONO(c, 'Safe Mode', 18, H - 22, 26, '#ffffff'); MONO(c, 'Safe Mode', W - 18, H - 22, 26, '#ffffff', 'right');
  MONO(c, '> cd drivers\\CrowdStrike', 30, 90, 30, '#9aa0b0'); const gone = k > 0.7; MONO(c, '> del C-00000291*.sys', 30, 150, 30, k > 0.35 ? '#ffffff' : '#9aa0b0'); if (k > 0.35) MONO(c, gone ? '  1 file deleted.' : '  deleting...', 30, 210, 30, gone ? '#5aff7a' : '#ffd24a'); if (Math.floor(k * 12) % 2 && !gone) { c.fillStyle = '#fff'; c.fillRect(30 + 21 * 18, 135, 16, 30); } }

function render(t) {
  const { name, p, local } = shotAt(t); const sh = S[name];
  for (const k in SETS) SETS[k].visible = k === sh.set;
  sky.visible = false; stars.visible = false; scene.fog = null; redL.intensity = 0; warmL.intensity = 0; SHK = 0.0012; window.FLASHV = 0; window.REDV = 0; window.BLUEV = 0; window.CARDS = [];
  amb.color.set(0xe4e2ff); amb.intensity = 1.0; key.color.set(0xfff4e4); key.intensity = 2.0; keyFrom(3, 8, 8, 0, 1.5, 0); rim.intensity = 1.2; rim.color.set(0x9fc8ff); rim.position.set(-5, 6, -6);
  ALLB.forEach(b => { b.g.visible = false; });
  scrUpd(t);
  const k = sh.ease === 'reveal' ? E('back.out(1.2)', p) : sh.ease === 'drift' ? camK(p, 0.03) : sh.ease === 'out' ? 0.8 * E('expo.out', p) + 0.2 * p : camK(p, sh.antic ?? 0.035);
  let C = lerp3(sh.c0, sh.c1, k), L = lerp3(sh.l0, sh.l1, k); if (sh.dist) C = C.map((v, i) => L[i] + (v - L[i]) * sh.dist); camera.fov = lerp(sh.fov, sh.fov1 ?? sh.fov, k);
  const POST = [];
  const card = (kind, v, x, y, w, kk, o = {}) => { if (kk > 0) window.CARDS.push({ kind, v, x, y, w, k: kk, W: o.W ?? 900, H: o.H ?? 300, rot: o.rot ?? 0, op: o.op ?? 1 }); };
  const stamp = (n, col, y, w, kk, bg, rot = -0.03) => card('stamp', { n, col, bg }, 0, y, w, kk, { W: 900, H: 230, rot });
  const after = (w, n = 0) => t - (WT(w, n) || 1e9);

  // ================= AIRPORT =================
  if (sh.set === 'airport') { scene.background = new THREE.Color(0x1a1e2e); [AGENT, ...CROWD.slice(0, 9)].forEach(b => own(b, 'airport'));
    amb.color.set(0xdde4ff); amb.intensity = 0.75; key.color.set(0xffd8b0); key.intensity = 1.6; keyFrom(-6, 8, 4, 2, 0, -3); rim.color.set(0x7ab8ff); rim.intensity = 1.3; rim.position.set(5, 5, -6);
    // the board: every row flips from ON TIME to CANCELLED in a cascade at tf (hook, departures, endLoop)
    const tf = name === 'hookAirport' ? 0.25 : name === 'departures' ? S0('departures') + 0.15 : name === 'endLoop' ? 1e9 : -1e9, tf0 = name === 'hookAirport' || name === 'endLoop' ? 0 : S0(name);
    const cascade = name === 'hookAirport' ? (i => t + 0.5 - i * 0.15) : name === 'departures' ? (i => local - 0.1 - i * 0.2) : name === 'endLoop' ? (i => -1) : (i => 9);
    FROWS.forEach((m, i) => { const a = cascade(i), kf = j => clamp((a - j * 0.025) / 0.12); const st = a > 0 ? 'CANCELLED' : 'ON TIME'; m.show(rowTxt(i, a > 0.5 ? 'CANCELLED' : 'CANCELLED'), rowTxt(i, 'ON TIME'), j => a < 0 ? 0 : kf(j), { cols: [...Array(20)].map((_, j) => j >= 10 ? (a > 0 ? '#ff4a5c' : '#5aff7a') : '#f5f5f7') }); });
    if (name === 'endLoop') FROWS.forEach((m, i) => m.show(rowTxt(i, 'ON TIME'), rowTxt(i, 'ON TIME'), 1, { cols: [...Array(20)].map((_, j) => j >= 10 ? '#5aff7a' : '#f5f5f7') }));
    const crashed = name !== 'endLoop' && (name !== 'hookAirport' || t > 0.2); AMON.set(crashed ? 'blue' : 'air'); AATMS.material = crashed ? SCRS.blue.mat : SCRS.bank.mat;
    // the agent behind the desk
    at(AGENT, 3.0, 0, -2.78, 0); const look = name === 'airCheck' ? E('back.out(1.6)', clamp((p - 0.15) / 0.3)) : 1;
    pose(AGENT, { t, expr: name === 'airCheck' ? (look > 0.5 ? 'shock' : 'calm') : 'worry', look: name === 'handPass' ? [0.3, -0.6] : [lerp(-0.6, 0.2, look), -0.1], turn: name === 'airCheck' ? lerp(0.9, 0.1, look) : 0.2, nod: name === 'handPass' ? 0.45 : 0,
      armR: name === 'handPass' ? [-1.2 + 0.05 * Math.sin(t * 14), 0.35] : name === 'airCheck' ? [lerp(-1.2, -0.3, look), 0.5] : [-0.4, 0.2], elR: name === 'handPass' ? 1.5 : 0.6, armL: name === 'airCheck' ? [lerp(-0.3, -1.6, look), -0.3] : [-0.9, -0.25], elL: name === 'airCheck' ? lerp(0.4, 1.9, look) : 1.2, squash: 0.03 * hit(p, 0.35, 0.15) * (name === 'airCheck' ? 1 : 0) });
    // travellers: stand under the board looking up; groan/turn when the board flips
    const CR = [[-0.2, 0.6, 2.6, 0], [0.9, 0.2, 2.9, 1], [1.9, -0.3, 3.2, 2], [4.6, -0.2, 3.5, 3], [5.6, 0.6, 3.9, 4], [-1.4, 1.2, 2.3, 5], [0.4, 2.0, 0.6, 6], [3.2, 1.2, 3.3, 7], [6.2, 1.8, 3.6, 8]];
    CR.forEach(([x, z, ry, i]) => { const b = CROWD[i]; const a = cascade(Math.min(5, i % 6)) ; const sh_ = a > 0 ? E('back.out(1.8)', clamp(a / 0.35)) : 0; const faceCam = name === 'hookAirport' && (i === 0 || i === 1);
      at(b, x, 0, z, faceCam ? ry + 0.9 * sh_ : ry + (i % 2 ? 0.3 : -0.3) * sh_);
      pose(b, { t, expr: sh_ > 0.4 ? (i % 3 === 0 ? 'shock' : i % 3 === 1 ? 'angry' : 'worry') : 'calm', look: [0, lerp(0.5, 0.1, sh_)], nod: lerp(-0.45, -0.1, sh_), armR: sh_ > 0.4 && i % 2 ? [-2.2, 0.4] : [-0.2, 0.15], elR: sh_ > 0.4 && i % 2 ? 1.9 : 0.4, armL: sh_ > 0.4 && i % 3 === 0 ? [-2.0, -0.4] : [-0.2, -0.15], elL: sh_ > 0.4 && i % 3 === 0 ? 2.1 : 0.4, squash: 0.03 * hit(a, 0, 0.2) }); });
    APEN.visible = name === 'handPass'; if (name === 'handPass') { const u = clamp(local / (SD('handPass') * 0.85)), row = u < 0.55 ? 0 : 1, uu = row ? (u - 0.55) / 0.45 : u / 0.55; APASS.children[0].redraw('p' + Math.floor(u * 40), (c, W, H) => { c.fillStyle = '#f4f0e4'; c.fillRect(0, 0, W, H); c.fillStyle = '#2a3a6a'; c.fillRect(0, 0, W, 34); TXN(c, 'BOARDING PASS', W / 2, 18, 24, '#ffffff'); c.strokeStyle = '#1a2a8a'; c.lineWidth = 4; c.lineCap = 'round';
        [[80, row ? 1 : uu], [135, row ? uu : 0]].forEach(([y0, f]) => { c.beginPath(); const n = Math.floor(38 * f); for (let i = 0; i < n; i++) { const x = 30 + i * 9, y = y0 + Math.sin(i * 1.7 + y0) * 10; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }); });
      APEN.position.set(3.15 - 0.11 + (row ? uu : uu) * 0.19, 1.16 + 0.004 * Math.sin(t * 40), -1.95 - 0.02 + (row ? 0.028 : -0.012)); APEN.rotation.set(-0.5, 0, -0.35);
      stamp('WRITTEN BY HAND', '#ffd24a', 0.35, 0.64, clamp((local - 0.25) / 0.2), 'rgba(16,12,4,0.92)'); }
    if (name === 'airCheck') { stamp('AIRPORTS', '#4ab0ff', 0.62, 0.5, clamp((t - (WT('airports') || S0('airCheck')) + 0.05) / 0.18), 'rgba(4,10,24,0.92)', -0.05); stamp('BANKS', '#5aff7a', 0.46, 0.42, clamp((after('banks') + 0.05) / 0.18), 'rgba(4,16,8,0.92)', 0.05); }
    if (name === 'departures') { const n = Math.floor(5078 * E('power2.out', clamp((local - 0.2) / (SD('departures') * 0.7)))); card('count', { top: 'FLIGHTS CANCELLED', n: fmt(n), col: '#ff4a5c' }, 0, -0.18, 0.62, clamp((local - 0.1) / 0.25), { W: 800, H: 340 }); }
    if (name === 'hookAirport') { window.BLUEV = 0.0; }
  }

  // ================= WALL (screens) + NEWS =================
  if (sh.set === 'wall') { scene.background = new THREE.Color(0x03050c); scene.fog = new THREE.Fog(0x03050c, 14, 40); own(HACK, 'wall'); own(ANCHOR, 'wall', NEWS);
    amb.color.set(0x9ab8ff); amb.intensity = 0.55; key.color.set(0xbfd8ff); key.intensity = 0.9; keyFrom(2, 6, 6, 0, 1, -3); rim.color.set(0x3a8cff); rim.intensity = 1.4; rim.position.set(0, 5, -8); SWL.intensity = 12;
    let st = (i, j) => 'blue';
    if (name === 'hookWall') { const tc = WT('crash') || S0('hookWall') + 0.6; st = (i, j) => t > tc + (Math.abs(i - 5) + Math.abs(j - 3)) * 0.03 - 0.05 ? 'blue' : 'desk'; SHK = 0.0012 + 0.008 * hit(t, tc, 0.4); window.FLASHV = 0.12 * hit(t, tc, 0.15);
      const n = 8500000 * E('power3.out', clamp((t - tc) / 1.0)); card('count', { top: 'COMPUTERS CRASHED', n: fmt(n), col: '#4ab0ff' }, 0, 0.55, 0.7, clamp((t - tc + 0.1) / 0.25), { W: 860, H: 340 }); }
    if (name === 'boot2') { const w1 = WT('restart', 1), w2 = WT('blue', 1); st = (i, j) => { const d = (i * 0.04 + j * 0.03); return t < w1 - 0.1 + d ? 'blue' : t < w2 - 0.1 + d ? 'boot' : 'blue'; }; stamp(t < w2 - 0.05 ? 'RESTART…' : 'BLUE SCREEN', t < w2 - 0.05 ? '#ffffff' : '#4ab0ff', 0.62, 0.54, 1, 'rgba(4,8,20,0.92)'); }
    if (name === 'hackerNo') st = (i, j) => (i + j) % 3 ? 'blue' : null;
    SWALL.upd(st);
    if (name === 'hackerNo') { const inn = E('back.out(1.5)', clamp(local / 0.35)), out = E('back.in(1.7)', clamp((t - (WT('safety') || PT('hackerNo', 0.7)) + 0.35) / 0.35)); const s = Math.max(0.001, inn * (1 - out)); at(HACK, 0, 0, -2.5, 0, s); HACK.voidEyes.material.color.setRGB(2.4, 0.3, 0.4);
      pose(HACK, { t, expr: 'calm', look: [0, 0], nod: -0.05, armL: [-0.3, -0.2], armR: [-0.3, 0.2], lean: 0.05, sway: 0.03 * Math.sin(t * 3) }); window.REDV = 0.1 * inn * (1 - out);
      const xk = clamp((after('wasnt') + 0.05) / 0.2); stamp('NOT A HACKER', REDC, 0.6, 0.62, xk, 'rgba(24,4,8,0.94)', -0.06); }
    if (name === 'newsOff') { const off = after('tv') > -0.1 ? 1 : 0; NSCR.material = off ? SCRS.offair.mat : SCRS.news.mat; at(ANCHOR, 0, 0, -1.2, 0); const sk = E('back.out(1.8)', clamp((after('tv') + 0.05) / 0.3));
      pose(ANCHOR, { t, sit: true, expr: sk > 0.3 ? 'shock' : 'happy', look: sk > 0.3 ? [0.6, 0.1] : [0, 0.05], turn: lerp(0, 0.7, sk), talk: sk < 0.3 ? 0.4 : 0, noSync: true, armL: [lerp(-0.7, -1.4, sk), -0.2], elL: lerp(1.3, 1.8, sk), armR: [lerp(-0.7, -1.6, sk), 0.3], elR: lerp(1.3, 1.6, sk), squash: 0.03 * hit(after('tv'), 0.05, 0.2) });
      NREC.visible = Math.floor(t * 3) % 2 === 0 && !off; NL.intensity = off ? 4 : 8; stamp('OFF AIR', '#ffffff', 0.6, 0.46, clamp((after('tv') - 0.1) / 0.2), 'rgba(10,10,16,0.94)'); }
  }

  // ================= HQ =================
  if (sh.set === 'hq') { scene.background = new THREE.Color(0x070a16); own(ENG, 'hq');
    amb.color.set(0xa8b8ff); amb.intensity = 0.55; key.color.set(0xffd0a0); key.intensity = 1.0; keyFrom(3, 5, 4, 0, 1, -1); rim.color.set(0x3de8ff); rim.intensity = 1.4; rim.position.set(-3, 4, -3); HL.intensity = 5; HML.intensity = 4;
    at(ENG, 0, 0, -1.45, 0); HFILE.visible = false; HCASH.visible = false; HCAP.material.color.setRGB(0.6, 2.2, 0.9); HBTNL.material.opacity = 1;
    const mins = name === 'undo' ? 78 * E('power2.inOut', clamp(local / (SD('undo') * 0.6))) : name === 'damage' || name === 'damage2' ? 78 : 0; HCLOCK.redraw('m' + Math.floor(mins), (c, W, H) => clockDraw(c, W, H, mins));
    HBOARD.redraw('b' + name + Math.floor(mins / 10), (c, W, H) => { pill(c, 6, 6, W - 12, H - 12, '#0a0e1a', '#3a4458', 6); TXN(c, 'UPDATE 291', W / 2, H * 0.2, 48, '#9ab8ff'); const sent = name !== 'updateBox'; TXN(c, sent ? (name === 'undo' && mins > 70 ? 'PULLED · 05:27 UTC' : 'SENT · 04:09 UTC') : 'READY', W / 2, H * 0.52, 56, sent ? (name === 'undo' && mins > 70 ? '#ff4a5c' : '#5aff7a') : '#ffd24a'); TXN(c, 'TO MILLIONS OF PCs', W / 2, H * 0.8, 40, '#B8B8C4'); });
    HMON.set(name === 'updateBox' || name === 'hqSend' ? 'desk' : 'blue'); HMON2.set(name === 'updateBox' || name === 'hqSend' ? 'desk' : 'blue');
    if (name === 'updateBox') { HFILE.visible = true; const up = E('back.out(1.6)', clamp(local / 0.5)); HFILE.position.set(-0.4, lerp(0.8, 1.0, up) + 0.03 * Math.sin(t * 3), -0.35); HFILE.L.intensity = 1.2; HFILE.rotation.set(0.2, t * 1.2, 0.1); HFILE.scale.setScalar(0.55 * Math.max(0.01, up));
      const gs = E('back.out(1.5)', clamp((p - 0.3) / 0.3)); pose(ENG, { t, sit: true, expr: 'happy', look: [0.3, -0.15], turn: 0.25, armR: [lerp(-0.6, -1.5, gs), lerp(0.2, 0.6, gs)], elR: lerp(1.3, 0.6, gs), armL: [-0.9, -0.2], elL: 1.2, pointR: gs });
      stamp('SAFETY UPDATE', CYAN, 0.62, 0.6, clamp((after('safety') + 0.05) / 0.2), 'rgba(4,14,20,0.94)'); }
    if (name === 'hqSend') { const pr = antic(clamp((local - 0.2) / 0.45)); const hitT = PT('hqSend', 0.2) + 0.45 * 0.4; const press = hit(t, hitT, 0.3); HCAP.position.y = 0.06 - 0.025 * press;
      pose(ENG, { t, sit: true, expr: t > hitT ? 'happy' : 'focus', look: [0.15, -0.5], nod: 0.3, lean: 0.25 * clamp(pr), armR: [lerp(-0.8, -1.25, clamp(pr)), lerp(0.2, 0.05, clamp(pr))], elR: lerp(1.3, 0.35, clamp(pr)), armL: [-0.9, -0.25], elL: 1.3, squash: 0.03 * press });
      HFILE.L.intensity = 3; HFILE.visible = t > hitT; if (t > hitT) { const a = t - hitT; HFILE.position.set(0.15, 0.95 + a * 2.2, -0.55 - a * 0.6); HFILE.rotation.set(a * 2, a * 4, 0); HFILE.scale.setScalar(0.45 * Math.max(0.01, 1 - a * 0.5)); } window.FLASHV = 0.1 * press; SHK = 0.0012 + 0.004 * press; card('count', { top: '19 JULY 2024', n: '04:09 UTC', col: CYAN }, 0, 0.6, 0.5, clamp((local - 0.1) / 0.25), { W: 760, H: 330 }); }
    if (name === 'undo') { const slam = hit(t, PT('undo', 0.45), 0.3); const ra = E('back.out(1.4)', clamp((p - 0.25) / 0.2)); HCAP.material.color.setRGB(2.4, 0.4, 0.5); HCAP.position.y = 0.06 - 0.025 * slam;
      pose(ENG, { t, sit: true, expr: 'worry', look: [-0.4, 0.25], turn: -0.35, sweat: true, lean: 0.2 * ra, armR: [lerp(-0.9, -1.3, ra), 0.05], elR: lerp(1.3, 0.3, ra), armL: [-0.9, -0.25], elL: 1.2 }); card('count', { top: 'UPDATE PULLED AFTER', n: Math.floor(mins) + ' MIN', col: '#ffd24a' }, 0, 0.6, 0.56, clamp(local / 0.25), { W: 760, H: 330 }); SHK = 0.0012 + 0.004 * slam; }
    if (name === 'damage' || name === 'damage2') { HCASH.visible = true; HCASH.upd(t, S0('damage') - 0.6, 1); const hh = E('back.out(1.4)', clamp((local - 0.1) / 0.35));
      if (name === 'damage') pose(ENG, { t, sit: true, expr: 'sad', look: [0, -0.4], nod: 0.35 * hh, lean: 0.3 * hh, armL: [lerp(-0.9, -2.3, hh), -0.5], elL: lerp(1.2, 2.5, hh), armR: [lerp(-0.9, -2.3, hh), 0.5], elR: lerp(1.2, 2.5, hh) });
      else { const h2 = E('back.out(1.4)', clamp((local - 0.2) / 0.4)); pose(ENG, { t, sit: true, expr: 'sad', look: [0, -0.5], nod: lerp(0.35, 0.75, h2), lean: lerp(0.3, 0.55, h2), armL: [-1.0, -0.3], elL: 1.8, armR: [-1.0, 0.3], elR: 1.8, squash: 0.03 * hit(local, 0.5, 0.2) }); }
      const v = 5.4 * E('power3.out', clamp((t - S0('damage') - 0.2) / 1.8)); card('count', { top: 'LOST BY TOP US COMPANIES', n: '$' + v.toFixed(1) + ' BILLION', col: '#5aff7a' }, 0, 0.6, 0.72, clamp((t - S0('damage')) / 0.3), { W: 900, H: 340 }); }
  }

  // ================= CORE =================
  if (sh.set === 'core') { scene.background = new THREE.Color(0x02040a); scene.fog = new THREE.Fog(0x02040a, 12, 44);
    amb.color.set(0x8ab0ff); amb.intensity = 0.5; key.color.set(0xbfe0ff); key.intensity = 0.8; keyFrom(2, 8, 6, 0, 0, -2); rim.color.set(0x3de8ff); rim.intensity = 1.3; rim.position.set(0, 4, -8);
    CDUST.upd(t * 0.6, 0.05); TRAIN.upd(t, 2.5); CSHARDS.upd(-1); CRED.intensity = 0; let coreK = 1, coreRed = 0;
    // arm default: parked at slot 1
    let ax = SLOTX(0), dip = 0, grip = 0;
    BLOCKS.forEach((m, i) => { m.visible = true; m.position.set(SLOTX(i), 0.95, 0); m.rotation.set(0, 0, 0); m.scale.setScalar(1); });
    if (name === 'fileFly') { const u = E('power2.in', clamp(p)); TFILE.position.set(0.15 * Math.sin(t * 3), 0.1 * Math.cos(t * 2.3), lerp(0, -27, u)); TFILE.rotation.set(t * 1.5, t * 2.2, 0); C = [-14 + 0.3 * Math.sin(t), 2.25, -14 + TFILE.position.z * 0 + lerp(3.2, -23.6, u)]; L = [-14, 2.0, lerp(0, -27, u) - 0.5]; TRINGS.forEach((r, i) => { r.rotation.z = t * (i % 2 ? 0.6 : -0.6); }); stamp('A TINY FILE', CYAN, 0.62, 0.5, clamp((local - 0.2) / 0.2), 'rgba(4,14,20,0.94)'); }
    if (name === 'coreDive') { stamp('DEEP INSIDE WINDOWS', CYAN, 0.62, 0.72, clamp((after('deep') + 0.05) / 0.2), 'rgba(4,14,20,0.94)'); }
    if (name === 'coreDown') { const cr = after('crashes'); coreK = cr < 0 ? 1 : Math.max(0.05, 1 - clamp(cr / 0.5)) * (0.6 + 0.4 * Math.sin(t * 50)); coreRed = cr > 0 ? 1 : 0; stamp('IF IT CRASHES…', '#ffd24a', 0.62, 0.56, clamp((cr + 0.1) / 0.2), 'rgba(16,12,4,0.94)'); if (cr > 0.6) stamp('THE WHOLE PC GOES DOWN', REDC, 0.45, 0.78, clamp((cr - 0.6) / 0.2)); SHK = 0.0012 + 0.006 * hit(cr, 0, 0.4); }
    if (name === 'slots') { const u = E('power3.out', clamp((local - 0.1) / (SD('slots') * 0.7))); BLOCKS.forEach((m, i) => { m.position.x = SLOTX(i) - 11 * (1 - u) - i * 0.06 * (1 - u); m.position.y = 0.95 + 0.06 * Math.sin(t * 4 + i); });
      const n21 = clamp((after('twentyone') + 0.05) / 0.25); BLOCKS[20].scale.setScalar(1 + 0.3 * n21 * (0.6 + 0.4 * Math.sin(t * 9)));
      card('count', { top: 'THE NEW FILE HAS', n: '21 SLOTS', col: '#ff8a3a' }, 0, 0.6, 0.56, clamp((after('twentyone') + 0.1) / 0.25), { W: 760, H: 330 }); }
    if (name === 'expects') { const u = clamp((local - 0.15) / (SD('expects') * 0.8)); const ii = Math.min(19, Math.floor(u * 20)); ax = SLOTX(ii); dip = 0.15 * Math.abs(Math.sin(u * 20 * Math.PI)); AEYE.material.color.setRGB(0.6, 2.4, 0.9);
      SLOTL.forEach((l, i) => { l.material.color.setScalar(i <= ii ? 1.6 : 1.0); }); const ca = lerp(SLOTX(0), SLOTX(19), u); L = [ca + 0.6, 1.55, -0.2]; C = [ca + 2.2 - 0.4 * p, 1.35, 3.0]; card('count', { top: 'THE CODE ONLY EXPECTS', n: '20', col: '#5aff7a' }, 0, 0.6, 0.5, clamp((after('twenty', 1) + 0.1) / 0.25), { W: 700, H: 330 }); }
    else SLOTL.forEach(l => l.material.color.setScalar(1));
    if (name === 'reach' || name === 'crashRed') { const ra = name === 'reach' ? clamp(antic(clamp((local - 0.1) / 0.6), 0.1), -0.2, 1.1) : 1; ax = lerp(SLOTX(19), SLOTX(20), ra); const gr = name === 'reach' ? clamp((after('grabs') + 0.1) / 0.35) : 1; dip = name === 'reach' ? 1.55 * E('back.in(1.4)', gr) : 1.55; grip = gr;
      AEYE.material.color.setRGB(2.4, lerp(2.4, 0.4, gr), lerp(0.9, 0.4, gr)); core.pitRing.material.color.setRGB(2.4, 0.4, 0.5).multiplyScalar(0.6 + 0.4 * Math.sin(t * 14));
      stamp('MEMORY THAT ISN’T THERE', REDC, 0.62, 0.7, clamp((after('isnt') + 0.05) / 0.2)); }
    if (name === 'crashRed') { const tb = t - S0('crashRed'); CSHARDS.upd(tb, 1.2); coreRed = 1; coreK = 0.15; CRED.intensity = 30 * (0.6 + 0.4 * Math.sin(t * 16)); window.REDV = 0.25 * hit(tb, 0, 0.6) + 0.1; SHK = 0.0012 + 0.014 * hit(tb, 0, 0.5); window.FLASHV = 0.25 * hit(tb, 0, 0.12);
      BLOCKS[20].visible = tb < 0.1; BLOCKS.forEach((m, i) => { if (i < 20) { m.position.y = 0.95 - Math.min(0.95 - 0.3, Math.max(0, tb - i * 0.02) ** 2 * 3); m.rotation.z = Math.max(0, tb - i * 0.02) * (i % 2 ? 2 : -2); } }); stamp('CRASH', REDC, 0.62, 0.5, clamp((tb - 0.1) / 0.15)); }
    ARM.position.x = ax; PIST.position.y = -dip; PIST.scale.y = 1; FING.forEach(f => { f.rotation.z = f.s * lerp(0.35, -0.05, grip); });
    CPIL.material.color.set(coreRed ? 0xff3b50 : 0x3de8ff).multiplyScalar(coreK); CIN.material.color.set(coreRed ? 0xff6a7a : 0x9af4ff).multiplyScalar(1.8 * coreK); CCL.intensity = 30 * coreK; CCL.color.set(coreRed ? 0xff3b50 : 0x3de8ff);
  }

  // ================= OFFICE =================
  if (sh.set === 'office') { scene.background = new THREE.Color(0xd8e4f0); own(ITW, 'office'); CROWD.slice(9, 15).forEach(b => own(b, 'office'));
    amb.color.set(0xfff4ec); amb.intensity = 0.95; key.color.set(0xfff0e0); key.intensity = 1.7; keyFrom(-3, 7, 6, 0, 0, -1); rim.color.set(0x9ad0ff); rim.intensity = 1.2; rim.position.set(2, 4, -6);
    OWIN.sky.material.color.set(0x9ad0f0); OSTRIPS.forEach(m => { m.visible = name !== 'manyDesks'; }); OCHAIR.visible = false; OPACK.visible = false; HEROB.visible = false; OMUGS.forEach(m => { m.visible = false; });
    let fixedN = 0; if (name === 'manyDesks') fixedN = Math.floor(clamp(p / 0.95) * 11); if (name === 'days') fixedN = 15;
    ODESKS.forEach((o, i) => o.m.set(i < fixedN ? 'fixed' : 'blue'));
    if (name === 'boot1') { const w1 = WT('restart'), w2 = WT('blue'); HERO.m.set(t < w1 - 0.1 ? 'blue' : t < w2 - 0.1 ? 'boot' : 'blue'); stamp(t < w2 - 0.05 ? 'RESTART…' : 'BLUE SCREEN', t < w2 - 0.05 ? '#ffffff' : '#4ab0ff', 0.62, 0.54, 1, 'rgba(4,8,20,0.92)'); }
    // confused office workers standing at their blue screens (cantFix, tooLate)
    if (name === 'cantFix' || name === 'tooLate' || name === 'itWalk') { CROWD.slice(9, 15).forEach((b, i) => { const o = ODESKS[[1, 3, 6, 8, 11, 13][i]]; at(b, o.x + 0.35, 0, o.z + 0.75, Math.PI + 0.3 * (i % 2 ? 1 : -1)); const kn = i === 1 ? Math.max(0, Math.sin(t * 14)) : 0;
      pose(b, { t, expr: i % 2 ? 'worry' : 'angry', look: [0, -0.2], nod: 0.15, armR: i === 1 ? [-1.5 + 0.3 * kn, 0.1] : [-0.3, 0.2], elR: i === 1 ? 1.4 : 0.5, armL: i === 3 ? [-2.2, -0.3] : [-0.3, -0.15], elL: i === 3 ? 2.2 : 0.4 }); }); }
    if (name === 'tooLate') { const u = clamp((local - 0.1) / 0.7); OPACK.visible = true; const A = V3(-1.6, 1.8, 2.2), B = V3(0, 1.13, 1.12); let P = A.clone().lerp(B, E('power2.in', clamp(u / 0.7))); if (u > 0.7) { const b2 = (u - 0.7) / 0.3; P = B.clone().add(V3(0.3 * b2, 0.5 * Math.sin(b2 * Math.PI), 0.9 * b2)); OPACK.rotation.z = b2 * 6; }
      OPACK.position.copy(P); OPACK.rotation.y = t * 3; SHK = 0.0012 + 0.004 * hit(u, 0.7, 0.1); stamp('TOO LATE', REDC, 0.62, 0.5, clamp((after('late') + 0.05) / 0.2)); }
    if (name === 'cantFix') stamp('THEY CAN’T FIX THEMSELVES', '#ffd24a', 0.62, 0.78, clamp((local - 0.35) / 0.2), 'rgba(16,12,4,0.94)');
    if (name === 'itWalk') { const u = 0.85 * E('power2.out', p) + 0.15 * p; at(ITW, lerp(-4.0, -0.9, u), 0, 2.35, Math.PI / 2 - 0.25); pose(ITW, { t, walk: t * 9, expr: 'focus', look: [0.5, -0.1], turn: 0.35 }); stamp('ONE BY ONE', '#ff8a3a', 0.62, 0.5, clamp((after('walk') + 0.05) / 0.2), 'rgba(20,10,4,0.94)'); }
    if (name === 'safeMode' || name === 'deleteFile') { HEROB.visible = true; const kk = name === 'safeMode' ? 0.15 * p : clamp((local - 0.2) / (SD('deleteFile') * 0.8)); HEROB.redraw('h' + Math.floor(kk * 40), (c, W, H) => heroDraw(c, W, H, kk));
      at(ITW, 0.52, 0, 1.92, -0.35); pose(ITW, { t, kneel: 0.75, expr: 'focus', look: [-0.35, -0.2], turn: -0.3, nod: 0.1, armL: [-1.3 + 0.07 * Math.sin(t * 15), -0.1], elL: 1.1, armR: [-1.3 + 0.07 * Math.sin(t * 17 + 1), 0.05], elR: 1.1 });
      if (after('delete') < -0.05) stamp('SAFE MODE', '#ffffff', 0.62, 0.46, clamp((after('safe') + 0.05) / 0.2), 'rgba(10,10,16,0.94)');
      if (name === 'deleteFile') { stamp('DELETE ONE FILE', REDC, 0.62, 0.6, clamp((after('delete') + 0.05) / 0.2)); if (kk > 0.7) stamp('FIXED', GRN, -0.28, 0.4, clamp((kk - 0.7) / 0.1), 'rgba(4,16,8,0.94)', 0.05); } }
    if (name === 'manyDesks') { const u = clamp(p / 0.95); const ph = u * 11, i = Math.min(10, Math.floor(ph)), o = ODESKS[i], f = ph - i; const walking = f < 0.45; const o2 = ODESKS[Math.max(0, i - 1)];
      const x = walking ? lerp(o2.x + 0.2, o.x + 0.2, E('power1.inOut', f / 0.45)) : o.x + 0.2, z = walking ? lerp(o2.z + 1.0, o.z + 1.0, E('power1.inOut', f / 0.45)) : o.z + 1.0; at(ITW, x, 0, z, walking ? Math.atan2(o.x - o2.x, o.z - o2.z) || Math.PI / 2 : Math.PI);
      pose(ITW, { t, walk: walking ? t * 10 : undefined, kneel: walking ? 0 : 0.6, expr: 'focus', armL: walking ? undefined : [-1.3, -0.1], elL: 1.1, armR: walking ? undefined : [-1.3, 0.1], elR: 1.1 });
      card('count', { top: 'FIXED BY HAND', n: String(fixedN) + ' / 8,500,000', col: GRN }, 0, 0.6, 0.72, clamp(local / 0.25), { W: 900, H: 330 }); }
    if (name === 'days') { const sk = (t * 0.9) % 1; OWIN.sky.material.color.setRGB(lerp(0.6, 0.08, Math.sin(sk * Math.PI)), lerp(0.82, 0.1, Math.sin(sk * Math.PI)), lerp(0.94, 0.25, Math.sin(sk * Math.PI))); at(ITW, 0.4, 0, 2.05, 0.15);
      pose(ITW, { t, sit: true, expr: 'sad', look: [0.1, -0.2], nod: 0.35 + 0.3 * hit((p * 3) % 1, 0, 0.25) - 0.25 * hit((p * 3) % 1, 0.02, 0.1), tilt: 0.15, lean: -0.15, armL: [-0.5, -0.4], elL: 1.6, armR: [-0.3, 0.3], elR: 0.5 }); OCHAIR.visible = true;
      OMUGS.forEach((m, i) => { m.visible = true; m.position.set(-0.2 + i * 0.18 + (i % 2) * 0.05, 0.0, 2.4 + (i % 3) * 0.14); });
      const day = 1 + Math.min(2, Math.floor(clamp(p / 0.8) * 3)); card('count', { top: 'STILL FIXING', n: 'DAY ' + day, col: '#ffd24a' }, 0, -0.28, 0.42, clamp(local / 0.2), { W: 700, H: 330 }); }
  }

  // ================= HOSP + 911 =================
  if (sh.set === 'hosp') { scene.background = new THREE.Color(0xcfe8e0); own(NURSE, 'hosp'); own(DISP, 'hosp', C911);
    amb.color.set(0xf0fff8); amb.intensity = 0.9; key.color.set(0xfff8f0); key.intensity = 1.6; keyFrom(3, 6, 5, 0, 0, -1); rim.color.set(0x7ae8c8); rim.intensity = 1.1; rim.position.set(-3, 4, -4);
    const can = name === 'hospOR' && after('surgeries') > -0.1; ORLIGHT.redraw('o' + can, (c, W, H) => { pill(c, 4, 4, W - 8, H - 8, can ? '#3a0a10' : '#0a2a12', can ? '#ff3b50' : '#5aff7a', 6); TXN(c, can ? 'CANCELLED' : 'IN USE', W / 2, H / 2, 54, can ? '#ff6a7a' : '#5aff7a'); }); ORLIGHT.material.color.setScalar(1.5);
    if (name === 'hospQuick') { HSCR.material = after('hospitals') > -0.2 ? SCRS.blue.mat : SCRS.desk.mat; const tn = E('back.out(1.6)', clamp((after('hospitals') + 0.1) / 0.35)); at(NURSE, -2.0, 0, -1.2, lerp(Math.PI, 0.3, tn));
      pose(NURSE, { t, expr: tn > 0.5 ? 'shock' : 'calm', look: [0.5, 0.1], turn: lerp(0.5, 0.2, tn), armR: [lerp(-1.6, -0.4, tn), 0.2], elR: lerp(1.6, 0.5, tn), armL: [-1.2 * tn, -0.2], elL: 1.6 * tn }); stamp('HOSPITALS', '#7ae8c8', 0.62, 0.5, clamp((after('hospitals') + 0.05) / 0.18), 'rgba(4,16,14,0.92)'); }
    if (name === 'hospOR') { HSCR.material = SCRS.blue.mat; const u = camK(p, 0.05); GURN.position.set(lerp(1.4, 3.4, u), 0, lerp(-1.3, 0.2, u)); GURN.rotation.y = 0.3 + 0.6 * u; const np = GURN.position, gr_ = 0.3 + 0.6 * u; at(NURSE, np.x - Math.sin(gr_) * 1.35, 0, np.z - Math.cos(gr_) * 1.35, gr_);
      pose(NURSE, { t, walk: t * 7, expr: 'sad', look: [-0.3, 0], armL: [-1.2, -0.1], elL: 0.5, armR: [-1.2, 0.1], elR: 0.5, grip: [1, 1] }); stamp('SURGERY CANCELLED', REDC, 0.62, 0.72, clamp((after('surgeries') + 0.05) / 0.2)); }
    if (name === 'dispatch') { const dead = after('911') > -0.1; CMONS.forEach((m, i) => { m.material = dead ? SCRS.blue.mat : SCRS.desk.mat; }); CPH.forEach((m, i) => { m.visible = dead && Math.sin(t * 9 + i * 1.3) > 0; }); at(DISP, 0, 0, -1.15, 0); const sk = E('back.out(1.6)', clamp((after('911') + 0.05) / 0.3));
      pose(DISP, { t, sit: true, expr: sk > 0.4 ? 'shock' : 'focus', look: sk > 0.4 ? [0, 0.1] : [0.2, -0.3], talk: sk < 0.4 ? 0.4 : 0, noSync: true, armR: [lerp(-1.0, -2.2, sk), 0.3], elR: lerp(1.2, 2.3, sk), armL: [-1.0, -0.2], elL: 1.2, squash: 0.03 * hit(after('911'), 0, 0.2) }); CL911.color.set(dead ? 0x3a6aff : 0xffe8d0);
      stamp('911 LINES DOWN', REDC, 0.62, 0.62, clamp((after('911') + 0.05) / 0.2)); window.REDV = dead ? 0.05 * (0.5 + 0.5 * Math.sin(t * 9)) : 0; }
  }

  // ================= GLOBE =================
  if (sh.set === 'globe') { scene.background = new THREE.Color(0x01030a); amb.intensity = 0.6; key.intensity = 0.6; GSTARS.upd(t * 0.02, 0);
    const aus = name === 'globeAus'; const lo0 = aus ? 152 : 60, lo1 = aus ? 120 : 5; const uu = E('power1.inOut', clamp(p)); const lon = lerp(lo0, lo1, uu);
    const ph = (lon + 180) / 360 * Math.PI * 2; GBALL.rotation.set(aus ? -0.45 : 0.55, Math.PI / 2 - ph, 0);
    GATM.material.color.set(aus ? 0x2a6aff : 0xff9a5a); GATM.material.opacity = aus ? 0.12 : 0.18; const front = aus ? lerp(150, 112, E('power2.out', clamp(p / 0.85))) : lerp(112, -12, E('power1.inOut', clamp((p - 0.05) / 0.9))); globeDraw(front, !aus);
    GPINS.forEach(g => { g.visible = g.lo > front; g.scale.setScalar(E('back.out(2)', clamp((g.lo - front) / 12)) + 0.001); });
    if (aus) card('count', { top: 'SYDNEY · FRIDAY', n: '2:09 PM', col: '#ffb02e' }, 0, 0.62, 0.54, clamp((after('australia') + 0.1) / 0.25), { W: 760, H: 330 });
    else card('count', { top: 'LONDON · FRIDAY', n: '5:09 AM', col: '#ff7ab8' }, 0, 0.62, 0.54, clamp((after('europe') + 0.1) / 0.25), { W: 760, H: 330 }); }

  // ================= ROOM =================
  if (sh.set === 'room') { scene.background = new THREE.Color(0x0a0c18); const viewer = name === 'youQ' || name === 'youQ2'; own(ITW, 'room'); own(TEEN, 'room');
    amb.color.set(0xb8b0ff); amb.intensity = 0.55; key.color.set(0xffc890); key.intensity = 1.0; keyFrom(-3, 4, 3, -1, 1, -1); rim.color.set(0x7ab8ff); rim.intensity = 1.2; rim.position.set(3, 4, -3); RLL.intensity = 7; RLAPL.intensity = viewer ? 2.2 : 1; RLAPL.color.set(0xbfd8ff);
    RPHONE.visible = false;
    if (!viewer) { at(ITW, -1.0, 0, -1.35, 0); const ph = name === 'twist' ? E('back.out(1.5)', clamp((p - 0.25) / 0.3)) : 1; const fp = name === 'fraud' ? E('back.out(1.4)', clamp((after('fraud') + 0.1) / 0.35)) : 0;
      RPHONE.visible = true; RPHONE.scr.material.color.setRGB(ph > 0.2 ? 1.6 : 0.3, ph > 0.2 ? 1.8 : 0.3, ph > 0.2 ? 1.8 : 0.4);
      pose(ITW, { t, sit: true, expr: fp > 0.3 ? 'sad' : ph > 0.5 ? 'happy' : 'calm', look: fp > 0.3 ? [0, -0.5] : [0.15, -0.45], nod: lerp(0.1, 0.35, ph) - 0.2 * fp, lean: lerp(-0.15, 0.05, ph) - 0.3 * fp, tilt: 0.1 * fp,
        armR: name === 'voucher' ? [lerp(-0.85, -1.15, E('back.out(1.6)', clamp((after('ten') + 0.1) / 0.35))), -0.1] : [lerp(-0.4, -0.85, ph), lerp(0.2, -0.05, ph)], elR: name === 'voucher' ? lerp(1.5, 1.7, E('back.out(1.6)', clamp((after('ten') + 0.1) / 0.35))) : lerp(0.5, 1.5, ph), armL: fp > 0 ? [lerp(-0.5, -2.5, fp), -0.2] : [-0.5, -0.3], elL: fp > 0 ? lerp(0.6, 2.6, fp) : 0.6 });
      if (name === 'twist') { if (p < 0.3) RPHONE.position.x = 0.004 * Math.sin(t * 90); else RPHONE.position.x = 0; stamp('THE TWIST', LIME, 0.62, 0.46, clamp((after('twist') + 0.05) / 0.2), 'rgba(8,16,4,0.94)'); }
      if (name === 'voucher') card('gift', { cancel: 0 }, 0, 0.7, 0.52, clamp((after('ten') + 0.05) / 0.3), { W: 900, H: 600, rot: -0.03 });
      if (name === 'fraud') { card('gift', { cancel: 1 }, 0, 0.6, 0.6, 1, { W: 900, H: 600, rot: -0.03 }); stamp('BLOCKED AS FRAUD', REDC, 0.44, 0.62, clamp((after('fraud') + 0.05) / 0.2), 'rgba(24,4,8,0.94)', 0.06); SHK = 0.0012 + 0.005 * hit(t, WT('fraud'), 0.3); } }
    else { at(TEEN, 1.6, 0, -1.1, Math.PI); const hv = name === 'youQ2' ? Math.sin(t * 3.2) : 0;
      pose(TEEN, { t, sit: true, expr: name === 'youQ2' ? 'smirk' : 'focus', look: [0, -0.35], nod: 0.2, turn: 0, armR: [-1.15, lerp(0.05, -0.15, hv * 0.5 + 0.5)], elR: 1.0, armL: [-1.1, -0.05], elL: 1.2, pointR: 0.8 });
      if (name === 'youQ') card('count', { top: 'WOULD YOU LET IT UPDATE BY ITSELF?', n: 'YES / NO', col: LIME }, 0, 0.62, 0.78, clamp((local - 0.15) / 0.25), { W: 960, H: 330 });
      if (name === 'youQ2') { stamp('YES', LIME, 0.66, 0.48, clamp((after('yes') + 0.05) / 0.15), 'rgba(8,16,4,0.94)', -0.08); stamp('NO', '#ff6a7a', 0.46, 0.42, clamp((after('no') + 0.05) / 0.15), 'rgba(24,4,8,0.94)', 0.08); } }
  }

  C[0] += Math.sin(t * 1.7) * 0.006 + Math.sin(t * 37) * SHK; C[1] += Math.sin(t * 2.3 + 1) * 0.006 + Math.cos(t * 41) * SHK;
  camera.position.set(...C); camera.lookAt(L[0] + Math.sin(t * 37) * SHK * 0.5, L[1], L[2]); camera.updateProjectionMatrix();
  POST.forEach(f => f());
  SHOOT(t, S, L, { ...GRADE[sh.set] });
}
window.FILM = { render }; window.HUDDRAW = hudDraw;
window.FILM_READY = true;
