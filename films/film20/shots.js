// ---------- shots ----------
await landDots(); { const GM = dotMapTex([-180, 180], [-90, 90], 2048, 1024, { step: 9, col: '#4a7ad8', bg: '#071228' }); GSPH.material.map = GM.T.t; GSPH.material.needsUpdate = true; }
const GRADE = { tokyo: { warm: -0.03, bloom: 1.0, sat: 1.08, contrast: 0.42, vignette: 0.45 }, vault: { warm: 0.04, bloom: 1.1, sat: 1.15, contrast: 0.45, air: 0 }, dorm: { warm: 0.06, bloom: 0.85, sat: 1.12 },
  office: { warm: 0.02, bloom: 0.85, sat: 1.06, contrast: 0.42 }, globe: { bloom: 1.1, sat: 1.15, air: 0, contrast: 0.4 }, plane: { warm: 0.02, bloom: 0.9, sat: 1.05 }, press: { warm: 0.0, bloom: 1.0, sat: 1.0, contrast: 0.42 }, room: { bloom: 0.9, sat: 1.15, warm: 0.02 } };
const SX = 40, LX = 70, PX = 40;
const S = {
  hookSign: { set: 'tokyo', ease: 'out', c0: [1.05, 1.5, 5.4], c1: [0.8, 1.42, 4.3], l0: [0.25, 1.62, -1.2], l1: [0.25, 1.55, -1.2], fov: 44 },
  hookVault: { set: 'vault', antic: 0.08, c0: [4.0, 3.6, 6.6], c1: [2.6, 2.4, 4.6], l0: [0.4, 0.7, -1.6], l1: [0.4, 0.6, -2.0], fov: 54 },
  hookFloor: { set: 'office', antic: 0.08, c0: [0.6, 5.2, 8.5], c1: [1.2, 1.7, 3.9], l0: [0, 2.0, -5], l1: [0.1, 1.45, -0.5], fov: 50 },
  cards: { set: 'dorm', ease: 'sine', c0: [1.9, 1.8, 2.7], c1: [0.9, 1.45, 1.8], l0: [-0.3, 1.35, 0.4], l1: [-0.2, 1.3, 0.3], fov: 54 },
  cardsClose: { set: 'dorm', antic: 0.05, look: { insert: 1, near: 1.0 }, c0: [0.95, 1.12, 1.45], c1: [0.78, 1.04, 1.22], l0: [0.4, 0.84, 0.72], l1: [0.4, 0.84, 0.7], fov: 44 },
  dorm: { set: 'dorm', antic: 0.05, c0: [1.7, 1.55, 2.6], c1: [2.5, 1.75, 3.4], l0: [-0.1, 1.15, 0.1], l1: [-0.1, 1.15, 0.1], fov: 50 },
  dormScreen: { set: 'dorm', antic: 0.05, look: { insert: 1 }, c0: [0.28, 1.36, -0.28], c1: [0.12, 1.28, -0.02], l0: [-0.48, 1.16, 0.67], l1: [-0.48, 1.16, 0.67], fov: 54 },
  nameCard: { set: 'dorm', ease: 'drift', c0: [-1.3, 1.85, 2.3], c1: [-1.0, 1.78, 2.0], l0: [0.1, 1.15, -0.1], l1: [0.1, 1.15, -0.1], fov: 50 },
  nameGox: { set: 'dorm', antic: 0.08, c0: [0.75, 1.42, 1.6], c1: [0.55, 1.4, 1.3], l0: [-0.05, 1.35, -0.1], l1: [-0.05, 1.38, -0.1], fov: 46 },
  swap: { set: 'dorm', antic: 0.06, look: { insert: 1 }, c0: [0.2, 1.26, -0.12], c1: [0.08, 1.22, 0.0], l0: [-0.45, 1.16, 0.67], l1: [-0.45, 1.16, 0.67], fov: 54 },
  coinBorn: { set: 'dorm', ease: 'reveal', c0: [0.4, 0.95, 2.1], c1: [1.1, 1.05, 1.6], l0: [-0.1, 1.45, 0.45], l1: [-0.1, 1.6, 0.45], fov: 50 },
  sell: { set: 'dorm', antic: 0.06, c0: [2.8, 1.6, 2.8], c1: [2.3, 1.7, 2.4], l0: [0.3, 1.45, -0.6], l1: [0.6, 1.65, -1.2], fov: 56 },
  tokyo: { set: 'tokyo', ease: 'drift', c0: [-1.0, 1.6, 7.6], c1: [-0.2, 1.7, 6.4], l0: [-1.6, 1.8, -0.5], l1: [-0.6, 1.9, -1.2], fov: 50 },
  floor: { set: 'office', antic: 0.05, c0: [-5.2, 1.9, 4.6], c1: [-2.8, 1.7, 3.9], l0: [0, 1.35, -1.2], l1: [0.4, 1.35, -1.4], fov: 54 },
  globe: { set: 'globe', ease: 'out', c0: [0.4, 2.6, 11], c1: [0, 1.4, 7.8], l0: [0, 0.2, 0], l1: [0, 0.4, 0], fov: 50, look: { aperture: 0 } },
  vaultCalm: { set: 'vault', ease: 'drift', c0: [5.2, 1.9, -6.0], c1: [3.2, 1.1, -4.8], l0: [0.3, 1.0, -1.6], l1: [0.55, 0.55, -2.7], fov: 50 },
  server: { set: 'office', ease: 'drift', c0: [SX + 0.25, 1.5, 5.2], c1: [SX + 0.1, 1.35, 1.4], l0: [SX, 1.2, -4.4], l1: [SX, 1.35, -4.4], fov: 52 },
  thief: { set: 'office', antic: 0.05, c0: [LX - 1.05, 1.1, 2.0], c1: [LX - 0.75, 1.18, 1.62], l0: [LX + 0.05, 1.2, -0.1], l1: [LX + 0.05, 1.22, -0.1], fov: 50 },
  drain: { set: 'vault', antic: 0.05, c0: [4.4, 1.5, 2.6], c1: [3.7, 1.25, 1.7], l0: [0.3, 0.7, -1.8], l1: [0.4, 0.6, -2.2], fov: 56 },
  drainClose: { set: 'vault', antic: 0.06, look: { insert: 1 }, c0: [1.95, 1.05, -4.55], c1: [1.55, 0.85, -4.1], l0: [0.6, 0.45, -2.9], l1: [0.6, 0.42, -2.9], fov: 46 },
  books: { set: 'office', ease: 'drift', look: { aperture: 0.6 }, c0: [-2.6, 1.9, 4.4], c1: [-2.0, 1.75, 3.7], l0: [0, 1.4, -2], l1: [0, 1.4, -2], fov: 50 },
  empty: { set: 'vault', ease: 'reveal', c0: [0, 3.4, 8.2], c1: [0, 2.3, 6.4], l0: [0, 0.8, -1.8], l1: [0, 0.7, -2], fov: 54 },
  floorBusy: { set: 'office', antic: 0.05, c0: [3.3, 1.15, 3.6], c1: [2.8, 1.25, 2.9], l0: [1.8, 1.65, 0.5], l1: [1.8, 1.75, 0.5], fov: 50 },
  stop: { set: 'office', antic: 0.1, c0: [-1.0, 3.0, 6.6], c1: [-0.9, 2.7, 5.6], l0: [0.6, 2.4, -5], l1: [0.6, 2.3, -5], fov: 58 },
  phones: { set: 'globe', antic: 0.05, c0: [PX + 0.4, 1.65, 4.8], c1: [PX + 0.1, 1.5, 3.6], l0: [PX, 1.3, -0.1], l1: [PX, 1.3, -0.1], fov: 52 },
  flight: { set: 'plane', ease: 'drift', c0: [0.5, 1.75, 1.5], c1: [0.3, 1.62, 0.9], l0: [-1.3, 1.28, -2.05], l1: [-1.32, 1.26, -2.05], fov: 52 },
  snow: { set: 'tokyo', ease: 'reveal', c0: [3.4, 10.5, 13], c1: [2.2, 2.6, 7.6], l0: [0, 5.5, -3], l1: [0.2, 1.6, -1.2], fov: 54 },
  signClose: { set: 'tokyo', ease: 'drift', c0: [0.9, 1.48, 2.25], c1: [0.72, 1.42, 1.95], l0: [0.28, 1.12, -0.3], l1: [0.28, 1.14, -0.3], fov: 42 },
  blank: { set: 'office', ease: 'drift', look: { aperture: 0.25 }, c0: [1.0, 1.5, 2.5], c1: [1.4, 1.45, 2.1], l0: [1.8, 1.55, 0.5], l1: [1.8, 1.55, 0.5], fov: 50 },
  bow: { set: 'press', antic: 0.05, c0: [3.3, 1.6, 1.8], c1: [2.8, 1.5, 1.2], l0: [0.3, 1.3, -1.6], l1: [0.3, 1.2, -1.6], fov: 46, look: { near: 1.2 } },
  flashes: { set: 'press', antic: 0.06, c0: [-0.7, 1.5, -2.7], c1: [-0.35, 1.45, -2.35], l0: [0, 1.5, 2.6], l1: [0, 1.5, 2.6], fov: 52, look: { near: 1.2 } },
  lossBoard: { set: 'press', ease: 'drift', look: { aperture: 0.5 }, c0: [-1.4, 1.5, 1.5], c1: [-1.2, 1.45, 1.2], l0: [0, 1.15, -1.6], l1: [0, 1.15, -1.6], fov: 48 },
  twist: { set: 'vault', ease: 'expo', c0: [-0.8, 1.9, 1.4], c1: [-2.7, 1.3, -1.7], l0: [-1.5, 0.8, -1.5], l1: [-4.4, 0.6, -4.4], fov: 52 },
  oldWallet: { set: 'vault', antic: 0.06, c0: [-3.25, 1.75, -2.4], c1: [-3.6, 1.55, -2.95], l0: [-4.6, 0.85, -4.4], l1: [-4.6, 0.95, -4.4], fov: 50 },
  oldCoins: { set: 'vault', antic: 0.06, look: { insert: 1 }, c0: [-4.0, 1.75, -3.2], c1: [-4.15, 1.6, -3.55], l0: [-4.6, 0.95, -4.4], l1: [-4.6, 0.9, -4.4], fov: 46 },
  wait: { set: 'tokyo', ease: 'drift', look: { aperture: 0.45 }, c0: [1.9, 1.15, 3.0], c1: [1.55, 0.95, 2.55], l0: [0.8, 0.08, 0.6], l1: [0.8, 0.08, 0.6], fov: 46 },
  payback: { set: 'globe', ease: 'reveal', c0: [PX + 1.6, 0.85, 3.7], c1: [PX + 0.9, 1.1, 3.1], l0: [PX, 1.6, -0.1], l1: [PX, 1.7, -0.1], fov: 54 },
  worth: { set: 'vault', ease: 'sine', c0: [-3.4, 1.0, 4.0], c1: [3.0, 1.4, 4.2], l0: [0, 0.8, 0], l1: [0, 0.9, 0], fov: 50 },
  youQ: { set: 'room', ease: 'drift', c0: [-0.6, 1.5, 2.6], c1: [-0.35, 1.45, 2.15], l0: [0.2, 1.15, -0.4], l1: [0.2, 1.2, -0.4], fov: 54 },
  endLoop: { set: 'tokyo', ease: 'drift', c0: [0.85, 1.43, 4.5], c1: [1.05, 1.5, 5.4], l0: [0.25, 1.56, -1.2], l1: [0.25, 1.62, -1.2], fov: 44 },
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
const blink2 = t => (Math.sin(t * Math.PI * 2 * 1.6) > -0.1 ? 1 : 0.2);
const PRICE = [...Array(4).keys()].map(i => { const m = boardMesh(dorm, 0.2, 0.08, 250, 100, () => {}); m.visible = false; return m; });
// one HUD card painter: kind decides the look
function fitS(c, s, size, maxW) { c.font = `700 ${size}px Space Grotesk, sans-serif`; while (size > 20 && c.measureText(s).width > maxW) { size -= 4; c.font = `700 ${size}px Space Grotesk, sans-serif`; } return size; }
function hudDraw(c, W, H, kind, v) {
  c.clearRect(0, 0, W, H);
  if (kind === 'count') { pill(c, 8, 8, W - 16, H - 16, 'rgba(8,8,14,0.92)', v.col, 10); TXT(c, v.top, W / 2, H * 0.22, H * 0.13, '#ffffff'); TXT(c, v.n, W / 2, H * 0.55, fitS(c, v.n, H * 0.3, W * 0.86), v.col); if (v.bot) TXT(c, v.bot, W / 2, H * 0.84, H * 0.11, '#c8c8d4'); }
  if (kind === 'stamp') { c.save(); c.translate(W / 2, H / 2); c.rotate(-0.08); pill(c, -W / 2 + 14, -H / 2 + 14, W - 28, H - 28, 'rgba(20,4,8,0.85)', v.col, 14); TXT(c, v.n, 0, 6, fitS(c, v.n, H * 0.46, W * 0.82), v.col); c.restore(); }
}
function screenDraw(c, W, H, mode, t, p) { // the website on the programmer's monitor (2007 cards / 2010 bitcoin)
  c.fillStyle = '#f2f4f8'; c.fillRect(0, 0, W, H); c.fillStyle = mode === 'btc' ? '#1a2a5a' : '#5a1a2a'; c.fillRect(0, 0, W, 76); TXN(c, mode === 'btc' ? 'MT.GOX · BITCOIN MARKET' : 'MT.GOX · CARD EXCHANGE', 24, 40, 34, '#ffffff', 'left');
  if (mode === 'cards') { for (let r = 0; r < 4; r++) { const y = 96 + r * 92, up = rnd(r + Math.floor(t * 2)) > 0.4; c.fillStyle = r % 2 ? '#e8ecf4' : '#ffffff'; c.fillRect(16, y, W - 32, 84); c.drawImage(CARDT[r + 1].c, 26, y + 6, 52, 72);
      TXN(c, ['EMBER WYRM', 'TIDE ORACLE', 'MOSS GIANT', 'SUN KNIGHT'][r], 96, y + 30, 28, '#15151a', 'left'); TXN(c, 'BUY · SELL', 96, y + 62, 20, '#6a6a7a', 'left');
      TXN(c, '$' + (3 + r * 4.3 + 0.37 * Math.sin(t * 3 + r)).toFixed(2), W - 150, y + 42, 34, '#15151a', 'right'); TXN(c, up ? '▲' : '▼', W - 70, y + 42, 36, up ? '#1a9a3a' : '#c8202a'); } }
  else { const k = E('expo.out', clamp(p / 0.35)); c.save(); c.translate(0, (1 - k) * H); c.fillStyle = '#f2c230'; c.beginPath(); c.arc(W * 0.24, H * 0.5, 110, 0, 7); c.fill(); c.strokeStyle = '#8a5a10'; c.lineWidth = 10; c.stroke(); TXN(c, '₿', W * 0.24 + 4, H * 0.52, 150, '#8a5a10');
    pill(c, W * 0.47, H * 0.26, W * 0.46, 92, '#1a9a3a', '#07070c', 6); TXN(c, 'BUY ₿', W * 0.7, H * 0.26 + 48, 46, '#ffffff'); pill(c, W * 0.47, H * 0.26 + 120, W * 0.46, 92, '#c8202a', '#07070c', 6); TXN(c, 'SELL ₿', W * 0.7, H * 0.26 + 168, 46, '#ffffff'); c.restore();
    if (k < 1) { c.globalAlpha = 1 - k; c.fillStyle = '#5a1a2a'; c.fillRect(0, 0, W, 76); TXN(c, 'MT.GOX · CARD EXCHANGE', 24, 40, 34, '#ffffff', 'left'); c.globalAlpha = 1; } }
}
const HUDK = {}; // which camera cards a shot uses
function render(t) {
  const { name, p, local, s: SH } = shotAt(t); const sh = S[name];
  for (const k in SETS) SETS[k].visible = k === sh.set;
  sky.visible = false; stars.visible = false; scene.fog = null; redL.intensity = 0; warmL.intensity = 0; SHK = 0.0015; HUDC.visible = true; HUD.visible = STAMP.visible = false;
  amb.color.set(0xe4e2ff); amb.intensity = 1.0; key.color.set(0xfff4e4); key.intensity = 2.0; keyFrom(3, 8, 8, 0, 1.5, 0); rim.intensity = 1.2; rim.color.set(0x9fc8ff); rim.position.set(-5, 6, -6);
  const k = sh.ease === 'sine' ? E('sine.inOut', p) : sh.ease === 'reveal' ? E('back.out(1.2)', p) : sh.ease === 'drift' ? camK(p, 0.03) : sh.ease === 'out' ? 0.8 * E('expo.out', p) + 0.2 * p : sh.ease === 'expo' ? E('expo.inOut', p) : camK(p, sh.antic ?? 0.035);
  let C = lerp3(sh.c0, sh.c1, k), L = lerp3(sh.l0, sh.l1, k); camera.fov = lerp(sh.fov, sh.fov1 ?? sh.fov, k);
  const POST = [];
  const hud = (kind, v, d, x, y, w, sc = 1) => POST.push(() => { HUD.redraw(kind + JSON.stringify(v), (c, W, H) => hudDraw(c, W, H, kind, v)); camCard(HUD, d, x, y, w); HUD.scale.multiplyScalar(sc + 0.001); });
  const stamp = (n, col, d, x, y, w, k2) => POST.push(() => { if (k2 <= 0) return; STAMP.redraw('s' + n + col, (c, W, H) => hudDraw(c, W, H, 'stamp', { n, col })); camCard(STAMP, d, x, y, w); STAMP.scale.multiplyScalar(lerp(1.8, 1, E('expo.out', k2)) + 0.001); STAMP.material.opacity = clamp(k2 * 3); });

  // ================= TOKYO =================
  if (sh.set === 'tokyo') { const night = name !== 'tokyo'; scene.background = new THREE.Color(0x0a0e1e); setSky(0x050818, 0x141a3a, 0x3a3050); sky.visible = true;
    amb.color.set(0xa8b4e0); amb.intensity = 0.7; key.color.set(0xc8d8ff); key.intensity = 1.1; keyFrom(-6, 12, 10, 0, 1, -2); rim.color.set(0xff8ac8); rim.intensity = 1.2; rim.position.set(6, 5, -6);
    STL.forEach(l => { l.intensity = 22; }); VENDL.intensity = 5; TFL.intensity = 3.5; TFL.position.set(1.4, 2.0, 1.6);
    NEON.forEach((n, i) => { n.m.material.opacity = 0.75 + 0.25 * Math.sin(t * (3 + i) + i * 2) ** 8; });
    SNOW.visible = SNOWFAR.visible = night; SNOW.upd(t, 0.12); SNOWFAR.upd(t * 0.5, 0.05);
    const showPro = ['hookSign', 'snow', 'signClose', 'endLoop'].includes(name);
    PRO.g.visible = showPro; SIGN.visible = showPro; SIGNG.visible = name === 'wait'; BOSS1.g.visible = name === 'tokyo'; REP.forEach(b => b.g.visible = showPro && name !== 'signClose'); WALK.forEach(b => b.g.visible = night && name !== 'wait');
    if (showPro) { at(PRO, 0.3, 0, -0.6, -0.08); const look = name === 'signClose' ? [0.05, 0.25 + 0.05 * Math.sin(t)] : [-0.05 + 0.1 * Math.sin(t * 0.7), 0.05];
      const shiver = 0.012 * Math.sin(t * 23); pose(PRO, { t, expr: name === 'signClose' ? 'sad' : 'worry', look, nod: name === 'signClose' ? -0.18 : -0.05, armL: [-1.05 + shiver, -0.42], elL: 0.75, armR: [-1.05 - shiver, 0.42], elR: 0.75, grip: [0.8, 0.8], sway: 0.02 * Math.sin(t * 0.9) });
      SIGN.position.set(0.32, 1.14 + 0.008 * Math.sin(t * 1.3), -0.2); SIGN.rotation.set(-0.06, -0.08, 0.02 * Math.sin(t * 0.9)); }
    REP.forEach((b, i) => { const P = [[-2.0, 1.5, 2.2], [2.4, 2.3, -2.1], [-2.9, 0.4, 1.7]][i]; at(b, P[0], 0, P[1], P[2]); pose(b, { t: t + i * 2, expr: 'focus', look: [0, 0.1], armR: [-1.6, 0.25], elR: 1.3, armL: i === 2 ? [-1.2, -0.2] : undefined, elL: 1.0, sway: 0.02 * Math.sin(t + i) }); });
    WALK.forEach((b, i) => { const sp = 1.1 + i * 0.15, x = ((t * sp + i * 7) % 26) - 13, dir = i % 2 ? -1 : 1; at(b, dir * x, 0, 4.2 + i * 1.3, dir * Math.PI / 2); pose(b, { t, walk: t * 7 * sp, expr: 'calm', armR: [-0.9, 0.15], elR: 1.5 }); });
    if (name === 'tokyo') { const q = clamp(p * 1.05); at(BOSS1, lerp(-3.2, -0.6, q), 0, lerp(1.2, -1.4, q), lerp(0.6, 0.15, q)); pose(BOSS1, { t, walk: t * 8, expr: 'happy', look: [0.2, 0.25], armL: [0.05, -0.12], elL: 0.3 }); STL.forEach(l => { l.intensity = 26; }); }
    if (name === 'wait') { SIGNG.position.set(0.8, 0.035, 0.6); SIGNG.rotation.set(-Math.PI / 2 + 0.04, 0, 0.35); const yr = 2014 + Math.min(10, Math.floor(clamp(p / 0.85) * 10.99)); hud('count', { top: 'WAITING', n: String(yr), col: yr === 2024 ? LIME : '#ffffff', bot: 'FOR THEIR COINS' }, 1.2, 0, 0.5, 0.66); SNOW.upd(t * 2.2, 0.2); }
    if (name === 'hookSign') SHK = 0.0025 + 0.01 * hit(local, 0, 0.25);
    if (name === 'signClose') { TFL.intensity = 5; TFL.position.set(0.9, 1.9, 0.9); }
  }

  // ================= VAULT =================
  if (sh.set === 'vault') { scene.background = new THREE.Color(0x070a14);
    amb.color.set(0x8a9ac8); amb.intensity = 0.55; key.color.set(0xfff0d8); key.intensity = 1.4; keyFrom(4, 9, 6, 0, 0.5, 0); rim.color.set(0x3de8ff); rim.intensity = 1.0; rim.position.set(-6, 5, -6);
    let f = 1, rate = 0, red = 0; const T13 = { hookVault: [0.05, 0.0], vaultCalm: [1, 1], drain: [0.95, 0.72], drainClose: [0.7, 0.62], empty: [0.24, 0.1], twist: [0.03, 0.03], oldWallet: [0.03, 0.03], oldCoins: [0.03, 0.03], worth: [0.2, 0.2] }[name];
    f = lerp(T13[0], T13[1], name === 'hookVault' ? E('expo.out', p) : p);
    if (name === 'hookVault') { rate = 34; red = 1; } if (name === 'vaultCalm') rate = p > 0.55 ? 1.2 : 0; if (name === 'drain') rate = 26; if (name === 'drainClose') rate = 9; if (name === 'empty') rate = 12;
    drawHeap(Math.max(0.001, f), 0); drawStream(t, rate, Math.max(0.05, f), rate > 0 ? Math.min(1, rate / 6) : 0);
    OLDLID.rotation.x = 0; OLDC.done(0); OLDL.intensity = 0; OLDGLOW.material.opacity = 0;
    GOLDL.intensity = 10 * Math.min(1, f * 1.4) + (name === 'worth' ? 12 : 0); PRING.material.color.set(0xffc83a).multiplyScalar(0.4 + 1.2 * f);
    const leakOn = name !== 'worth' && name !== 'oldWallet' && name !== 'oldCoins' && name !== 'twist' && (name !== 'vaultCalm' || p > 0.5); LEAK.rim.material.color.set(0xff2a3a).multiplyScalar(leakOn ? 1.0 + 0.8 * Math.sin(t * 9) ** 2 : 0.15); LEAKL.intensity = leakOn ? (name === 'vaultCalm' ? 2 : 4) : 0;
    const A = red ? blink2(t) : 0; VREDL.intensity = 18 * A; VALARM.forEach(v => v.d.material.color.setRGB(0.4 + 2.4 * A, 0.15, 0.15)); VSIGN.material.color.setScalar(red ? 0.35 : 0.75);
    VDUST.userData.upd(t, camera);
    if (red) { amb.intensity = 0.35; key.intensity = 0.7; }
    if (name === 'hookVault') { SHK = 0.003 + 0.012 * hit(local, 0.05, 0.3); const n = Math.round(850000 * (1 - E('expo.out', clamp(p / 0.8)))); hud('count', { top: 'BITCOINS', n: fmt(n), col: n === 0 ? REDC : GOLD, bot: n === 0 ? 'GONE' : '' }, 1.2, 0, 0.5, 0.62); }
    if (name === 'twist' || name === 'oldWallet' || name === 'oldCoins') { amb.intensity = 0.3; key.intensity = 0.5; GOLDL.intensity = 1; }
    if (name === 'twist') { OLDL.intensity = 4 * clamp((p - 0.6) / 0.4); OLDGLOW.material.opacity = 0.05 * clamp((p - 0.6) / 0.4); }
    if (name === 'oldWallet' || name === 'oldCoins') { const o2 = name === 'oldCoins' ? 1 : E('back.out(1.4)', clamp((p - 0.12) / 0.4)); OLDLID.rotation.x = -1.9 * o2; let n = 0; for (let i = 0; i < 320; i++) { const q = OLDCC[i]; OLDC.put(n++, q[0], 0.62 + q[1] * o2 * 0.9, q[2] * 0.9, q[3], q[4], q[5]); } OLDC.done(Math.floor(320 * clamp(o2 * 1.3)));
      OLDL.intensity = 8 * o2; OLDGLOW.material.opacity = 0.12 * o2; amb.intensity = 0.3 + 0.05 * o2; rim.color.set(0x3ad8ff); rim.intensity = 1.5; rim.position.set(-8, 3, -8); SHK = 0.0015 + (name === 'oldWallet' ? 0.006 * hit(p, 0.15, 0.15) : 0);
      if (name === 'oldCoins') stamp('200,000 ₿ FOUND', GOLD, 1.2, 0, 0.52, 0.66, (p - 0.05) / 0.15); }
    if (name === 'worth') { const n = 9e9 * E('expo.out', clamp((t - WT('worth')) / 1.4)); if (t > WT('worth') - 0.1) hud('count', { top: 'LEFTOVER COINS, 2024', n: '$' + (n >= 1e9 ? (n / 1e9).toFixed(n >= 8.95e9 ? 0 : 1) + ' BILLION' : fmt(n)), col: LIME, bot: 'ABOUT 142,000 ₿' }, 1.2, 0, 0.5, 0.7, E('back.out(1.8)', clamp((t - WT('worth') + 0.1) / 0.25))); }
    if (name === 'empty') { amb.intensity = 0.45; }
  }

  // ================= DORM (2007) =================
  if (sh.set === 'dorm') { scene.background = new THREE.Color(0x10101a);
    amb.color.set(0xc8c8f0); amb.intensity = 0.75; key.color.set(0xffe8cc); key.intensity = 1.3; keyFrom(3, 5, 4, 0, 1, 0); rim.color.set(0x8a9aff); rim.intensity = 1.2; rim.position.set(-3, 3, -3);
    DLL.intensity = 4; const mw = MON.getWorldPosition(new THREE.Vector3()); MONL.position.set(mw.x + 0.25, mw.y + 0.4, mw.z - 0.4); MONL.intensity = 3.5;
    const mode = ['swap', 'coinBorn', 'sell'].includes(name) ? 'btc' : 'cards'; MSCR.draw(mode + Math.floor(t * 8) + (name === 'swap' ? Math.floor(p * 30) : ''), (c, W, H) => screenDraw(c, W, H, mode, t, name === 'swap' ? p : 1)); MSCR.upd(t);
    at(FOUNDER, 0, 0, -0.12, 0); FCHAIR.visible = true;
    const typing = ['dorm', 'dormScreen', 'cards', 'cardsClose', 'swap'].includes(name), ty = Math.sin(t * 17) * 0.06;
    if (typing) pose(FOUNDER, { t, sit: true, expr: name === 'cards' ? 'happy' : 'focus', look: [-0.35, -0.15], turn: -0.25, armL: [-1.0 + ty, -0.05], elL: 1.2, armR: [-1.0 - ty, 0.08], elR: 1.2, nod: 0.05 });
    if (name === 'nameGox') { const q = antic(clamp((p - 0.05) / 0.5), 0.15); pose(FOUNDER, { t, sit: true, expr: 'happy', look: [0, 0.2], lean: -0.1 * q, armL: [lerp(-0.7, -2.3, q), -0.4], elL: lerp(1.6, 0.4, q), armR: [lerp(-0.5, -2.3, q), 0.4], elR: lerp(1.7, 0.4, q) }); }
    if (name === 'nameCard') pose(FOUNDER, { t, sit: true, expr: 'smirk', look: [-0.2, 0.25], turn: -0.15, lean: -0.12, armL: [-0.7, -0.3], elL: 1.6, armR: [-0.5, 0.3], elR: 1.7, talk: 0 });
    if (name === 'coinBorn') { const q = E('back.out(1.6)', clamp(p / 0.4)); pose(FOUNDER, { t, sit: true, expr: q > 0.5 ? 'shock' : 'focus', look: [-0.15, 0.35 + 0.2 * q], turn: -0.2, lean: -0.22 * q, armL: [-0.9 - 0.5 * q, -0.3], elL: 0.9, armR: [-0.9 - 0.4 * q, 0.35], elR: 0.8 }); }
    if (name === 'sell') { const st2 = E('power2.out', clamp(p / 0.3)), th = antic(clamp((p - 0.35) / 0.3), 0.2); FCHAIR.visible = true; at(FOUNDER, 0.35 * st2, 0, -0.12 - 0.3 * st2, -0.5 * st2);
      pose(FOUNDER, { t, sit: st2 < 0.5, expr: 'happy', look: [0.4, 0.35], turn: 0.3, armR: [lerp(-0.3, -2.6, th) + 1.2 * clamp((p - 0.62) / 0.15), 0.25], elR: 0.4, armL: [-0.2, -0.2], grip: [0, th < 0.95 ? 0.9 : 0] }); }
    // flying cards: a stream out of the screen that swirls round the room
    const flyOn = name === 'cards'; FLY.forEach((cd, i) => { cd.visible = flyOn; if (!flyOn) return; const u = ((local * 0.35 + i / FLY.length) % 1), a = i * 2.4 + local * (0.8 + 0.3 * rnd(i)), r2 = 0.15 + u * 1.5, src = V3(-0.42, 1.16, 0.62);
      cd.position.set(src.x + Math.cos(a) * r2 + u * 0.6, src.y + u * 0.9 + 0.2 * Math.sin(a * 1.3), src.z - 0.1 + Math.sin(a) * r2 * 0.7 + u * 0.6); cd.rotation.set(a * 0.7, a, a * 0.4); cd.scale.setScalar(1.6 * clamp(u * 6)); });
    PRICE.forEach((m, i) => { m.visible = name === 'cardsClose'; if (!m.visible) return; const up = (i + Math.floor(t * 1.5)) % 3 !== 0, v = (2 + i * 3.7 + 0.4 * Math.sin(t * 2 + i)).toFixed(2); m.redraw(v + up, (c, W, H) => { pill(c, 6, 6, W - 12, H - 12, '#ffffff', up ? '#1a9a3a' : '#c8202a', 8); TXN(c, '$' + v + (up ? ' ▲' : ' ▼'), W / 2, H / 2 + 2, 48, up ? '#1a7a2a' : '#b01820'); });
      m.position.set(0.15 + i * 0.17, 0.9 + (i % 2) * 0.1 + 0.012 * Math.sin(t * 2 + i), 0.79 - (i % 2) * 0.12); m.scale.setScalar(E('back.out(2)', clamp((p - i * 0.1) / 0.25)) + 0.001); POST.push(() => m.quaternion.copy(camera.quaternion)); });
    if (name === 'nameCard' || name === 'nameGox') POST.push(() => { const pq = name === 'nameGox' ? 1 : Math.min(0.66, p * 1.1); HUD.redraw('name' + Math.floor(clamp((pq - 0.1) / 0.5) * 5) + (pq > 0.68), (c, W, H) => { const nk = Math.floor(clamp((pq - 0.1) / 0.5) * 5), m2 = pq > 0.68; pill(c, 8, 8, W - 16, H - 16, 'rgba(8,8,14,0.92)', LIME, 10);
        if (!m2) { ['MAGIC THE', 'GATHERING', 'ONLINE', 'EXCHANGE'].forEach((wd, i) => { c.font = '700 84px Space Grotesk'; const fullW = c.measureText(wd).width; let x = W / 2 - fullW / 2; const y = 62 + i * 92;
          [...wd].forEach((ch, j) => { const isI = (j === 0) || (i === 0 && j === 6); const lit = isI && (i === 0 ? (j === 0 ? nk >= 1 : nk >= 2) : nk >= i + 2); TXT(c, ch, x + c.measureText(ch).width / 2, y, 84, lit ? LIME : '#c8c8d4'); c.font = '700 84px Space Grotesk'; x += c.measureText(ch).width; }); }); }
        else { TXT(c, 'MT.GOX', W / 2, H * 0.48, 170, LIME); } }); camCard(HUD, 1.2, 0, name === 'nameGox' ? 0.62 : 0.66, 0.72); HUD.scale.multiplyScalar(E('back.out(1.8)', clamp(p / (name === 'nameGox' ? 0.25 : 0.15))) + 0.001); });
    BIGCOIN.visible = ['coinBorn', 'sell'].includes(name); BCL.intensity = 0;
    if (name === 'coinBorn') { const q = E('back.out(1.4)', clamp(p / 0.55)); BIGCOIN.put(0, -0.15, lerp(0.85, 1.75, q), 0.5, Math.PI / 2, t * 3.2, 0, 0.2 + 0.8 * q); BIGCOIN.done(1); BCL.position.set(-0.1, 1.7, 0.75); BCL.intensity = 6 * q; SHK = 0.0015 + 0.004 * hit(p, 0.02, 0.2); }
    BKEY.visible = name === 'sell'; if (name === 'sell') { const fl = clamp((p - 0.62) / 0.33); FOUNDER.hands[1].updateMatrixWorld(true); const hp2 = FOUNDER.hands[1].localToWorld(V3(0, -0.06, 0.05)); const P = fl <= 0 ? [hp2.x, hp2.y, hp2.z] : coinFly(E('power1.in', fl), [hp2.x, hp2.y, hp2.z], [1.9, 2.0, -3.1], 0.7); BKEY.position.set(...P); BKEY.rotation.set(fl * 9, fl * 4, 0.3); BKEY.scale.setScalar(1.6 * (1 - 0.5 * fl)); stamp('SOLD', REDC, 1.2, 0.0, 0.2, 0.5, (p - 0.75) / 0.15); }
    if (name === 'cardsClose' || name === 'dormScreen' || name === 'swap') { DLL.intensity = 5; }
  }

  // ================= OFFICE: floor + server room + hacker =================
  if (sh.set === 'office') { scene.background = new THREE.Color(0x10131c);
    amb.color.set(0xe8ecff); amb.intensity = 1.1; key.color.set(0xfff6e8); key.intensity = 1.65; keyFrom(3, 9, 7, 0, 1, -1); rim.color.set(0x8ab8ff); rim.intensity = 1.0; rim.position.set(-6, 5, -8);
    OFFL.intensity = 30; warmL.intensity = 0; OREDL.intensity = 0; SRVL.intensity = 0; LAIRL.intensity = 0; WSRVL.intensity = 3;
    const red = name === 'stop' || name === 'blank', mode = red ? 'red' : 'green';
    if (name === 'books') { OFFL.intensity = 6; amb.intensity = 0.6; POST.push(() => { const yr = 2011 + Math.min(2, Math.floor(clamp(p / 0.8) * 2.99)); BOSSMON.redraw('bk' + yr, (c, W, H) => { pill(c, 8, 8, W - 16, H - 16, 'rgba(4,14,8,0.94)', '#3aff6a', 10); TXT(c, 'WALLET BALANCE', W / 2, 70, 46, '#c8ffd8'); TXT(c, '✓ ALL COINS OK', W / 2, 180, 78, '#3aff6a'); TXT(c, String(yr), W / 2, 310, 96, '#ffffff'); }); camCard(BOSSMON, 1.2, 0, 0.45, 0.72); }); }
    WALLS.draw('w' + mode + Math.floor(t * 6) + name, (c, W, H) => { if (false) { c.fillStyle = '#04100a'; c.fillRect(0, 0, W, H); TXN(c, 'WALLET BALANCE', W / 2, H * 0.2, 60, '#c8ffd8'); TXN(c, '✓  ALL COINS OK', W / 2, H * 0.52, 120, '#3aff6a'); const yr = 2011 + Math.min(2, Math.floor(clamp(p / 0.8) * 2.99)); TXN(c, String(yr), W / 2, H * 0.84, 70, '#ffffff'); } else chartDraw(c, W, H, t, mode, true); }); WALLS.upd(t);
    CHART.x.clearRect(0, 0, 320, 200); if (Math.floor(t * 4) !== CHART.k) { CHART.k = Math.floor(t * 4); chartDraw(CHART.x, 320, 200, t, mode, false); CHART.t.needsUpdate = true; }
    const busy = ['hookFloor', 'floor', 'floorBusy'].includes(name);
    DESKS.forEach((g, i) => { const b = WORKERS[i]; at(b, 0, 0, 0.05, 0); g.visible = true;
      const ty = Math.sin(t * (14 + i) + i) * 0.06, turnUp = red ? E('back.out(1.6)', clamp((p - 0.15 - (i % 4) * 0.06) / 0.25)) : 0, cheer = busy && (i === 4 || i === 6) ? Math.max(0, Math.sin(t * 2.2 + i)) : 0;
      if (name === 'hookFloor' && i === 7) { const q = antic(clamp((t - WT('biggest') + 0.2) / 0.5), 0.15); pose(b, { t: t + i, sit: true, expr: q > 0.3 ? 'happy' : 'focus', look: [0, 0.3 * q], armL: [lerp(-1.0, -2.5, q), lerp(-0.05, -0.35, q)], elL: lerp(1.2, 0.3, q), armR: [lerp(-1.0, -2.5, q), lerp(0.08, 0.35, q)], elR: lerp(1.2, 0.3, q), bob: 0.06 * q }); }
      else if (cheer > 0.4) pose(b, { t: t + i, sit: true, expr: 'happy', armL: [-2.6, -0.3], elL: 0.3, armR: [-2.6, 0.3], elR: 0.3, look: [0, 0.3] });
      else pose(b, { t: t + i, sit: true, expr: red ? (turnUp > 0.5 ? 'shock' : 'worry') : 'focus', look: red ? [0, 0.6 * turnUp] : [-0.35, -0.2], turn: red ? 0 : -0.25, nod: red ? -0.3 * turnUp : 0.05, armL: [-1.0 + ty, -0.05], elL: 1.2, armR: [-1.0 - ty, 0.08], elR: 1.2 }); });
    at(BOSS, 1.8, 0, 0.5, -0.25); const sip = name === 'floorBusy' ? clamp(Math.sin(clamp((p - 0.3) / 0.5) * Math.PI) * 1.4) : 0;
    if (name === 'floor' || name === 'hookFloor') { const q = (t * 0.6) % 1; at(BOSS, lerp(-3.6, 3.6, q) + 1.8 * 0, 0, 0.55, Math.PI / 2); pose(BOSS, { t, walk: t * 7.5, expr: 'happy', look: [0.3, 0.1], armR: [-1.0, 0.15], elR: 1.6 }); }
    else if (name === 'floorBusy') pose(BOSS, { t, expr: sip > 0.5 ? 'calm' : 'happy', look: [0.5, 0.3], turn: 0.3, armR: [lerp(-0.9, -1.6, sip), 0.25], elR: lerp(1.6, 2.2, sip), armL: [0.05, -0.15], nod: -0.1 * sip });
    else if (name === 'blank') { const q = antic(clamp((p - 0.3) / 0.4), 0.12); pose(BOSS, { t, expr: q > 0.4 ? 'shock' : 'worry', sweat: true, look: [0, 0.3], lean: -0.06 * q, armL: [lerp(-0.4, -2.0, q), lerp(-0.2, -0.75, q)], elL: lerp(0.6, 2.2, q), armR: [lerp(-0.4, -2.0, q), lerp(0.2, 0.75, q)], elR: lerp(0.6, 2.2, q) }); }
    else if (red) { const sh2 = E('back.out(2)', clamp((p - 0.1) / 0.2)); pose(BOSS, { t, expr: 'shock', sweat: true, look: [0, 0.45], turn: 0.1, lean: -0.08 * sh2, armL: [-0.5 - 0.6 * sh2, -0.4], elL: 1.4, armR: [-0.5 - 0.6 * sh2, 0.4], elR: 1.4 }); }
    else pose(BOSS, { t, expr: 'calm', armR: [-0.9, 0.15], elR: 1.6 });
    if (red) { OREDL.intensity = 20 * (0.6 + 0.4 * blink2(t)); OFFL.intensity = 14; amb.intensity = 0.9; }
    if (name === 'hookFloor') SHK = 0.002;
    if (name === 'blank') { OFFL.intensity = 4; amb.intensity = 0.5; const bk = clamp((p - 0.3) / 0.12); POST.push(() => { BOSSMON.redraw('b' + (bk > 0.5 ? 1 : 0) + Math.floor(t * 10) % 2 * (bk > 0 && bk < 1), (c, W, H) => {
        c.fillStyle = '#d8dce4'; c.fillRect(0, 0, W, H); c.fillStyle = '#ffffff'; rr(c, 12, 12, W - 24, 46, 12); c.fill(); TXN(c, 'https://mtgox.com', 30, 36, 26, '#4a4a5a', 'left');
        if (bk < 0.5) { c.fillStyle = '#1a2a5a'; c.fillRect(12, 68, W - 24, 70); TXN(c, 'MT.GOX · BITCOIN MARKET', W / 2, 104, 34, '#ffffff'); for (let r = 0; r < 4; r++) { c.fillStyle = r % 2 ? '#e8ecf4' : '#f8f8fc'; c.fillRect(12, 150 + r * 56, W - 24, 52); TXN(c, ['BTC/USD', 'BTC/EUR', 'BTC/JPY', 'BTC/GBP'][r], 40, 176 + r * 56, 26, '#15151a', 'left'); } }
        else { c.fillStyle = '#ffffff'; c.fillRect(12, 68, W - 24, H - 80); c.fillStyle = '#9a9aa6'; if (Math.floor(t * 3) % 2) c.fillRect(40, 90, 3, 28); } }); camCard(BOSSMON, 1.15, 0, 0.6, 0.7); }); }
    // server room
    if (name === 'server') { OFFL.intensity = 0; amb.color.set(0x8a9ac8); amb.intensity = 0.35; key.intensity = 0.5; keyFrom(SX + 2, 6, 4, SX, 1, -2); RACKS.forEach((r2, i) => { r2.material.color.setScalar(1.0 + 0.5 * Math.sin(t * 7 + i * 1.3) ** 2); });
      PULSE.forEach((m, i) => { const u = clamp(p * 1.25 - i * 0.05); const P2 = CABC.getPointAt(Math.min(1, u)); m.position.set(P2.x, P2.y + 0.04, P2.z); m.visible = u > 0 && u < 1; m.scale.setScalar(1 - i * 0.12); }); const hitS = clamp((p - 0.78) / 0.1);
      SRVL.position.set(SX + CABC.getPointAt(clamp(p * 1.25)).x, 0.6, CABC.getPointAt(clamp(p * 1.25)).z); SRVL.intensity = 6; WSRVP.material.color.setRGB(1.15 + 1.2 * hitS * blink2(t * 2), 1.15 - 0.5 * hitS, 1.15 + 0.4 * hitS); WSRVL.color.set(hitS > 0 ? 0xb04aff : 0xffc860); WSRVL.intensity = 3 + 6 * hitS;
      if (hitS > 0) stamp('UNKNOWN LOGIN', '#c87aff', 1.2, 0, 0.55, 0.66, hitS * 2); }
    if (name === 'thief') { OFFL.intensity = 0; amb.color.set(0x8a8090); amb.intensity = 0.45; key.color.set(0xffd2b0); key.intensity = 0.7; keyFrom(LX + 0.3, 0.9, 1.6, LX, 1.3, -0.1); rim.color.set(0xb04aff); rim.intensity = 1.4; rim.position.set(LX + 3, 3, -3); LAIRL.intensity = 7 + Math.sin(t * 13) * 0.6;
      at(HACK, 0, 0, -0.12, 0); const ty = Math.sin(t * 19) * 0.07; pose(HACK, { t, sit: true, expr: 'smirk', look: [0.15, -0.35], turn: 0.12, nod: 0.12, armL: [-1.05 + ty, -0.05], elL: 1.25, armR: [-1.05 - ty, 0.08], elR: 1.25 });
      LAPSCR.redraw('l' + Math.floor(t * 6), (c, W, H) => { c.fillStyle = '#0a0612'; c.fillRect(0, 0, W, H); for (let r = 0; r < 9; r++) MONO(c, ['> wallet.send', '  1.00000000 ₿', '  ok', '> wallet.send', '  0.50000000 ₿', '  ok'][(r + Math.floor(t * 6)) % 6], 12, 16 + r * 22, 16, r % 3 === 2 ? '#3aff6a' : '#c89aff'); });
      CODEW.redraw('c' + Math.floor(t * 4), (c, W, H) => { c.fillStyle = '#08040e'; c.fillRect(0, 0, W, H); for (let r = 0; r < 18; r++) MONO(c, ['send 1.0 ₿ → hidden', 'send 0.5 ₿ → hidden', 'log: (none)', 'send 2.0 ₿ → hidden'][(r * 3 + Math.floor(t * 4)) % 4], 20 + (r % 2) * 440, 190 + Math.floor(r / 2) * 34, 26, r % 4 === 2 ? '#6a5a8a' : '#b07aff'); });
      // coins pop out of the laptop and stack beside him, one by one
      let n = 0; for (let i = 0; i < 40; i++) { const u = clamp(local * 6 - i * 0.6); if (u <= 0) break; const end = [0.62 + (i % 2) * 0.03, 0.78 + Math.floor(i / 2) * 0.022, 0.32]; const Pq = coinFly(E('power2.out', u), [0.12, 0.95, 0.4], end, 0.25); LCOIN.put(n++, Pq[0], Pq[1], Pq[2], Math.PI / 2 * (1 - u) + 0.0, u * 6, 0); } LCOIN.done(n); }
    MONS.forEach(m => m.material.color.setScalar(red ? 1.0 : 1.2));
  }

  // ================= GLOBE + PHONES =================
  if (sh.set === 'globe') { scene.background = new THREE.Color(0x02040c); stars.visible = name === 'globe'; stars.material.opacity = 0.7;
    amb.intensity = 0.8; key.intensity = 1.2;
    GL.visible = name === 'globe'; PH.visible = name !== 'globe';
    if (name === 'globe') { const tk = ll3(...TOKYO_LL), th0 = -Math.atan2(tk.x, tk.z); GL.rotation.set(-0.35 * (1 - k) + 0.25, th0 + 0.9 * (1 - k), 0);
      ARCS.forEach((m, i) => { const on = clamp((p - i * 0.045) / 0.12); m.visible = on > 0; m.material.color.set(i % 3 ? 0xffc83a : 0xC6FF3D).multiplyScalar(0.6 + 1.4 * on); });
      let n = 0; for (let j = 0; j < 60; j++) { const i = j % ARCS.length, on = clamp((p - i * 0.045) / 0.12); if (on <= 0) continue; const u = ((local * 0.6 + j / 60 * 3) % 1); const P2 = ARCS[i].cv.getPoint(u); GCOIN.put(n++, P2.x, P2.y, P2.z, t * 3 + j, j, 0, 1); } GCOIN.done(n);
      TKR.scale.setScalar(1 + 0.4 * (Math.sin(t * 6) * 0.5 + 0.5)); hud('count', { top: 'BITCOIN TRADES ON EARTH', n: '7 OF 10', col: GOLD, bot: '→ ONE SITE IN TOKYO' }, 1.2, 0, 0.52, 0.72, E('back.out(1.8)', clamp((p - 0.25) / 0.2))); }
    else { amb.color.set(0xc8d0ff); amb.intensity = 0.45; key.intensity = 0.5; const pay = name === 'payback';
      PHP.forEach((b, i) => { at(b, b.x, 0, b.z, [0.35, 0, -0.35][i]); b.L.intensity = 10; const ch2 = pay ? E('back.out(1.8)', clamp((p - 0.25 - i * 0.08) / 0.25)) : 0;
        if (ch2 > 0.3) pose(b, { t: t + i, expr: 'happy', look: [0, 0.6], armL: [-2.5, -0.35], elL: 0.4, armR: [-2.4, 0.35], elR: 0.3, bob: 0.05 * Math.abs(Math.sin(t * 7 + i)) });
        else pose(b, { t: t + i, expr: pay ? 'focus' : (i === 1 ? 'angry' : 'worry'), look: [0, -0.45], nod: 0.3, armR: [-1.25, 0.15], elR: 1.45, armL: i === 1 ? [-1.0, -0.3] : undefined, elL: 1.3, sway: 0.02 * Math.sin(t * 2 + i) });
        b.ph.scr.material.color.setRGB(pay ? 0.6 : 2.4, pay ? 2.4 : 0.6, 0.6); });
      if (!pay) POST.push(() => { PCARD.redraw('pf', (c, W, H) => { pill(c, 8, 8, W - 16, H - 16, 'rgba(10,8,14,0.94)', REDC, 10); c.fillStyle = REDC; c.beginPath(); c.arc(W / 2, H * 0.3, 62, 0, 7); c.fill(); TXT(c, '✕', W / 2, H * 0.31, 80, '#ffffff'); TXT(c, 'WITHDRAWAL', W / 2, H * 0.62, 72, '#ffffff'); TXT(c, 'FAILED', W / 2, H * 0.82, 72, REDC); }); camCard(PCARD, 1.2, 0, 0.45, 0.6); PCARD.scale.multiplyScalar(E('back.out(2)', clamp((p - 0.1) / 0.18)) + 0.001); });
      else { PCARD.visible = false; let n = 0; for (let i = 0; i < 160; i++) { const tl = local - rnd(i) * 1.2; if (tl < 0) continue; const x = PX + (rnd(i + 3) - 0.5) * 5, z = (rnd(i + 5) - 0.5) * 2.5, y = Math.max(0.04, 4.5 - 4.9 * tl * tl - 1.2 * tl); RAIN.put(n++, x - PX, y, z, tl * 8 + i, i, tl * 5); } RAIN.done(n);
        POST.push(() => { PCARD.redraw('pp', (c, W, H) => { pill(c, 8, 8, W - 16, H - 16, 'rgba(8,14,10,0.94)', LIME, 10); TXT(c, '+ ₿', W / 2, H * 0.32, 120, LIME); TXT(c, 'RECEIVED', W / 2, H * 0.72, 80, '#ffffff'); }); camCard(PCARD, 1.2, 0, 0.22, 0.52); PCARD.scale.multiplyScalar(E('back.out(2)', clamp((p - 0.3) / 0.18)) + 0.001); }); }
      if (!pay) RAIN.done(0); }
    if (name !== 'phones' && name !== 'payback') PCARD.visible = false;
  }

  // ================= PLANE =================
  if (sh.set === 'plane') { scene.background = new THREE.Color(0x05060e);
    amb.color.set(0x6a7aa8); amb.intensity = 0.5; key.color.set(0x9ab0ff); key.intensity = 0.5; keyFrom(1, 3, 2, -1, 1, -2); rim.color.set(0x6a8aff); rim.intensity = 0.8; rim.position.set(-3, 2, -4);
    at(PAX, -1.25, 0, -2.0, 0); pose(PAX, { t, sit: true, expr: 'sad', look: [-0.55, 0.05], turn: -0.75, tilt: 0.1, armL: [-0.55, -0.12], elL: 1.0, armR: [-0.55, 0.12], elR: 1.0 });
    PSIGN.position.set(-1.25, 0.72, -1.72); PSIGN.rotation.set(-1.0, 0, 0); PSIGN.scale.setScalar(0.75);
    OTHERS.forEach((b, i) => { const P = [[1.25, -3.0], [0.72, -2.0], [-1.25, -4.0]][i]; at(b, P[0], 0, P[1], 0); pose(b, { t: t + i * 3, sit: true, expr: 'calm', nod: 0.35, look: [0, -0.6] }); });
    READL.position.set(-1.25, 2.0, -1.8); READL.intensity = 3.5; READS.position.set(-1.25, 1.55, -1.95);
    PWIN.forEach((w, i) => { w.material.color.setScalar(0.9 + 0.1 * Math.sin(t + i)); });
    POST.push(() => { const pr = clamp(0.25 + p * 0.5); FLIGHT.redraw('f' + Math.floor(pr * 60), (c, W, H) => { pill(c, 8, 8, W - 16, H - 16, 'rgba(8,8,14,0.92)', '#8ab0ff', 8); TXT(c, 'LONDON', 120, 70, 50, '#ffffff'); TXT(c, 'TOKYO', W - 110, 70, 50, '#ffffff');
        c.setLineDash([14, 12]); c.strokeStyle = '#8a9ac8'; c.lineWidth = 6; c.beginPath(); c.moveTo(70, 170); c.quadraticCurveTo(W / 2, 90, W - 70, 170); c.stroke(); c.setLineDash([]); const u = pr, x = (1 - u) * (1 - u) * 70 + 2 * u * (1 - u) * W / 2 + u * u * (W - 70), y = (1 - u) * (1 - u) * 170 + 2 * u * (1 - u) * 90 + u * u * 170; TXT(c, '✈', x, y, 70, LIME); TXT(c, '12 HOURS', W / 2, 245, 54, LIME); }); camCard(FLIGHT, 1.2, 0, 0.5, 0.66); });
  }

  // ================= PRESS =================
  if (sh.set === 'press') { scene.background = new THREE.Color(0x0c0e18);
    amb.color.set(0xd8dcff); amb.intensity = 0.8; key.color.set(0xffffff); key.intensity = 1.8; keyFrom(1, 6, 6, 0, 1.2, -1.5); rim.color.set(0x8ab0ff); rim.intensity = 1.0; rim.position.set(0, 4, -5); PRSL.intensity = 6;
    const bw = name === 'bow' ? antic(clamp((p - 0.15) / 0.55), 0.15) : name === 'lossBoard' ? 1 : name === 'flashes' ? 1 : 0;
    at(BOSSP, 0, 0, -1.65, 0); pose(BOSSP, { t, expr: bw > 0.5 ? 'sad' : 'worry', look: [0, -0.5 * bw], lean: 0.45 * bw, nod: 0.55 * bw, armL: [0.05, -0.08], armR: [0.05, 0.08], elL: 0.1, elR: 0.1 });
    LAWY.forEach((b, i) => { at(b, (i ? 1 : -1) * 1.3, 0, -1.7, 0); pose(b, { t: t + i, sit: true, expr: 'worry', look: [0, -0.4], nod: 0.2, armL: [-0.75, -0.05], elL: 1.4, armR: [-0.75, 0.05], elR: 1.4 }); });
    REPS.forEach((b, i) => { at(b, b.x, 0, b.z, Math.PI); const up = name === 'flashes' ? 1 : name === 'bow' ? clamp((p - 0.35) * 3) : 0.5; pose(b, { t: t + i, expr: 'focus', look: [0, 0.1], armR: [lerp(-1.0, -1.65, up), 0.2], elR: lerp(1.2, 1.45, up), armL: [lerp(-0.3, -1.3, up), -0.2], elL: 1.2 }); });
    const fl = FLASH.upd(t, name === 'flashes' ? 3.2 : name === 'bow' ? (p > 0.35 ? 2.4 : 0.6) : 0.9, 7); FLASH.visible = name !== 'lossBoard' || true; window.FLASHV = fl * (name === 'lossBoard' ? 0.3 : 1);
    if (name === 'lossBoard') { amb.intensity = 0.55; const n = 470e6 * E('expo.out', clamp(p / 0.55)); hud('count', { top: 'WORTH', n: '$' + fmt(n), col: GOLD, bot: 'ABOUT 850,000 ₿' }, 1.2, 0, 0.5, 0.76); stamp('GONE', REDC, 1.15, 0.0, 0.15, 0.5, (t - WT('gone', 1)) / 0.15); }
  } else window.FLASHV = 0;

  // ================= ROOM =================
  if (sh.set === 'room') { scene.background = new THREE.Color(0x0c0e2a); amb.color.set(0xd8d8ff); amb.intensity = 0.8; keyFrom(2, 7, 7, 0, 1.5, -1); key.intensity = 1.1; rim.color.set(0x9a6aff); rim.intensity = 1.4; RLAMP.intensity = 6; BYES.visible = BNO.visible = false;
    at(YOU, 0.2, 0.06, -0.4, 0.15); const hy = spring(Math.max(0, t - WT('yes') + 0.05), 2.0, 0.45), hn = spring(Math.max(0, t - (WT('yes') + 0.28) + 0.05), 2.0, 0.45), tn = 0.45 * hy - 0.85 * hn;
    const lookUp2 = clamp((p - 0.12) / 0.08) * (1 - clamp((p - 0.45) / 0.08));
    pose(YOU, { t, sit: true, expr: hy > 0.3 ? 'smirk' : lookUp2 > 0.5 ? 'worry' : 'focus', armR: [-1.2, 0.15], elR: 1.35, armL: [-0.5, -0.15], elL: 0.7, look: hy > 0.3 ? [-tn * 1.2, 0.3] : lookUp2 > 0.5 ? [-0.25, 0.1] : [0.15, -0.5], nod: lookUp2 > 0.5 ? 0 : hy > 0.3 ? 0 : 0.25, turn: -tn });
    YPH.scr.material.color.setRGB(1.6, 1.5, 0.6);
    pop(BYES, (t - WT('yes') + 0.05) / 0.2, 1); BYES.position.set(-0.12, 1.95, -0.3); BYES.rotation.z = 0.08; pop(BNO, (t - WT('yes') - 0.05) / 0.2, 1); BNO.position.set(0.42, 1.95, -0.35); BNO.rotation.z = -0.08; POST.push(() => { BYES.lookAt(camera.position); BNO.lookAt(camera.position); });
    POST.push(() => { YSCR.visible = p < 0.62; if (YSCR.visible) { camCard(YSCR, 1.2, 0.42, 0.4, 0.3); YSCR.redraw('ph', (c, W, H) => { c.fillStyle = '#0a0a12'; rr(c, 6, 6, W - 12, H - 12, 34); c.fill(); c.strokeStyle = '#f5f5f7'; c.lineWidth = 8; c.stroke(); TXT(c, 'MY COINS', W / 2, 80, 44, '#ffffff');
        c.fillStyle = '#f2c230'; c.beginPath(); c.arc(W / 2, 200, 70, 0, 7); c.fill(); c.strokeStyle = '#8a5a10'; c.lineWidth = 7; c.stroke(); TXN(c, '₿', W / 2 + 3, 206, 96, '#8a5a10'); TXT(c, 'KEPT ON AN', W / 2, 320, 36, '#c8c8d4'); TXT(c, 'EXCHANGE', W / 2, 362, 40, GOLD);
        pill(c, 30, 430, W - 60, 110, '#2a2a3a', '#07070c'); TXT(c, 'WITHDRAW', W / 2, 485, 50, '#ffffff'); }); YSCR.scale.multiplyScalar(E('back.out(1.8)', clamp(p / 0.12)) + 0.001); } }); }

  C[0] += Math.sin(t * 1.7) * 0.006 + Math.sin(t * 37) * SHK; C[1] += Math.sin(t * 2.3 + 1) * 0.006 + Math.cos(t * 41) * SHK;
  camera.position.set(...C); camera.lookAt(L[0] + Math.sin(t * 37) * SHK * 0.5, L[1], L[2]); camera.updateProjectionMatrix();
  BOSSMON.visible = false; GBOARD.visible = false; if (!(sh.set === 'globe' && name !== 'globe')) PCARD.visible = false; FLIGHT.visible = false; YSCR.visible = false;
  POST.forEach(f => f());
  SHOOT(t, S, L, { ...GRADE[sh.set] });
}
window.FILM = { render };
window.FILM_READY = true;
