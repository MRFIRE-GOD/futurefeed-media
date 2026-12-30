// ---------- shots ----------
const GRADE = { home: { warm: 0.03, bloom: 0.95, sat: 1.08, contrast: 0.42, vignette: 0.42 }, stack: { bloom: 1.15, sat: 1.15, contrast: 0.42, vignette: 0.45 }, attic: { warm: 0.08, bloom: 0.85, sat: 1.06, contrast: 0.4 },
  lair: { warm: -0.03, bloom: 1.1, sat: 1.12, contrast: 0.44, vignette: 0.5 }, vault: { bloom: 1.05, sat: 1.06, contrast: 0.42 }, room: { bloom: 0.95, sat: 1.12, warm: 0.02 } };
const S = {
  // ---- hook: the faceless hand reaching for the golden key over the sea of servers; then the half-second on Andres's screen
  hookKey: { set: 'stack', ease: 'out', c0: [4.8, 0.55, 7.4], c1: [4.0, 0.8, 6.4], l0: [1.0, 3.0, 1.9], l1: [0.9, 3.1, 1.9], fov: 50, look: { warn: 60 } },
  hookTimer: { set: 'home', antic: 0.06, c0: [0.75, 1.5, -1.98], c1: [0.5, 1.45, -1.75], l0: [0.0, 1.32, -0.35], l1: [0.0, 1.35, -0.4], fov: 40 },
  march: { set: 'home', ease: 'drift', c0: [2.4, 1.85, 1.9], c1: [1.7, 1.55, 0.9], l0: [-0.1, 1.15, -1.0], l1: [-0.1, 1.1, -0.9], fov: 50 },
  bench: { set: 'home', antic: 0.05, look: { insert: 1 }, c0: [0.35, 1.45, 0.3], c1: [0.2, 1.38, -0.1], l0: [-0.5, 1.2, -1.25], l1: [-0.5, 1.2, -1.25], fov: 46 },
  login: { set: 'home', antic: 0.06, look: { insert: 1 }, c0: [-0.9, 1.35, 0.1], c1: [-0.6, 1.3, -0.25], l0: [-0.5, 1.2, -1.25], l1: [-0.5, 1.2, -1.25], fov: 46 },
  lean: { set: 'home', antic: 0.06, c0: [0.8, 1.12, -1.9], c1: [0.5, 1.18, -1.62], l0: [0.0, 1.38, -0.4], l1: [0.0, 1.36, -0.45], fov: 42 },
  shrug: { set: 'home', ease: 'drift', c0: [1.15, 1.48, -1.55], c1: [0.85, 1.4, -1.3], l0: [0.0, 1.2, -0.4], l1: [0.0, 1.2, -0.4], fov: 48 },
  dig: { set: 'vault', ease: 'expo', c0: [DIGX + 0.4, 3.0, 1.0], c1: [DIGX + 0.5, -22.6, 2.4], l0: [DIGX, -2, 0], l1: [DIGX, -26, 0], fov: 62, look: { air: 0, warn: 40 } },
  tower: { set: 'stack', ease: 'drift', c0: [3.8, 7.8, 7.4], c1: [3.4, 2.4, 5.2], l0: [0.3, 5.2, -1.2], l1: [0.8, 1.6, -0.9], fov: 52, look: { warn: 60 } },
  brick: { set: 'stack', antic: 0.06, c0: [2.9, 1.5, 1.3], c1: [2.25, 1.28, 0.45], l0: [1.6, 1.25, -0.65], l1: [1.66, 1.15, -0.65], fov: 46, look: { warn: 60 } },
  servers: { set: 'stack', ease: 'drift', c0: [-7, 4.2, 3.6], c1: [6.5, 3.4, 2.4], l0: [-1, 1.2, -14], l1: [1, 1.0, -14], fov: 56, look: { warn: 60, aperture: 0.12 } },
  backdoor: { set: 'stack', antic: 0.06, look: { insert: 1, warn: 60 }, c0: [2.05, 1.25, 0.35], c1: [1.78, 1.1, -0.12], l0: [1.66, 1.1, -0.45], l1: [1.66, 1.08, -0.4], fov: 46 },
  doorOpen: { set: 'stack', antic: 0.08, look: { insert: 1, warn: 60 }, c0: [1.0, 0.95, 0.15], c1: [1.25, 1.05, -0.05], l0: [1.68, 1.05, -0.4], l1: [1.66, 1.06, -0.4], fov: 48 },
  rewind: { set: 'attic', ease: 'drift', c0: [2.0, 1.85, 2.4], c1: [1.2, 1.6, 1.3], l0: [0, 1.1, -1.4], l1: [0, 1.15, -1.4], fov: 50 },
  alone: { set: 'attic', antic: 0.05, c0: [0.75, 1.4, 0.4], c1: [0.35, 1.32, -0.05], l0: [0, 1.25, -1.5], l1: [0, 1.25, -1.5], fov: 46 },
  knock: { set: 'attic', antic: 0.06, c0: [0.5, 1.05, 0.9], c1: [-0.1, 1.25, 0.5], l0: [-1.25, 1.5, -2.3], l1: [-0.2, 1.1, -1.3], fov: 50 },
  stranger: { set: 'lair', antic: 0.07, c0: [-0.75, 1.62, -1.75], c1: [-0.35, 1.58, -1.5], l0: [0.4, 1.45, 0.0], l1: [0.4, 1.48, 0.0], fov: 46 },
  fixes: { set: 'attic', ease: 'drift', c0: [1.5, 1.55, 0.5], c1: [0.6, 1.6, 0.95], l0: [0.2, 1.05, -1.2], l1: [0.15, 1.1, -1.2], fov: 50 },
  accounts: { set: 'lair', ease: 'drift', c0: [0.9, 1.75, 0.6], c1: [-0.4, 1.9, 0.2], l0: [0.3, 2.2, -2.1], l1: [-0.3, 2.25, -2.1], fov: 52 },
  push: { set: 'attic', antic: 0.06, c0: [-1.3, 1.55, 0.8], c1: [-0.65, 1.42, 0.35], l0: [0, 1.25, -1.5], l1: [0, 1.25, -1.5], fov: 48 },
  quote: { set: 'attic', ease: 'drift', c0: [0.6, 1.5, 0.45], c1: [0.4, 1.55, 0.15], l0: [0, 1.18, -1.5], l1: [0, 1.2, -1.5], fov: 48 },
  handover: { set: 'attic', antic: 0.06, c0: [0.1, 1.55, 1.7], c1: [0.4, 1.45, 1.2], l0: [0.55, 1.2, -1.2], l1: [0.6, 1.2, -1.2], fov: 50 },
  grin: { set: 'lair', antic: 0.08, c0: [-0.85, 1.6, -1.7], c1: [-0.5, 1.65, -1.4], l0: [0.4, 1.5, 0.0], l1: [0.4, 1.5, 0.0], fov: 46 },
  hide: { set: 'vault', antic: 0.05, c0: [1.0, 1.55, 0.7], c1: [0.6, 1.4, 0.05], l0: [-0.9, 1.0, -1.33], l1: [-1.0, 1.0, -1.33], fov: 48 },
  shelf: { set: 'vault', ease: 'reveal', c0: [0.1, 1.5, -0.4], c1: [0.4, 3.1, 3.6], l0: [-1.0, 1.0, -1.4], l1: [-0.3, 0.9, -4.5], fov: 52 },
  lock: { set: 'vault', antic: 0.05, c0: [0.35, 1.7, -7.5], c1: [0.1, 1.6, -10.6], l0: [0, 1.5, -15.2], l1: [0, 1.4, -15.2], fov: 50 },
  onlyKey: { set: 'vault', antic: 0.07, c0: [1.6, 1.5, -15.0], c1: [1.35, 1.45, -14.8], l0: [0.4, 1.35, -13.6], l1: [0.4, 1.4, -13.65], fov: 50 },
  spread: { set: 'stack', ease: 'drift', c0: [7.5, 5.5, 2.0], c1: [6.0, 4.4, -0.5], l0: [4.5, 0.8, -10], l1: [4.0, 0.8, -11], fov: 52, look: { warn: 60, aperture: 0.12 } },
  nextStop: { set: 'stack', ease: 'reveal', c0: [4.0, 3.6, -2.0], c1: [1.0, 9.5, 7.0], l0: [3.5, 0.8, -11], l1: [0.5, 0.5, -14], fov: 56, look: { warn: 60, aperture: 0.12 } },
  halfsec: { set: 'home', antic: 0.07, c0: [0.65, 1.52, -1.98], c1: [0.45, 1.46, -1.78], l0: [0.0, 1.15, -0.4], l1: [0.0, 1.2, -0.4], fov: 44, fov1: 38 },
  warn: { set: 'home', ease: 'reveal', c0: [0.6, 1.4, 0.4], c1: [1.2, 1.6, 1.1], l0: [-0.15, 1.2, -1.1], l1: [-0.1, 1.3, -0.9], fov: 50 },
  ripout: { set: 'stack', antic: 0.06, c0: [4.9, 2.4, 4.3], c1: [4.4, 2.6, 3.7], l0: [1.4, 1.7, -0.2], l1: [1.4, 2.4, -0.1], fov: 50, look: { warn: 60 } },
  safe: { set: 'stack', ease: 'reveal', c0: [2.5, 1.5, 3.2], c1: [-1.0, 6.5, 8.5], l0: [0.6, 1.8, -1.0], l1: [0, 1.5, -10], fov: 54, look: { warn: 60, aperture: 0.12 } },
  lucky: { set: 'home', ease: 'drift', c0: [0.9, 1.5, -1.95], c1: [0.6, 1.45, -1.8], l0: [0.0, 1.12, -0.35], l1: [0.0, 1.15, -0.4], fov: 46 },
  vanish: { set: 'lair', antic: 0.06, c0: [2.1, 1.65, -0.9], c1: [1.75, 1.55, -0.6], l0: [0.4, 1.35, 0.0], l1: [0.4, 1.15, 0.0], fov: 50 },
  empty: { set: 'lair', ease: 'drift', c0: [-0.3, 1.25, 1.1], c1: [0.6, 1.55, 2.0], l0: [0.4, 0.9, -0.3], l1: [0.2, 1.4, -1.6], fov: 50 },
  youQ: { set: 'room', antic: 0.06, c0: [1.85, 1.6, 1.3], c1: [1.25, 1.42, 0.6], l0: [0.0, 1.05, -1.2], l1: [0.15, 1.15, -0.7], fov: 48 },
  youQ2: { set: 'room', antic: 0.08, c0: [0.3, 1.35, 1.25], c1: [0.55, 1.32, 1.75], l0: [0.2, 1.35, -0.6], l1: [0.2, 1.38, -0.6], fov: 54 },
  endLoop: { set: 'stack', ease: 'out', c0: [4.0, 0.8, 6.4], c1: [4.8, 0.55, 7.4], l0: [0.9, 3.1, 1.9], l1: [1.0, 3.0, 1.9], fov: 50, look: { warn: 60 } },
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
let SHK = 0;

// ---------- painters ----------
function hudDraw(c, W, H, kind, v) {
  c.clearRect(0, 0, W, H);
  if (kind === 'timer') { pill(c, 10, 10, W - 20, H - 20, 'rgba(6,6,12,0.94)', v.col, 12); TXN(c, v.top, W / 2, H * 0.2, H * 0.13, '#d8d8e4'); TXN(c, v.n, W / 2, H * 0.56, fitS(c, v.n, H * 0.42, W * 0.86), v.col);
    if (v.bar != null) { c.fillStyle = '#22222e'; c.fillRect(W * 0.12, H * 0.82, W * 0.76, H * 0.06); c.fillStyle = v.col; c.fillRect(W * 0.12, H * 0.82, W * 0.76 * v.bar, H * 0.06); } }
  if (kind === 'stamp') { c.save(); c.translate(W / 2, H / 2); c.rotate(-0.05); pill(c, -W / 2 + 14, -H / 2 + 14, W - 28, H - 28, v.bg ?? 'rgba(20,4,8,0.9)', v.col, 14); TXN(c, v.n, 0, 8, fitS(c, v.n, H * 0.5, W * 0.84), v.col); c.restore(); }
  if (kind === 'quote') { pill(c, 10, 10, W - 20, H - 20, 'rgba(26,4,10,0.95)', REDC, 12); TXN(c, '“', 80, 110, 200, REDC); const L = v.lines; L.forEach((s, i) => TXN(c, s, W / 2, H * 0.3 + i * H * 0.2, fitS(c, s, H * 0.15, W * 0.84), '#ffffff')); if (v.by) MONO(c, v.by, W - 50, H - 50, H * 0.07, '#ff8a96', 'right'); }
}
const SPIN = ['|', '/', '-', '\\'];
function homeDraw(c, W, H, kind, t, k) {   // Andres's big monitor
  c.fillStyle = '#0b0f16'; c.fillRect(0, 0, W, H); c.fillStyle = '#161c28'; c.fillRect(0, 0, W, 54); [REDC, AMB, GRN].forEach((col, i) => { c.fillStyle = col; c.beginPath(); c.arc(34 + i * 30, 27, 9, 0, 7); c.fill(); }); MONO(c, kind === 'mail' ? 'mail — new message' : 'terminal — benchmark', W / 2, 28, 26, '#8a94a8', 'center');
  if (kind === 'bench' || kind === 'calm') { MONO(c, '$ ./speedtest --login --repeat 100', 40, 100, 34, '#c8d4e8'); const n = kind === 'calm' ? 8 : Math.floor(2 + k * 8);
    for (let i = 0; i < 8; i++) { const v = 0.299 + 0.004 * Math.sin(i * 2.1); const y = 170 + i * 58; MONO(c, 'run ' + (i + 1), 40, y, 30, '#6a7488'); if (i < n) { c.fillStyle = '#3de8a0'; c.fillRect(200, y - 16, 520 * v / 0.9, 32); MONO(c, v.toFixed(3) + ' s', 760, y, 30, '#3de8a0'); } }
    MONO(c, 'avg login: 0.299 s   ✓ normal', 40, H - 50, 34, '#3de8a0'); }
  if (kind === 'login' || kind === 'timer') { MONO(c, '$ time ssh localhost', 40, 100, 38, '#c8d4e8'); MONO(c, 'real  0.299 s   (last week)', 40, 160, 34, '#6a7488');
    const v = kind === 'timer' ? 0.807 : 0.299 + 0.508 * clamp(k); const bad = v > 0.5; MONO(c, 'real  ' + v.toFixed(3) + ' s   (today)', 40, 220, 34, bad ? '#ff4a5a' : '#c8d4e8');
    c.fillStyle = '#22283a'; c.fillRect(40, 300, W - 80, 70); c.fillStyle = '#3de8a0'; c.fillRect(40, 300, (W - 80) * 0.299 / 0.9, 70); c.fillStyle = bad ? '#ff3b50' : '#3de8a0'; c.fillRect(40 + (W - 80) * 0.299 / 0.9, 300, (W - 80) * (v - 0.299) / 0.9, 70);
    TXN(c, v.toFixed(3) + ' s', W / 2, 520, 190, bad ? '#ff4a5a' : '#f5f5f7'); if (bad) TXN(c, '+0.5 s SLOWER?', W / 2, 650, 64, '#ffb02e'); }
  if (kind === 'mail') { MONO(c, 'To:       oss-security list', 40, 110, 34, '#c8d4e8'); MONO(c, 'Date:     29 March 2024', 40, 160, 34, '#c8d4e8'); MONO(c, 'Subject:  backdoor in upstream xz', 40, 210, 34, '#ffd24a');
    ['Hi,', 'After observing a few odd symptoms', 'I figured out the answer:', 'The upstream xz repository and', 'the xz tarballs have been backdoored.'].forEach((s, i) => MONO(c, s, 40, 290 + i * 54, 32, '#e8e8f0'));
    pill(c, W - 330, H - 120, 280, 80, k > 0 ? '#3de8a0' : '#2a6ad8', null); TXN(c, k > 0 ? 'SENT ✓' : 'SEND', W - 190, H - 78, 44, '#07070c'); }
  if (kind === 'dawn') { TXN(c, 'xz backdoor: REMOVED', W / 2, H * 0.42, 80, '#3de8a0'); MONO(c, 'CVE-2024-3094 · severity 10 / 10', W / 2, H * 0.62, 38, '#c8d4e8', 'center'); }
}
function atticDraw(c, W, H, kind, n) { c.fillStyle = '#10141e'; c.fillRect(0, 0, W, H); MONO(c, 'xz — inbox', 20, 26, 22, '#8a94a8');
  if (kind === 'quiet') { MONO(c, 'No new messages', W / 2, H / 2, 30, '#6a7488', 'center'); }
  if (kind === 'patches') { for (let i = 0; i < Math.min(n, 7); i++) { const y = 70 + i * 46; MONO(c, '✉ patch from Jia Tan', 24, y, 26, '#e8e8f0'); MONO(c, 'merged ✓', W - 24, y, 24, '#3de8a0', 'right'); } }
  if (kind === 'angry') { ['"Patches spend years here."', '"Not a surprise."', '"Progress will not happen"', '"…until there is new maintainer"'].forEach((s, i) => { c.fillStyle = 'rgba(80,10,20,0.9)'; c.fillRect(14, 54 + i * 82, W - 28, 66); MONO(c, s, 30, 87 + i * 82, 24, '#ffb8c0'); }); } }
function lairDraw(c, W, H, i, kind) { c.fillStyle = kind === 'off' ? '#05050a' : '#0c0810'; c.fillRect(0, 0, W, H); if (kind === 'off') { TXN(c, '?', W / 2, H / 2, 220, '#3a3446'); return; }
  if (kind === 'red') { c.fillStyle = '#2a040a'; c.fillRect(0, 0, W, H); TXN(c, i === 1 ? 'MAINTAINER:' : i === 0 ? 'ACCESS' : 'GRANTED', W / 2, H * 0.4, 70, '#ff4a5a'); TXN(c, i === 1 ? 'JIA TAN ✓' : '✓', W / 2, H * 0.68, 80, '#ffffff'); return; }
  const L = [['@jigarkumar', 'Patches spend years here.'], ['@dennisens', 'You need a new maintainer.'], ['@jiatan', 'Happy to help ✓']][i]; MONO(c, 'chat — ' + L[0], 20, 30, 24, '#8a94a8');
  for (let k = 0; k < 5; k++) { c.fillStyle = k % 2 ? '#1e1626' : '#2a1020'; c.fillRect(20, 70 + k * 70, W - 40 - (k % 2) * 120, 54); MONO(c, k === 4 ? L[1] : '…', 36, 97 + k * 70, 26, k === 4 ? '#ffb8c0' : '#5a4a66'); } }
function roomDraw(c, W, H, k) { c.fillStyle = '#0e0c1c'; c.fillRect(0, 0, W, H); TXN(c, 'LOGGING IN…', W / 2, H * 0.3, 52, '#c8c8e8'); c.strokeStyle = '#b07aff'; c.lineWidth = 14; c.beginPath(); c.arc(W / 2, H * 0.62, 60, k * 6, k * 6 + 4.2); c.stroke(); TXN(c, (0.3 + 0.5 * (k % 1)).toFixed(1) + ' s', W / 2, H * 0.9, 40, '#ffb02e'); }

// red infection over the server sea: 0 = fine, 1 = backdoored
function infect(name, local, p, x, z) {
  const cx = 6, cz = -9, d = Math.hypot(x - cx, (z - cz) * 1.3), dT = Math.hypot(x, z + 1.2);
  if (name === 'spread') return clamp((p * 4.2 - d) / 1.2);
  if (name === 'nextStop') return clamp((4.2 + p * 26 - d) / 2.0);
  if (name === 'ripout') return clamp((30 - d) / 2.0) * (1 - clamp((p - 0.6) / 0.4) * 0);
  if (name === 'safe') return clamp((30 - d) / 2.0) * clamp((dT - p * 34) / 3);
  return 0;
}

function render(t) {
  const { name, p, local, s: SH } = shotAt(t); const sh = S[name];
  for (const k in SETS) SETS[k].visible = k === sh.set;
  sky.visible = false; stars.visible = false; scene.fog = null; redL.intensity = 0; warmL.intensity = 0; SHK = 0.0015; HUD.visible = HUD2.visible = STAMP.visible = SCR.visible = false; window.FLASHV = 0; window.REDV = 0; window.INS = null;
  amb.color.set(0xe4e2ff); amb.intensity = 1.0; key.color.set(0xfff4e4); key.intensity = 2.0; keyFrom(3, 8, 8, 0, 1.5, 0); rim.intensity = 1.2; rim.color.set(0x9fc8ff); rim.position.set(-5, 6, -6);
  const k = sh.ease === 'reveal' ? E('back.out(1.2)', p) : sh.ease === 'drift' ? camK(p, 0.03) : sh.ease === 'out' ? 0.8 * E('expo.out', p) + 0.2 * p : sh.ease === 'expo' ? E('expo.inOut', p) : camK(p, sh.antic ?? 0.035);
  let C = lerp3(sh.c0, sh.c1, k), L = lerp3(sh.l0, sh.l1, k); camera.fov = lerp(sh.fov, sh.fov1 ?? sh.fov, k);
  const POST = [];
  const hud = (kind, v, d, x, y, w, sc = 1, M = HUD) => POST.push(() => { M.redraw(kind + JSON.stringify(v), (c, W, H) => hudDraw(c, W, H, kind, v)); camCard(M, d, x, y, w); M.scale.multiplyScalar(sc + 0.001); });
  const stamp = (n, col, d, x, y, w, k2, bg) => POST.push(() => { if (k2 <= 0) return; STAMP.redraw('s' + n + col, (c, W, H) => hudDraw(c, W, H, 'stamp', { n, col, bg })); camCard(STAMP, d, x, y, w); STAMP.scale.multiplyScalar(lerp(1.8, 1, E('expo.out', clamp(k2))) + 0.001); STAMP.material.opacity = clamp(k2 * 3); });

  // ================= HOME =================
  if (sh.set === 'home') { scene.background = new THREE.Color(0x0e1220); own(ANDRES, 'home');
    amb.color.set(0xb8c4ff); amb.intensity = 0.75; key.color.set(0xa8c0ff); key.intensity = 1.0; keyFrom(-2, 6, 4, 0, 1, -1); rim.color.set(0xffb070); rim.intensity = 1.0; rim.position.set(4, 4, -3);
    HLAMPL.intensity = 3.5; HSCRL.intensity = 4; HRAIN.upd(t * 3.2, 0.02);
    const kind = name === 'hookTimer' || name === 'halfsec' ? 'timer' : name === 'login' ? 'calm' : name === 'warn' ? 'mail' : name === 'lucky' ? 'dawn' : name === 'shrug' || name === 'lean' ? 'timer' : 'bench';
    const kk = name === 'bench' ? clamp(local / (SD('bench') * 0.85)) : name === 'login' ? E('power2.in', clamp((local - 0.25) / (SD('login') * 0.7))) : name === 'warn' ? (t > WT('warns') ? 1 : 0) : 0;
    HMON.scr.redraw(kind + Math.round(kk * 40), (c, W, H) => homeDraw(c, W, H, kind, t, kk));
    if (name === 'bench' || name === 'login') { const sk = E('back.out(1.4)', clamp(local / 0.3)); POST.push(() => { SCR.redraw(name + Math.round(kk * 40), (c, W, H) => homeDraw(c, W, H, name === 'login' ? 'login' : kind, t, kk)); camCard(SCR, 1.0, 0, 0.12, 0.94); SCR.scale.multiplyScalar(lerp(0.85, 1, sk) + 0.02 * p); SCR.rotation.z += 0.015 * Math.sin(t); }); }
    SCR.visible = false;
    HMON2.scr.redraw('side', (c, W, H) => { c.fillStyle = '#0b0f16'; c.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) MONO(c, ['build ok', 'tests 412/412', 'cpu  ▂▃▂▅▇▅▃', 'mem  41 %', 'ssh  ▲ slow?', 'liblzma 5.6.0', 'debian sid', 'valgrind: errors', 'profile.svg'][i], 20, 34 + i * 42, 26, i === 4 || i === 7 ? '#ffb02e' : '#7a8498'); });
    const bad = kind === 'timer' || (name === 'login' && kk > 0.4); HSCRL.color.set(bad ? 0xff5060 : 0x7ab8ff); HSCRL.intensity = bad ? 6 : 4;
    if (name === 'lucky') { HLAMPL.intensity = 1.5; rim.color.set(0xffc890); rim.intensity = 0.8; key.intensity = 0.7; amb.color.set(0xd8d0ff); amb.intensity = 0.55; HWIN.children[0].material.color.setRGB(1.3, 1.1, 1.2); } else HWIN.children[0].material.color.setScalar(0.9);
    at(ANDRES, 0, 0, -0.32, Math.PI);
    const typing = name === 'march' || name === 'bench' || name === 'login';
    if (typing) pose(ANDRES, { t, sit: true, expr: name === 'login' && kk > 0.5 ? 'worry' : 'focus', look: [0.15, -0.05], nod: 0.05, turn: 0.12, armL: [-0.95 + 0.07 * Math.sin(t * 12), -0.12], elL: 1.3, armR: [-0.95 + 0.07 * Math.sin(t * 14 + 1), 0.12], elR: 1.3 + 0.08 * Math.sin(t * 19), lean: 0.1 });
    if (name === 'hookTimer' || name === 'lean' || name === 'halfsec') { const lk = name === 'lean' ? E('back.out(1.6)', clamp((p - 0.15) / 0.4)) - 0.25 * (1 - clamp(p / 0.15)) * clamp(p * 20) : name === 'halfsec' ? E('back.out(2)', clamp((local - 0.5) / 0.3)) : E('back.out(1.6)', clamp((local - 0.4) / 0.5));
      pose(ANDRES, { t, sit: true, expr: lk > 0.5 ? 'shock' : 'focus', look: name === 'halfsec' ? [lerp(0.2, 0.25, lk), lerp(0, -0.05, lk)] : [0.2, 0.0], turn: 0.15, nod: -0.05, lean: 0.08 + 0.22 * lk, armL: [-1.0, -0.15], elL: 1.4, armR: name === 'halfsec' ? [-1.5, 0.25] : [-1.0, 0.15], elR: name === 'halfsec' ? 2.0 : 1.4, tilt: name === 'lean' ? 0.08 * lk : 0, squash: name === 'halfsec' ? 0.04 * hit(local, 0.5, 0.3) : 0.03 * hit(local, 0.45, 0.3) }); if (name === 'hookTimer') SHK = 0.0015 + 0.006 * hit(local, 0.45, 0.3); }
    if (name === 'shrug') { const ig = t - (WT('ignore') || S0('shrug') + 0.8) + 0.15, back = E('back.out(1.8)', clamp(ig / 0.25)), stop = E('power2.out', clamp((p - 0.1) / 0.35));
      pose(ANDRES, { t, sit: true, expr: back > 0.3 ? 'focus' : 'calm', look: back > 0.3 ? [0.1, 0] : [0.6, 0.3], turn: lerp(0.65 * stop, 0.1, back), lean: lerp(-0.12 * stop, 0.18, back), armR: [lerp(-0.4, -1.25, stop) + 0.25 * back, lerp(0.1, 0.55, stop) - 0.4 * back], elR: lerp(0.5, 0.4, stop), armL: [-0.95, -0.12], elL: 1.3 }); }
    if (name === 'warn') { const w0 = WT('warns') || S0('warn') + 0.5, a = t - w0;
      pose(ANDRES, { t, sit: true, expr: a > 0.1 ? 'smirk' : 'focus', look: a > 0.1 ? [-0.1, 0.1] : [0.1, -0.05], turn: 0.1, lean: 0.12 - 0.12 * clamp(a / 0.4), armR: [lerp(-1.05, -1.25, hit(t, w0 - 0.12, 0.2)), 0.12], elR: 1.2, armL: [-0.95, -0.12], elL: 1.3 });
      HMAIL.visible = a > 0; if (a > 0) { const u = E('power2.in', clamp(a / 1.1)); HMAIL.position.set(lerp(-0.15, 1.2, u), lerp(1.25, 1.9, u) + 0.25 * Math.sin(u * Math.PI), lerp(-1.25, -2.1, u)); HMAIL.rotation.set(0.3 * u, 0.4 + u * 4, 0.2 * Math.sin(a * 9)); HMAIL.scale.setScalar(lerp(1.6, 0.6, u)); } } else HMAIL.visible = false;
    if (name === 'lucky') { const rel = E('power2.inOut', clamp((p - 0.1) / 0.45));
      pose(ANDRES, { t, sit: true, expr: p > 0.45 ? 'happy' : 'calm', look: [0.25 * rel, 0.35 * rel], nod: -0.2 * rel, turn: 0.2, lean: lerp(0.1, -0.2, rel), armL: [lerp(-0.95, -2.75, rel), lerp(-0.12, -0.55, rel)], elL: lerp(1.3, 2.2, rel), armR: [lerp(-0.95, -2.75, rel), lerp(0.12, 0.55, rel)], elR: lerp(1.3, 2.2, rel) }); }
    if (name === 'hookTimer') hud('timer', { top: 'LOGIN TIME TODAY', n: '0.807 s', col: REDC, bar: 1 }, 1.2, 0, 0.6, 0.6, E('back.out(1.6)', clamp(local / 0.25)));
    if (name === 'halfsec') hud('timer', { top: 'ONE TINY DELAY', n: '+0.5 s', col: '#ffd24a' }, 1.2, 0, 0.6, 0.52, E('back.out(1.6)', clamp((local - 0.2) / 0.25)));
  }

  // ================= STACK =================
  if (sh.set === 'stack') { scene.background = new THREE.Color(name === 'hookKey' || name === 'endLoop' ? 0x10163a : 0x050812); scene.fog = new THREE.Fog(0x050812, 14, 52); stars.visible = true;
    amb.color.set(0x9aa8e8); amb.intensity = 0.8; key.color.set(0xc8d4ff); key.intensity = 1.3; keyFrom(5, 10, 8, 0, 1, -1); rim.color.set(0x6a8aff); rim.intensity = 1.4; rim.position.set(-6, 6, -8); STKL.intensity = 8; REDWASH.intensity = 0; XZL.intensity = 0; KEYL.intensity = 0;
    racksUpd(t); let redAll = 0; RACKS.forEach(g => { const r = infect(name, local, p, g.position.x, g.position.z); redAll += r; const w = 0.5 + 0.5 * Math.sin(t * 3 + g.position.x); g.led.setRGB(lerp(0.45, 2.6, r), lerp(1.5, 0.25, r), lerp(1.2 + 0.2 * w, 0.3, r)); });
    redAll /= RACKS.length; REDWASH.intensity = 30 * redAll; REDWASH.position.set(name === 'spread' ? 6 : 0, 3, -9);
    const hook = name === 'hookKey' || name === 'endLoop'; BIGKEY.visible = KEYHALO.visible = hook; HOOD.g.visible = false; CRANE.visible = PROP.visible = false; XZ.visible = true; XZ.position.set(1.66, 1.16, 0.55); XZ.rotation.set(0, 0, 0); XZDOOR.rotation.y = 0; XZIN.visible = true;
    XZSPOT.visible = XZRING.visible = name === 'brick' || name === 'tower'; XZRING.material.color.setRGB(2.2, 1.7, 0.6).multiplyScalar(0.7 + 0.3 * Math.sin(t * 6));
    if (hook) { own(HOOD, 'stack'); const st = name === 'hookKey' ? (WT('stopped') || 1.6) : 1e9, a = t - st, frz = a > 0;
      BIGKEY.position.set(1.55, 2.6 + 0.06 * Math.sin(t * 2), 2.2); BIGKEY.rotation.set(0.0, 0.62 + (frz ? 0 : 0.12 * Math.sin(t * 0.8)), -Math.PI / 2 + 0.12 * Math.sin(t * 1.3)); KEYL.position.set(0.6, 3.4, 2.8); KEYL.intensity = frz ? 14 * (0.5 + 0.5 * Math.sin(a * 20)) : 14;
      KEYL.color.set(frz ? 0xff3040 : 0xffc060); BIGKEY.mat.color.setRGB(...(frz ? [2.2, 0.3, 0.3] : [1.9, 1.45, 0.45])); KEYHALO.position.set(0.95, 2.6, 1.9); KEYHALO.lookAt(camera.position); KEYHALO.scale.setScalar(1 + 0.05 * Math.sin(t * 3) + (frz ? 0.6 * (1 - Math.exp(-a * 5)) : 0)); KEYHALO.material.color.setRGB(...(frz ? [2.4, 0.3, 0.35] : [2.2, 1.6, 0.5])).multiplyScalar(frz ? Math.max(0, 1 - a * 0.8) : 0.9);
      const reach = name === 'endLoop' ? 1 : E('power2.out', clamp(local / 1.4)), rec = frz ? E('back.out(2)', clamp(a / 0.3)) : 0;
      at(HOOD, 3.0, 0, 3.75, -2.0); rim.color.set(0xffb050); rim.intensity = 2.0; rim.position.set(-3, 5, -4); pose(HOOD, { t, expr: 'calm', look: [0, 0.5], nod: -0.35, turn: 0.1, lean: lerp(0.02, 0.12, reach) - 0.12 * rec, armR: [lerp(-0.6, -2.35, reach) + 0.5 * rec, 0.2], elR: lerp(0.8, 0.15, reach) + 0.6 * rec, armL: [-0.3, -0.15], elL: 0.5, grip: [0, lerp(0.2, 0.6, reach)], squash: 0.03 * hit(t, st, 0.3) });
      HOOD.voidEyes.material.color.setRGB(2.6, 0.2, 0.3).multiplyScalar(0.7 + 0.3 * Math.sin(t * 4));
      if (frz) { SHK = 0.0015 + 0.014 * hit(t, st, 0.35); window.REDV = 0.25 * hit(t, st, 0.4); stamp('STOPPED', REDC, 1.2, 0, -0.08, 0.62, a / 0.18); }
      const n = Math.min(0.5, 0.5 * clamp(t / 1.05)); if (name === 'hookKey' && t > 0.8) hud('timer', { top: 'THE DELAY THAT SAVED IT', n: n.toFixed(3) + ' s', col: n >= 0.5 ? REDC : '#ffd24a', bar: n / 0.5 }, 1.2, 0, 0.6 - (frz ? 0.15 : 0) * 0, 0.62, E('back.out(1.6)', clamp((t - 0.8) / 0.3)), HUD);
    }
    if (name === 'tower') { XZRING.visible = p > 0.5; }
    if (name === 'brick') { XZL.intensity = 0; SHK = 0.001; const pk = E('back.out(2)', clamp((t - (WT('tiny') || S0('brick') + 0.4)) / 0.3)); XZ.scale.set(1, 1 - 0.08 * hit(t, WT('tiny') || 0, 0.3), 1); stamp('TINY · FREE · EVERYWHERE', '#ffc83a', 1.2, 0, 0.62, 0.7, pk, 'rgba(20,14,4,0.9)'); }
    if (name === 'servers') { STKL.intensity = 10; }
    if (name === 'backdoor' || name === 'doorOpen') { const op = name === 'doorOpen' ? E('back.out(1.4)', clamp((local - 0.15) / 0.6)) : 0.05 * Math.max(0, Math.sin(t * 7)) * clamp((p - 0.5) / 0.3); XZDOOR.rotation.y = -1.9 * op; XZL.position.set(1.66, 1.08, 0.0); XZL.intensity = 2 + 18 * op;
      XZIN.material.color.setRGB(2.6, 0.2, 0.25).multiplyScalar(0.6 + 0.4 * Math.sin(t * 9)); amb.intensity = 0.55; STKL.intensity = 3; if (name === 'doorOpen') { SHK = 0.0015 + 0.008 * hit(local, 0.2, 0.3); window.REDV = 0.15 * op; stamp('BACKDOOR', REDC, 1.2, 0, 0.6, 0.55, (local - 0.45) / 0.2); } }
    if (name === 'spread' || name === 'nextStop') { STKL.intensity = 4; amb.intensity = 0.6; if (name === 'spread') stamp('TEST VERSIONS: INFECTED', REDC, 1.2, 0, 0.62, 0.74, (local - 0.3) / 0.2); if (name === 'nextStop') { const st2 = WT('millions', 1) || S0('nextStop') + 1; stamp('NEXT: MILLIONS OF SERVERS', REDC, 1.2, 0, 0.62, 0.8, (t - st2) / 0.2); SHK = 0.0015 + 0.004 * redAll; } }
    if (name === 'ripout') { const u = E('power3.in', clamp((p - 0.25) / 0.45)), v = E('back.out(1.5)', clamp((p - 0.62) / 0.3)); CRANE.visible = true; const sl = E('power2.inOut', clamp((p - 0.1) / 0.25)), dz = 1.05 * sl; XZ.position.set(1.66, lerp(1.16, 5.3, u), 0.55 + dz); XZ.rotation.z = 0.5 * u; CRANE.position.set(1.66, XZ.position.y + 0.22, -0.65 + dz);
      XZ.visible = true; XZL.intensity = 10 * (1 - u); PROP.visible = v > 0; PROP.position.set(lerp(4.0, 1.66, v), 1.16, -0.65); BLK[2].position.y = 1.32 + 0.4 - 0.05 * (u > 0.1 && v < 0.5 ? 1 : 0); SHK = 0.0015 + 0.008 * hit(p, 0.62, 0.15) + 0.006 * hit(p, 0.3, 0.2);
      stamp('REMOVED', GRN, 1.2, 0, 0.62, 0.5, (p - 0.75) / 0.08, 'rgba(4,16,8,0.9)'); } else { BLK[2].position.y = 1.32 + 0.4; }
    if (name === 'safe') { XZ.visible = false; PROP.visible = true; PROP.position.set(1.66, 1.16, -0.65); stamp('JUST IN TIME', GRN, 1.2, 0, 0.62, 0.6, (local - 0.25) / 0.2, 'rgba(4,16,8,0.9)'); }
  }

  // ================= ATTIC (2021) =================
  if (sh.set === 'attic') { scene.background = new THREE.Color(0x1a1420); own(LASSE, 'attic');
    amb.color.set(0xffe8d8); amb.intensity = 0.8; key.color.set(0xffd8b0); key.intensity = 1.3; keyFrom(-2, 5, 3, 0, 1, -1.5); rim.color.set(0x8a9aff); rim.intensity = 1.1; rim.position.set(-3, 4, -5); ALAMPL.intensity = 6;
    at(LASSE, 0, 0, -1.5, 0); HOOD.g.visible = false; AFLY.forEach(e => { e.visible = false; }); PUSHC.forEach(m => { m.visible = false; }); AKEYS.visible = false;
    const nPile = name === 'rewind' || name === 'alone' || name === 'knock' ? (name === 'knock' && p > 0.75 ? 1 : 0) : name === 'fixes' ? 1 + Math.floor(13 * clamp(p / 0.85)) : 14; APILE.forEach((e, i) => { e.visible = i < nPile; });
    const lk = name === 'fixes' ? 'patches' : name === 'push' || name === 'quote' ? 'angry' : name === 'knock' ? 'patches' : 'quiet'; const nn = name === 'fixes' ? Math.floor(1 + 7 * p) : 1; ALAP.scr.redraw(lk + nn, (c, W, H) => atticDraw(c, W, H, lk, nn));
    ACAT.rotation.y = 0.3 * Math.sin(t * 0.4); ACAT.children[1].rotation.y = 0.3 * Math.sin(t * 0.9);
    if (name === 'rewind' || name === 'alone' || name === 'knock') { const yawn = name === 'alone' ? E('power2.inOut', clamp((p - 0.15) / 0.3)) * (1 - E('power2.inOut', clamp((p - 0.7) / 0.25))) : 0;
      pose(LASSE, { t, sit: true, expr: name === 'alone' ? (yawn > 0.4 ? 'sad' : 'calm') : name === 'knock' && p > 0.6 ? 'happy' : 'focus', look: name === 'knock' ? [lerp(0, -0.6, clamp(p * 2)), 0.1] : [0, -0.45], turn: name === 'knock' ? lerp(0, -0.5, E('power2.out', clamp(p * 2))) : 0, nod: name === 'alone' ? 0.25 - 0.4 * yawn : 0.3,
        armL: name === 'alone' ? [lerp(-0.95, -2.3, yawn), lerp(-0.12, -0.2, yawn)] : [-0.95 + 0.07 * Math.sin(t * 11), -0.12], elL: name === 'alone' ? lerp(1.25, 2.3, yawn) : 1.25, armR: [-0.95 + 0.07 * Math.sin(t * 13 + 1), 0.12], elR: 1.25 + 0.1 * Math.sin(t * 17), lean: 0.08 }); }
    if (name === 'knock') { const e = AFLY[0], u = E('power2.out', clamp((p - 0.05) / 0.7)); e.visible = u < 1; e.position.set(lerp(-1.25, 0.48, u), lerp(1.55, 0.95, u) + 0.35 * Math.sin(u * Math.PI), lerp(-2.3, -1.1, u)); e.rotation.set(-Math.PI / 2 * u, u * 6, 0.3 * Math.sin(t * 8)); e.scale.setScalar(lerp(1.4, 1, u)); }
    if (name === 'fixes') { AFLY.forEach((e, i) => { const u = clamp((p * 3.2 - i * 0.45) % 1); if (p * 3.2 - i * 0.45 < 0 || p > 0.92) return; e.visible = true; e.position.set(lerp(-1.25, 0.48, E('power2.out', u)), lerp(1.55, 0.95, u) + 0.3 * Math.sin(u * Math.PI), lerp(-2.3, -1.1, u)); e.rotation.set(-1.5 * u, u * 5 + i, 0); });
      pose(LASSE, { t, sit: true, expr: 'happy', look: [0.35, 0.05], turn: 0.25, nod: -0.05, armL: [-0.95 + 0.07 * Math.sin(t * 11), -0.12], elL: 1.25, armR: [lerp(-0.95, -1.9, E('back.out(2)', clamp((p - 0.55) / 0.2))), 0.3], elR: 1.5, lean: 0.02 }); }
    if (name === 'push' || name === 'quote') { const q = name === 'quote';
      PUSHC.forEach((m, i) => { const a0 = t - (S0('push') + i * 0.32); if (a0 < 0 || q) return; m.visible = true; const ang = i * 1.3 + 0.8 + 0.12 * a0, R = lerp(1.6, 0.85, E('expo.out', clamp(a0 / 0.5)));
        m.position.set(Math.cos(ang) * R * 0.9, 1.25 + 0.55 * Math.sin(i * 2.3) + 0.05 * Math.sin(t * 3 + i), -1.5 + Math.sin(ang) * R * 0.5 + 0.35); m.lookAt(camera.position); m.scale.setScalar(E('back.out(2)', clamp(a0 / 0.25)) * (q ? 0.8 : 1)); });
      const sh2 = q ? 1 : E('power2.out', clamp(p / 0.5)); pose(LASSE, { t, sit: true, expr: q ? 'sad' : 'worry', look: q ? [0, -0.4] : [0.4 * Math.sin(t * 3), 0.1], nod: q ? 0.35 : 0, lean: -0.12 * sh2 + (q ? 0.25 : 0), armL: q ? [-2.2, -0.45] : [lerp(-0.95, -1.4, sh2), -0.25], elL: q ? 2.4 : 1.6, armR: q ? [-2.2, 0.45] : [lerp(-0.95, -1.4, sh2), 0.25], elR: q ? 2.4 : 1.6, sweat: q });
      if (q) hud('quote', { lines: ['Progress will not happen', 'until there is', 'new maintainer.'], by: '— another account, June 2022' }, 1.2, 0, 0.68, 0.72, E('back.out(1.6)', clamp((t - (WT('progress') || S0('quote')) + 0.1) / 0.3))); }
    if (name === 'handover') { own(HOOD, 'attic'); const ent = E('power2.out', clamp(p / 0.35)), give = E('back.out(1.4)', clamp((p - 0.3) / 0.3)), tk = clamp((p - 0.62) / 0.15), away = E('power2.in', clamp((p - 0.8) / 0.2));
      at(HOOD, lerp(2.4, 1.15, ent) + 0.6 * away, 0, lerp(0.7, -1.05, ent), lerp(-1.6, -2.0, ent)); pose(HOOD, { t, walk: ent < 1 || away > 0 ? t * 8 : undefined, expr: 'calm', look: [0, -0.1], armL: [lerp(-0.2, -1.25, give), -0.15], elL: lerp(0.3, 0.5, give), armR: [-0.2, 0.15], grip: [tk, 0] });
      at(LASSE, 0, 0, -1.5, lerp(0, 0.7, give)); pose(LASSE, { t, sit: true, expr: give > 0.5 ? 'happy' : 'calm', look: [0.1, 0.2], turn: 0.2, armR: [lerp(-0.95, -1.4, give), lerp(0.12, 0.1, give)], elR: lerp(1.25, 0.35, give), armL: [-0.95, -0.12], elL: 1.25, grip: [0, 1 - tk] });
      AKEYS.visible = true; const A = wpos(LASSE.hands[1]), B = wpos(HOOD.hands[0]); const tk2 = E('power2.inOut', tk); AKEYS.position.set(lerp(A.x, B.x, tk2), lerp(A.y, B.y, tk2) - 0.06, lerp(A.z, B.z, tk2)); AKEYS.rotation.set(0.3, t * 2, 0.2 * Math.sin(t * 6)); AKEYS.scale.setScalar(1.6);
      rim.color.set(0xff3048); rim.intensity = 2.2; rim.position.set(2, 3, -3); HOOD.voidEyes.material.color.setRGB(2.6, 0.2, 0.3); stamp('MAINTAINER ACCESS', REDC, 1.2, 0, 0.62, 0.62, (p - 0.72) / 0.06); }
  }

  // ================= LAIR =================
  if (sh.set === 'lair') { scene.background = new THREE.Color(0x0a0810); own(HOOD, 'lair');
    amb.color.set(0xc8a8e8); amb.intensity = 0.55; key.color.set(0xa890ff); key.intensity = 0.8; keyFrom(-3, 5, 4, 0, 1, -1); rim.color.set(0xff3048); rim.intensity = 2.0; rim.position.set(3, 3, -4); LSCRL.intensity = 6;
    const red = name === 'grin', off = name === 'empty' || name === 'vanish' && p > 0.5; LMONS.forEach((m, i) => m.scr.redraw((red ? 'r' : off ? 'o' : 'c') + i, (c, W, H) => lairDraw(c, W, H, i, red ? 'red' : off ? 'off' : 'chat'))); LSCRL.color.set(red ? 0xff2030 : 0x8a50ff); LSCRL.intensity = off ? 1.5 : red ? 9 : 5;
    MASKS.forEach((g, i) => { const on = name === 'accounts' ? clamp((t - S0('accounts') - 0.15 - i * 0.22) / 0.15) : name === 'stranger' ? (i === 0 ? 1 : 0.2) : name === 'vanish' || name === 'empty' ? 0.15 : 0.5; g.sp.intensity = 5 * on; g.tag.material.opacity = 0.25 + 0.75 * on;
      const fall = name === 'vanish' ? E('power2.in', clamp((p - 0.35 - i * 0.06) / 0.4)) : name === 'empty' ? 1 : 0; g.mk.position.y = -1.4 * fall * (i % 2 ? 1 : 0.0); g.mk.rotation.z = fall * (i % 2 ? 1.2 : 0) + (name === 'empty' ? 0.15 * Math.sin(t * 1.5 + i) : 0); g.mk.rotation.x = name === 'accounts' ? 0.1 * Math.sin(t * 2 + i) * on : 0; });
    PILE.visible = false; LKEYS.visible = false; VSH.upd(-1);
    if (name !== 'empty') { const van = name === 'vanish' ? E('power2.in', clamp((p - 0.1) / 0.45)) : 0; at(HOOD, 0.4, 0, 0.0, Math.PI + (name === 'stranger' ? lerp(0, 0.5, E('back.out(1.6)', clamp((p - 0.25) / 0.3))) : name === 'grin' ? 0.35 : name === 'vanish' ? 0.45 * (1 - clamp((p - 0.2) / 0.2)) : 0)); HOOD.g.scale.set(1 + 0.2 * van, 1 - 0.95 * van, 1 + 0.2 * van); HOOD.g.visible = van < 0.97;
      const rise = name === 'grin' ? E('back.out(1.8)', clamp((t - S0('grin') - 0.2) / 0.35)) : 0;
      pose(HOOD, { t, sit: true, expr: 'calm', look: [0, name === 'grin' ? 0.2 : 0], turn: name === 'stranger' ? lerp(0, 0.45, E('back.out(1.6)', clamp((p - 0.25) / 0.3))) : 0, nod: name === 'grin' ? -0.1 : 0.1,
        armL: name === 'accounts' ? [-0.95 + 0.07 * Math.sin(t * 13), -0.12] : [-0.95, -0.12], elL: 1.3, armR: name === 'grin' ? [lerp(-0.95, -2.4, rise), 0.25] : [-0.95 + (name === 'accounts' ? 0.07 * Math.sin(t * 11) : 0), 0.12], elR: name === 'grin' ? lerp(1.3, 0.6, rise) : 1.3 });
      HOOD.voidEyes.material.color.setRGB(2.6, 0.2, 0.3).multiplyScalar(name === 'stranger' ? 0.3 + 0.7 * clamp((p - 0.4) / 0.2) : name === 'vanish' ? 1 - van : 0.9);
      if (name === 'grin') { LKEYS.visible = true; const hp = wpos(HOOD.hands[1]); LKEYS.position.set(hp.x, hp.y - 0.08, hp.z); LKEYS.rotation.set(0.2, t * 1.5, 0.3 * Math.sin(t * 5)); LKEYS.scale.setScalar(1.8); SHK = 0.0015 + 0.005 * hit(t, S0('grin') + 0.45, 0.3); }
      if (name === 'stranger') { stamp('@jiatan', LIME, 1.2, 0, 0.62, 0.45, (t - (WT('jia') || S0('stranger') + 0.3)) / 0.2, 'rgba(8,14,4,0.92)'); }
      if (name === 'vanish') { PILE.visible = van > 0.6; PILE.position.set(0.4, 0.45, 0.05); PILE.scale.setScalar(clamp((van - 0.6) / 0.3)); window.REDV = 0.12 * hit(t, PT('vanish', 0.35), 0.3); VSH.upd(t - PT('vanish', 0.3), 1); } }
    else { HOOD.g.visible = false; PILE.visible = true; PILE.position.set(0.4, 0.45, 0.05); PILE.scale.setScalar(1); stamp('WHO?', '#ffffff', 1.2, 0, 0.62, 0.4, (t - (WT('nobody', 1) || S0('empty') + 0.1)) / 0.2, 'rgba(10,8,16,0.9)'); }
  }

  // ================= VAULT (+ the code shaft at x = 40) =================
  if (sh.set === 'vault') { scene.background = new THREE.Color(0x0a0c14); own(HOOD, 'vault'); HOOD.g.visible = false; VKEY.visible = false; BADC.visible = false;
    amb.color.set(0xd8e0ff); amb.intensity = 0.85; key.color.set(0xe8f0ff); key.intensity = 1.4; keyFrom(2, 8, 3, 0, 1, -3); rim.color.set(0x7a9aff); rim.intensity = 1.0; VDL.intensity = 0; VREDL.intensity = 0; DIGL.intensity = 0;
    if (name === 'dig') { scene.background = new THREE.Color(0x020604); amb.intensity = 0.4; RAIN.upd(t, 2.2); RAINR.upd(t + 3, 2.6); DIGL.intensity = 30 * clamp((p - 0.6) / 0.3); DIGBRICK.rotation.y = 0.3 * Math.sin(t); RAIN.visible = RAINR.visible = true; window.FLASHV = 0.18 * hit(p, 0.97, 0.05); }
    else { RAIN.visible = RAINR.visible = false; }
    if (name === 'hide' || name === 'shelf') { BADC.visible = true; BADC.rotation.set(0, Math.PI / 2, 0); const push = name === 'hide' ? E('power2.inOut', clamp((p - 0.35) / 0.45)) : 1; BADC.position.set(lerp(-0.62, -1.4, push), lerp(1.08, 0.98, push), -1.33);
      BADGLOW.material.color.setRGB(2.6, 0.2, 0.25).multiplyScalar(name === 'shelf' ? 0.5 + 0.5 * Math.sin(t * 5) : 1); BADL.intensity = name === 'shelf' ? 1.5 : 4 * (1 - 0.6 * push);
      if (name === 'hide') { HOOD.g.visible = true; const st = E('power2.out', clamp(p / 0.35)); at(HOOD, lerp(0.4, -0.3, st) - 0.2 * push, 0, -1.33, -Math.PI / 2); pose(HOOD, { t, walk: st < 1 ? t * 8 : undefined, expr: 'calm', look: [0, -0.3], nod: 0.2, lean: 0.12 * push, armL: [lerp(-1.1, -1.35, push), -0.32], elL: lerp(0.9, 0.3, push), armR: [lerp(-1.1, -1.35, push), 0.32], elR: lerp(0.9, 0.3, push) });
        HOOD.voidEyes.material.color.setRGB(2.6, 0.2, 0.3); VREDL.position.set(-0.8, 1.5, -1.0); VREDL.intensity = 4; } }
    if (name === 'lock' || name === 'onlyKey') { VDL.intensity = 8; VDOOR.wheel.rotation.z = name === 'lock' ? 0.15 * Math.sin(t * 0.8) : 0; KEYHOLE.children.forEach(m => m.material.color.setRGB(2.6, 1.9, 0.6).multiplyScalar(0.7 + 0.3 * Math.sin(t * 5))); amb.intensity = 0.6;
      if (name === 'onlyKey') { HOOD.g.visible = true; at(HOOD, 0.35, 0, -13.4, Math.PI - 0.3); const up = E('back.out(1.6)', clamp((t - (WT('only') || S0('onlyKey') + 0.2)) / 0.4));
        pose(HOOD, { t, expr: 'calm', look: [0, 0], nod: 0.1, armR: [lerp(-0.4, -1.55, up), 0.35], elR: lerp(0.4, 0.5, up), armL: [-0.2, -0.15], grip: [0, 0.4] }); VKEY.visible = true; if (VKEY.parent !== HOOD.hands[1]) HOOD.hands[1].add(VKEY); VKEY.position.set(0, -0.1, 0.05); VKEY.rotation.set(0, 0, Math.PI + 0.2 * Math.sin(t * 2)); VKEY.scale.setScalar(0.62);
        VKEY.mat.color.setRGB(2.6, 1.9, 0.6).multiplyScalar(1 + 0.6 * hit(t, (WT('key', 1) || 0), 0.4)); HOOD.voidEyes.material.color.setRGB(2.6, 0.2, 0.3); window.FLASHV = 0.12 * hit(t, WT('key', 1) || 0, 0.25); } }
  }

  // ================= ROOM (today) =================
  if (sh.set === 'room') { scene.background = new THREE.Color(0x0c0c24); own(YOU, 'room'); amb.color.set(0xd8d0ff); amb.intensity = 0.8; keyFrom(2, 7, 6, 0, 1.2, -1); key.intensity = 1.1; rim.color.set(0xb07aff); rim.intensity = 1.5; RLEDL.intensity = 6;
    RLAP.scr.redraw('r' + Math.floor(t * 10), (c, W, H) => roomDraw(c, W, H, t * 1.3));
    const q2 = name === 'youQ2', spinK = name === 'youQ' ? E('back.out(1.4)', clamp((p - 0.45) / 0.4)) : 1;
    at(YOU, 0.2, 0, -0.62, Math.PI + spinK * 2.6); const yy = spring(Math.max(0, t - WT('yes') + 0.05), 2.0, 0.45), nn = spring(Math.max(0, t - WT('no') + 0.05), 2.0, 0.45), tn = q2 ? 0.45 * yy - 0.9 * nn : 0;
    pose(YOU, { t, sit: true, expr: q2 ? (nn > 0.3 ? 'smirk' : 'focus') : spinK > 0.5 ? 'focus' : 'calm', look: q2 ? [-tn * 1.1, 0.15] : spinK > 0.5 ? [0, 0.1] : [0, -0.3], turn: -tn * 0.8 + (q2 ? 0 : 0.1), nod: spinK > 0.5 ? -0.05 : 0.2, tilt: 0.12 * Math.sin(t * 1.3) * (q2 ? 1 : 0),
      armL: spinK > 0.5 ? [-0.5, -0.2] : [-0.95 + 0.06 * Math.sin(t * 12), -0.12], elL: spinK > 0.5 ? 1.0 : 1.3, armR: spinK > 0.5 ? [-0.55, 0.2] : [-0.95 + 0.06 * Math.sin(t * 13), 0.12], elR: spinK > 0.5 ? 1.0 : 1.3 });
    BYES.visible = BNO.visible = false;
    if (q2) { pop(BYES, (t - WT('yes') + 0.05) / 0.2, 1); BYES.position.set(-0.12, 1.95, -0.55); pop(BNO, (t - WT('no') + 0.05) / 0.2, 1); BNO.position.set(0.56, 1.95, -0.55); POST.push(() => { BYES.lookAt(camera.position); BNO.lookAt(camera.position); BYES.rotateZ(0.08); BNO.rotateZ(-0.08); }); }
    if (name === 'youQ' && p > 0.1) hud('timer', { top: 'WOULD YOU NOTICE?', n: '0.5 s', col: '#ffd24a' }, 1.2, 0, 0.6, 0.5, E('back.out(1.6)', clamp((p - 0.1) / 0.15)));
  }

  C[0] += Math.sin(t * 1.7) * 0.006 + Math.sin(t * 37) * SHK; C[1] += Math.sin(t * 2.3 + 1) * 0.006 + Math.cos(t * 41) * SHK;
  camera.position.set(...C); camera.lookAt(L[0] + Math.sin(t * 37) * SHK * 0.5, L[1], L[2]); camera.updateProjectionMatrix();
  POST.forEach(f => f());
  SHOOT(t, S, L, { ...GRADE[sh.set] });
}
window.FILM = { render }; window.HUDDRAW = hudDraw;
window.FILM_READY = true;
