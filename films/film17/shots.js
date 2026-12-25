// ---------- shots ----------
const GRADE = { hall: { warm: -0.02, bloom: 0.9, sat: 1.1, contrast: 0.4 }, control: { warm: 0.0, bloom: 0.9, sat: 1.1 }, desert: { warm: 0.08, bloom: 0.9, sat: 1.12 }, office: { warm: 0.05, bloom: 0.6, sat: 1.1 },
  void: { bloom: 1.1, sat: 1.18, air: 0, contrast: 0.42 }, globe: { bloom: 1.1, sat: 1.2, air: 0 }, room: { bloom: 0.9, sat: 1.15, warm: 0.02 } };
const S = {
  hookHall: { set: 'hall', ease: 'out', c0: [2.3, 0.55, 2.2], c1: [1.7, 0.75, 1.3], l0: [-0.6, 1.7, -5], l1: [-0.4, 1.6, -5], fov: 58 },
  hookBurst: { set: 'hall', antic: 0.08, c0: [2.15, 1.35, 1.2], c1: [2.5, 1.5, 1.9], l0: [0.72, 1.3, -1.2], l1: [0.72, 1.35, -1.2], fov: 52 },
  hookScreen: { set: 'control', ease: 'drift', fov: 50 },
  natanz: { set: 'desert', ease: 'reveal', c0: [7, 16, 30], c1: [3.2, 3.0, 11], l0: [0, 3, -16], l1: [0, 1.8, -9], fov: 50 },
  hall: { set: 'hall', ease: 'drift', c0: [-2.9, 2.6, 2.0], c1: [-0.9, 1.7, 0.9], l0: [1.0, 1.1, -4], l1: [0.8, 1.3, -5], fov: 54 },
  spin: { set: 'hall', antic: 0.05, look: { aperture: 0 }, c0: [-0.05, 2.75, 0.05], c1: [-0.35, 2.55, -0.45], l0: [-0.72, 2.0, -1.2], l1: [-0.72, 2.05, -1.2], fov: 50 },
  airgap: { set: 'void', ease: 'drift', c0: [0.6, 2.0, 7.4], c1: [0.3, 1.95, 6.4], l0: [0.2, 1.85, 0], l1: [0.2, 1.9, 0], fov: 52 },
  gate: { set: 'desert', antic: 0.06, c0: [2.6, 1.7, 3.4], c1: [1.7, 1.55, 2.2], l0: [0.2, 1.4, -3.2], l1: [0.3, 1.45, -3.2], fov: 54 },
  contractor: { set: 'office', ease: 'drift', c0: [-1.0, 1.55, 2.4], c1: [-0.6, 1.45, 1.9], l0: [0.1, 1.15, -0.8], l1: [0.15, 1.15, -0.8], fov: 50 },
  usb: { set: 'office', antic: 0.05, fov: 46 },
  travel: { set: 'void', ease: 'sine', fov: 54 },
  wait: { set: 'hall', ease: 'drift', fov: 48 },
  watch: { set: 'hall', ease: 'sine', look: { aperture: 0 }, c0: [-4.3, 2.05, 0.8], c1: [-4.2, 2.0, 0.7], l0: [1.5, 1.2, -5], l1: [-1.0, 1.3, -5.5], fov: 56 },
  attack: { set: 'hall', antic: 0.1, fov: 48 },
  slow: { set: 'hall', ease: 'drift', look: { aperture: 0 }, c0: [2.9, 3.1, -2.0], c1: [2.4, 2.9, -2.2], l0: [-1.0, 1.9, -1.6], l1: [-1.2, 1.9, -1.7], fov: 52 },
  shake: { set: 'hall', antic: 0.06, c0: [1.5, 1.5, 0.6], c1: [1.0, 1.6, 1.4], l0: [-0.4, 1.4, -2.4], l1: [-0.4, 1.5, -2.4], fov: 56 },
  record: { set: 'void', ease: 'drift', c0: [24.2, 2.2, 5.9], c1: [24.0, 2.05, 5.2], l0: [24.0, 1.4, -0.4], l1: [24.0, 1.45, -0.4], fov: 54 },
  loop: { set: 'void', ease: 'sine', c0: [24.7, 2.7, 1.4], c1: [23.7, 2.6, 1.0], l0: [24, 2.35, -4], l1: [24, 2.3, -4], fov: 54 },
  heist: { set: 'control', ease: 'drift', c0: [-1.0, 1.25, 5.6], c1: [-0.7, 1.3, 5.1], l0: [0.15, 1.5, 3.5], l1: [0.15, 1.5, 3.4], fov: 54 },
  allNormal: { set: 'control', antic: 0.04, fov: 46 },
  broken: { set: 'hall', ease: 'drift', c0: [4.8, 1.6, -1.9], c1: [4.4, 1.55, -2.3], l0: [-0.6, 0.9, -2.2], l1: [-1.0, 0.9, -2.2], fov: 50 },
  thousand: { set: 'hall', ease: 'reveal', c0: [1.6, 5.2, 4.2], c1: [2.6, 3.4, 3.4], l0: [2.4, 1.0, -3.5], l1: [3.6, 1.3, -2.4], fov: 56 },
  minsk: { set: 'office', ease: 'reveal', c0: [43.5, 1.4, 8.5], c1: [41.2, 1.9, 4.2], l0: [40, 3.0, -4], l1: [40, 3.3, -4], fov: 52 },
  call: { set: 'office', antic: 0.05, c0: [-1.1, 1.5, 2.3], c1: [-0.75, 1.45, 1.85], l0: [-0.05, 1.2, -0.8], l1: [0.12, 1.25, -0.85], fov: 48 },
  crash: { set: 'office', ease: 'drift', fov: 44, look: { insert: 1 } },
  code: { set: 'office', antic: 0.05, c0: [-1.0, 1.5, 1.95], c1: [-0.9, 1.5, 1.7], l0: [0.1, 1.2, -0.7], l1: [0.1, 1.22, -0.7], fov: 50 },
  holes: { set: 'void', ease: 'sine', fov: 54 },
  certs: { set: 'void', antic: 0.05, c0: [36.3, 1.85, 11.8], c1: [36.0, 1.8, 11.0], l0: [36, 1.75, 6], l1: [36, 1.75, 6], fov: 52 },
  escape: { set: 'void', antic: 0.05, c0: [49.8, 1.8, 4.0], c1: [49.3, 1.7, 3.5], l0: [47.4, 0.9, -0.6], l1: [47.0, 1.0, -0.8], fov: 54 },
  spread: { set: 'void', ease: 'reveal', c0: [53.0, 2.2, 3.2], c1: [53.4, 4.4, 4.0], l0: [52.6, 0.6, -2.5], l1: [52.8, 0.4, -3.2], fov: 56 },
  globe: { set: 'globe', ease: 'drift', c0: [0.3, 2.5, 6.4], c1: [0.0, 2.6, 5.6], l0: [0, 2.6, 0], l1: [0, 2.7, 0], fov: 54 },
  weapon: { set: 'void', antic: 0.05, c0: [60.7, 2.3, 5.4], c1: [60.25, 2.15, 4.4], l0: [60, 2.0, 0], l1: [60, 2.05, 0], fov: 52 },
  who: { set: 'void', ease: 'drift', c0: [60.3, 1.9, -1.4], c1: [60.0, 2.0, -2.2], l0: [60, 2.1, -6], l1: [60, 2.15, -6], fov: 52 },
  unconfirmed: { set: 'void', antic: 0.06, c0: [66.2, 1.85, 4.2], c1: [66.0, 1.8, 3.5], l0: [66, 1.75, 0], l1: [66, 1.75, 0], fov: 50 },
  youQ: { set: 'room', ease: 'drift', c0: [-0.55, 1.4, 2.0], c1: [-0.4, 1.38, 1.55], l0: [0.0, 1.2, -1.0], l1: [0.02, 1.25, -1.0], fov: 52 },
  youPick: { set: 'room', ease: 'sine', c0: [-1.2, 1.5, 2.4], c1: [0.3, 1.6, 2.5], l0: [0.0, 1.55, -0.8], l1: [0.0, 1.6, -0.8], fov: 54 },
  endLoop: { set: 'hall', ease: 'drift', c0: [1.6, 0.8, 1.2], c1: [2.3, 0.55, 2.2], l0: [-0.4, 1.6, -5], l1: [-0.6, 1.7, -5], fov: 58 },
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
const typing = (t, k = 0) => ({ armL: [-0.95 + 0.06 * Math.sin(t * 17 + k), 0.06], armR: [-0.95 + 0.06 * Math.sin(t * 19 + 1 + k), -0.06], elL: 0.75 + 0.15 * Math.sin(t * 17 + k), elR: 0.75 + 0.15 * Math.sin(t * 19 + 1 + k) });
const v3a = v => [v.x, v.y, v.z];
function camFromScreen(m, d, dy = 0, dx = 0) { m.updateWorldMatrix(true, false); const p = V3(); m.getWorldPosition(p); const n = V3(0, 0, 1).transformDirection(m.matrixWorld), r = V3(1, 0, 0).transformDirection(m.matrixWorld); return { c: p.clone().addScaledVector(n, d).addScaledVector(r, dx).add(V3(0, dy, 0)), l: p }; }
let SHK = 0;
// screen-locked cameras
{ const a = camFromScreen(BIGS, 1.7, 0.05, 0.05); Object.assign(S.hookScreen, { c0: v3a(a.c), c1: [0.35, 1.5, 6.3], l0: v3a(a.l), l1: [0.0, 1.35, 3.6] });
  const e = camFromScreen(BIGS, 2.1, 0.04, -0.12), f = camFromScreen(BIGS, 1.9, 0.02, 0.02); Object.assign(S.allNormal, { c0: v3a(e.c), c1: v3a(f.c), l0: v3a(e.l), l1: v3a(f.l) });
  const g = camFromScreen(OSCR, 1.35, 0.0, 0.06), h = camFromScreen(OSCR, 1.3, 0.0, 0.0); Object.assign(S.crash, { c0: v3a(g.c), c1: v3a(h.c), l0: v3a(g.l), l1: v3a(h.l) }); }
// the PLC (worm's hiding place): cameras in front of it
const PLCW = (x, y, z) => v3a(PLC.localToWorld(V3(x, y, z)));
PLC.updateWorldMatrix(true, true);
Object.assign(S.wait, { c0: PLCW(-0.1, 1.85, 3.2), c1: PLCW(-0.3, 1.85, 2.6), l0: PLCW(-0.3, 1.6, 0), l1: PLCW(-0.3, 1.6, 0) });
Object.assign(S.attack, { c0: PLCW(1.2, 1.6, 2.5), c1: PLCW(0.5, 1.95, 1.95), l0: PLCW(0.0, 2.1, 0.1), l1: PLCW(0.0, 2.15, 0.1) });
TOWERPC.updateWorldMatrix(true, true); { const tw = (x, y, z) => v3a(TOWERPC.localToWorld(V3(x, y, z))); Object.assign(S.usb, { c0: tw(-0.15, 0.62, 0.95), c1: tw(-0.08, 0.5, 0.7), l0: tw(0, 0.4, 0.15), l1: tw(0, 0.38, 0.2) }); }
// boards that live in the hall
const RPMB = boardMesh(hall, 1, 0.5, 600, 300, () => {}); RPMB.visible = false; RPMB.renderOrder = 15;
const drawRPM = (c, W, H, n, sub, col) => { pill(c, 8, 8, W - 16, H - 16, 'rgba(8,10,22,0.95)', col); TXT(c, fmt(n), W / 2 - 30, 120, 120, col); TXT(c, 'RPM', W - 80, 145, 44, '#b8b8c4'); TXT(c, sub, W / 2, 235, 54, '#ffffff'); };
const COUNT1K = boardMesh(hall, 1.9, 1.05, 760, 420, () => {}); COUNT1K.visible = false;
const HB = CFS[5]; // the front-row centrifuge that bursts in the hook
const USBP = USB.clone(); office.add(USBP); USBP.scale.setScalar(1.0);
const SCANDRAW = (c, W, H, t, day) => { c.clearRect(0, 0, W, H); c.strokeStyle = 'rgba(255,176,46,0.95)'; c.lineWidth = 8; const L = 70;
  for (const [x, y, sx, sy] of [[40, 160, 1, 1], [W - 40, 160, -1, 1], [40, H - 330, 1, -1], [W - 40, H - 330, -1, -1]]) { c.beginPath(); c.moveTo(x, y + sy * L); c.lineTo(x, y); c.lineTo(x + sx * L, y); c.stroke(); }
  const yl = 200 + ((t * 260) % (H - 560)); c.fillStyle = 'rgba(255,176,46,0.18)'; c.fillRect(40, yl, W - 80, 6);
  c.font = '500 34px "JetBrains Mono"'; c.fillStyle = '#ffb02e'; c.textAlign = 'left'; c.fillText('● WATCHING', 70, 215); c.textAlign = 'right'; c.fillText('DAY ' + day + '/13', W - 70, 215);
  for (let i = 0; i < 3; i++) { const x = 170 + i * 120 + 18 * Math.sin(t * 1.3 + i), y = 560 + 40 * Math.sin(t * 0.9 + i * 2); c.strokeStyle = 'rgba(255,176,46,0.85)'; c.lineWidth = 4; c.strokeRect(x - 48, y - 120, 96, 240); c.font = '500 24px "JetBrains Mono"'; c.textAlign = 'center'; c.fillStyle = '#ffb02e'; c.fillText(['63,000', 'OK', 'OK'][i], x, y - 135); } };

function cfState(t, o = {}) { const wob = o.wob ?? 0, sp = o.speed ?? 1; CFS.forEach((c, i) => { const ph = rnd(i * 3.3) * 6.28, w = wob * (0.4 + 0.6 * rnd(i + 0.7)); c.rot.visible = !(o.gone && o.gone(i)); c.rot.rotation.set(w * Math.sin(t * (17 + rnd(i) * 9) + ph), 0, w * Math.cos(t * (19 + rnd(i + 2) * 7) + ph));
    c.sp.rotation.y = (o.spin ?? t * 9) * sp + ph; c.lamp.material = (o.red && o.red(i)) ? (Math.sin(t * 12 + i) > -0.2 ? LAMPM.r : LAMPM.o) : LAMPM.g; }); }
function alarm(t, on) { HALLWARN.forEach((g, i) => { g.dome.material = on ? LAMPM.r : LAMPM.o; g.beam.material.opacity = on ? 0.12 : 0; g.beam.rotation.y = t * 6 + i; g.beam.rotation.z = 0.5 * Math.sin(t * 6 + i); }); hallRed.intensity = on ? 14 + 10 * Math.sin(t * 8) : 0; }

function render(t) {
  const { name, p, local, s: SH } = shotAt(t); const sh = S[name];
  for (const k in SETS) SETS[k].visible = k === sh.set || (sh.set === 'control' && k === 'hall');
  sky.visible = stars.visible = false; scene.fog = null; redL.intensity = 0; warmL.intensity = 0; SHK = 0.002;
  amb.color.set(0xe4e2ff); amb.intensity = 1.0; key.color.set(0xfff4e4); key.intensity = 2.0; keyFrom(3, 8, 8, 0, 1.5, 0); rim.intensity = 1.2; rim.color.set(0x9fc8ff); rim.position.set(-5, 6, -6);
  const k = sh.ease === 'sine' ? E('sine.inOut', p) : sh.ease === 'reveal' ? E('back.out(1.2)', p) : sh.ease === 'drift' ? antic(p, 0.03) : sh.ease === 'out' ? E('expo.out', p) : antic(p, sh.antic ?? 0.035);
  let C = sh.c0 ? lerp3(sh.c0, sh.c1, k) : [0, 1.6, 4], L = sh.l0 ? lerp3(sh.l0, sh.l1, k) : [0, 1.4, 0]; camera.fov = lerp(sh.fov, sh.fov1 ?? sh.fov, k);
  const POST = [];
  SCAN.visible = false; RPMB.visible = false; COUNT1K.visible = false; CALC.visible = false;

  // ================= HALL =================
  if (sh.set === 'hall' || sh.set === 'control') { scene.background = new THREE.Color(0x10161c); amb.color.set(0xd0e0ff); amb.intensity = 0.95; keyFrom(2, 9, 3, 0, 0, -4); key.intensity = 1.5; key.color.set(0xf0f6ff); rim.color.set(0x6ab0ff); rim.intensity = 1.0; rim.position.set(-4, 5, -12); hallFill.intensity = 6;
    SHARDS.upd(-1); SPARKS.upd(-1); HB.rot.visible = true; CART.visible = false; PILE.visible = false; WORMH.visible = false; TECHS.forEach(b => b.g.visible = false);
    const alarmOn = ['hookHall', 'hookBurst', 'shake', 'heist', 'endLoop', 'hookScreen'].includes(name); alarm(t, alarmOn); if (alarmOn) { amb.intensity = 0.7; hallFill.intensity = 3; }
    if (name === 'hookHall' || name === 'endLoop') { const HX = CFS[4]; cfState(t, { wob: 0.055, speed: 2.5, red: i => rnd(i + 9) < 0.55 }); SHK = 0.006 + (name === 'hookHall' ? 0.03 * hit(p, 0, 0.25) : 0);
      if (name === 'hookHall') { const tb = local - 0.52 * SH.dur; if (tb >= 0) { HX.rot.visible = false; SHARDS.position.copy(HX.position); SHARDS.upd(tb); SPARKS.position.copy(HX.position); SPARKS.upd(tb); SHK += 0.035 * hit(p, 0.52, 0.25); redL.color.set(0xffa040); redL.position.set(HX.position.x, 1.4, HX.position.z + 0.6); redL.distance = 6; redL.intensity = 30 * hit(p, 0.52, 0.3); } }
      TECHS.forEach((b, i) => { if (i === 2) { b.g.visible = false; return; } const fl = name === 'hookHall' ? hit(p, 0.52, 0.3) : 0; at(b, [-0.36, 1.08][i], 0, -2.2, [0.5, -0.4][i]); pose(b, { t: t + i, expr: 'shock', armL: [-2.5 - 0.3 * fl, -0.35 - 0.4 * fl], armR: [-2.5 - 0.3 * fl, 0.35 + 0.4 * fl], elL: 1.9 - fl, elR: 1.9 - fl, lean: -0.08 - 0.15 * fl, squash: 0.06 * fl, look: [0.3, 0.3], turn: 0.3, sway: 0.05 * Math.sin(t * 9 + i) }); }); }
    if (name === 'hookBurst') { const tb = local - 0.3 * SH.dur; cfState(t, { wob: 0.05 + 0.05 * clamp(p * 3), speed: 2.5, red: i => true }); HB.rot.rotation.set(0.12 * Math.sin(t * 40) * clamp(p * 3), 0, 0.12 * Math.cos(t * 37) * clamp(p * 3));
      if (tb >= 0) { HB.rot.visible = false; SHARDS.position.copy(HB.position); SHARDS.upd(tb); SPARKS.position.copy(HB.position); SPARKS.upd(tb); SHK = 0.004 + 0.05 * hit(p, 0.3, 0.25); redL.color.set(0xffa040); redL.position.set(0.72, 1.4, -0.6); redL.distance = 5; redL.intensity = 30 * hit(p, 0.3, 0.3); } else SHK = 0.008; }
    if (name === 'hall') { cfState(t, {}); TECHS.forEach((b, i) => { const x = lerp([-0.7, 2.0, -1.2][i], [0.5, 0.9, 0.0][i], E('power2.out', p)); at(b, x, 0, [-2.2, -4.2, -6.2][i], i === 1 ? -Math.PI / 2 : Math.PI / 2); pose(b, { t: t + i, walk: t * 7 + i, expr: 'calm', look: [i ? -0.3 : 0.3, 0] }); }); }
    if (name === 'spin' || name === 'slow') { const c = CFS[3]; const rpm = name === 'spin' ? 63000 : Math.round(lerp(84600, 120, E('power2.out', clamp((p - 0.08) / 0.7))));
      cfState(t, { spin: name === 'spin' ? t * 14 : (local * lerp(22, 1, clamp(p * 1.3))), red: i => name === 'slow' && i === 3 }); c.sp.rotation.y = name === 'spin' ? t * 16 : 22 * local - 15 * local * local / 2 * 0.5;
      RPMB.visible = true; POST.push(() => { camCard(RPMB, 1.2, 0, 0.5, 0.62); RPMB.material.depthTest = false; }); RPMB.lookAt(camera.position); RPMB.redraw(name + Math.round(rpm / 100), (cc, W, H) => drawRPM(cc, W, H, rpm, name === 'spin' ? '✓ NORMAL' : (p > 0.75 ? 'ALMOST STOPPED' : 'SLOWING…'), name === 'spin' ? GRN : AMB));
      }
    if (name === 'wait' || name === 'watch' || name === 'attack') { cfState(t, { wob: name === 'attack' ? 0.012 * p : 0, speed: name === 'attack' ? 1 + 1.6 * p : 1 }); amb.intensity = 0.55; hallFill.intensity = 2; key.intensity = 0.8;
      WORMH.visible = true; const day = Math.min(13, 1 + Math.floor(clamp(p / 0.85) * 12.999));
      if (name === 'wait') { WORMH.upd(t, { eye: 'amber', open: 0.35 + 0.1 * Math.sin(t * 2), light: 1.5, look: [0.4, -0.1] }); CALC.visible = true; CALC.position.copy(PLC.localToWorld(V3(-0.62, 2.0, 0.15))); CALC.quaternion.copy(PLC.quaternion); CALC.rotateZ(0.05); CALC.redraw('d' + day, (c, W, H) => drawCal(c, W, H, day)); CALC.scale.setScalar(1 + 0.08 * hit((p * 13) % 1, 0, 0.15)); }
      if (name === 'watch') { WORMH.visible = false; POST.push(() => { camCard(SCAN, 1.0, 0, 0, 1.0); SCAN.renderOrder = 20; SCAN.material.depthTest = false; SCAN.redraw('s' + Math.round(t * 15), (c, W, H) => SCANDRAW(c, W, H, t, 13)); }); TECHS.forEach((b, i) => { if (i > 1) return; at(b, lerp(-1.5, 0.6, p) + i * 1.2, 0, -2.2 - i * 2, Math.PI / 2); pose(b, { t: t + i, walk: t * 7 + i, expr: 'calm' }); }); }
      if (name === 'attack') { const sn = clamp((p - 0.22) / 0.1); WORMH.upd(t, { eye: sn > 0.5 ? 'red' : 'amber', open: lerp(0.4, 1.0, E('back.out(3)', sn)), light: lerp(1.5, 6, sn), look: [0, 0.15], squash: -0.15 * hit(p, 0.25, 0.2) }); SHK = 0.002 + 0.02 * hit(p, 0.27, 0.2);
        const rpm = Math.round(lerp(63000, 84600, E('power2.in', clamp((p - 0.3) / 0.6)))); RPMB.visible = true; RPMB.position.copy(PLC.localToWorld(V3(0.0, 2.75, -0.1))); RPMB.redraw('a' + Math.round(rpm / 200), (cc, W, H) => drawRPM(cc, W, H, rpm, rpm > 80000 ? 'TOO FAST!' : 'SPEEDING UP', rpm > 80000 ? REDC : AMB)); POST.push(() => RPMB.lookAt(camera.position)); RPMB.scale.setScalar(0.75); RPMB.material.depthTest = true; } }
    if (name === 'shake') { cfState(t, { wob: lerp(0.03, 0.085, p), speed: 3, red: i => rnd(i + 3) < 0.7 }); SHK = 0.012; const rc = antic(clamp((p - 0.15) / 0.5), 0.12);
      TECHS.forEach((b, i) => { if (i === 2) { b.g.visible = false; return; } at(b, [-0.36, 1.8][i], 0, [-2.4, -4.4][i], [0.4, -0.3][i]); pose(b, i === 0 ? { t, expr: 'shock', armL: [lerp(-0.4, -2.6, rc), -0.5], armR: [lerp(-0.4, -2.6, rc), 0.5], elL: lerp(0.4, 2.1, rc), elR: lerp(0.4, 2.1, rc), lean: lerp(0, -0.18, rc), look: [0.3, 0.3], turn: 0.35, sweat: true } : { t: t + i, expr: 'worry', armL: [-2.6, -0.5], armR: [-2.6, 0.5], elL: 2.1, elR: 2.1, look: [0, 0.4] }); }); }
    if (name === 'broken') { cfState(t, { red: i => i === 13 || i === 16, gone: i => i === 13 && p > 0.2 }); const tb = local - 0.2 * SH.dur; if (tb >= 0) { SHARDS.position.copy(CFS[13].position); SHARDS.upd(tb, 0.7); SPARKS.position.copy(CFS[13].position); SPARKS.upd(tb); SHK = 0.004 + 0.03 * hit(p, 0.2, 0.25); } CART.visible = true; CART.position.set(lerp(-2.6, -0.9, antic(p, 0.06)), 0, -2.2); CART.rotation.y = Math.PI / 2;
      TECHS.forEach((b, i) => { if (i > 1) { b.g.visible = false; return; } const x = CART.position.x + (i ? 0.95 : -0.95); at(b, x, 0, -2.2, Math.PI / 2); pose(b, { t: t + i, walk: t * 6 + i * 3, expr: i ? 'worry' : 'sad', armL: [-1.1, -0.1], armR: [-1.1, 0.1], elL: 0.4, elR: 0.4, look: [0, -0.3], turn: i ? -0.5 : 0.4 }); }); }
    if (name === 'thousand') { cfState(t, { gone: i => rnd(i + 21) < 0.42, red: i => true }); PILE.visible = true; COUNT1K.visible = true; COUNT1K.position.set(3.6, 2.6, -2.3); const n = Math.round(1000 * E('power2.out', clamp((p - 0.1) / 0.6))); COUNT1K.redraw('c' + Math.round(n / 10), (c, W, H) => { pill(c, 8, 8, W - 16, H - 16, 'rgba(8,10,22,0.95)', '#ff3b50'); TXT(c, p > 0.72 ? '≈1,000' : fmt(n), W / 2, 160, 160, '#ff5a6a'); TXT(c, 'MACHINES DESTROYED', W / 2, 320, 58, '#ffffff'); }); POST.push(() => COUNT1K.lookAt(camera.position));
      TECHS.forEach((b, i) => { if (i === 2) { b.g.visible = false; return; } at(b, 3.0 + i * 1.3, 0, -1.4, -0.3 + i * 0.5); pose(b, { t: t + i, expr: 'sad', armL: [-0.2, -0.15], armR: [-0.2, 0.15], nod: -0.25, look: [0, -0.5] }); }); }
  }

  // ================= CONTROL ROOM =================
  if (sh.set === 'control') { scene.background = new THREE.Color(0x10161c); ctrlL.intensity = 3; ctrlW.intensity = 6; amb.intensity = 0.8; key.intensity = 1.2; keyFrom(1, 6, 9, 0, 1, 3);
    cfState(t, { wob: name === 'allNormal' ? 0 : 0.06, speed: 3, red: i => rnd(i + 3) < 0.7 }); TECHS.forEach(b => b.g.visible = false);
    CLD.material = Math.sin(t * 8) > 0 ? LAMPM.r : LAMPM.o;
    SCRS.forEach((g, i) => { g.scr.draw('c' + i + Math.floor(t * 2) % 2, (c, W, H) => CASC(c, W, H, { title: 'CASCADE ' + (i + 1), l1: 'SPEED   63,000 RPM', l2: 'STATUS  NORMAL' })); g.scr.upd(t); });
    BIGS.draw('st' + (name === 'heist' ? 1 : 0), (c, W, H) => STATUS(c, W, H, { loop: name === 'heist' })); BIGS.upd(t);
    at(OP, 0, 0, 3.55, 0); const sip = name === 'heist' ? E('back.out(2)', clamp((p - 0.1) / 0.3)) * (1 - E('power2.inOut', clamp((p - 0.62) / 0.25))) : 0; const nodF = name === 'hookScreen' ? hit(p, 0.7, 0.3) : 0;
    OPMUG.visible = name !== 'hookScreen' || true; MUG.visible = false;
    pose(OP, { t, sit: true, expr: name === 'heist' ? (p > 0.55 ? 'happy' : 'calm') : 'calm', turn: name === 'heist' ? lerp(0.5, 0.1, sip) : -0.5, look: name === 'heist' ? [lerp(0.7, 0.0, sip), 0.05] : [-0.7, -0.05], nod: 0.12 * nodF, armR: [lerp(-0.7, -1.75, sip), 0.25], elR: lerp(1.5, 2.2, sip), armL: [-0.55, -0.12], elL: 1.2, lean: -0.08 });
  }

  // ================= DESERT =================
  if (sh.set === 'desert') { scene.background = new THREE.Color(0x3a2a5a); sky.visible = true; setSky(0x2a2a6a, 0x8a5a8a, 0xffa860); scene.fog = new THREE.Fog(0xe0907a, 30, 140);
    amb.color.set(0xffd0c0); amb.intensity = 0.95; key.color.set(0xffb070); key.intensity = 2.2; keyFrom(30, 10, -60, 0, 0, 0); rim.color.set(0x8a7aff); rim.intensity = 1.0; desL.intensity = 10; SEARCH.rotation.y = 0.5 * Math.sin(t * 0.8); SEARCH.rotation.z = 0.4;
    NOSIGN.visible = name === 'gate'; const close = name === 'gate' ? E('power3.out', clamp((p - 0.15) / 0.35)) : 1; GATEB.position.x = lerp(-4.3, 0, close); if (name === 'gate') SHK = 0.002 + 0.02 * hit(p, 0.5, 0.2);
    if (name === 'natanz') { at(GUARD, lerp(-1.2, 0.6, p), 0, -1.5, Math.PI / 2); pose(GUARD, { t, walk: t * 6, expr: 'calm', look: [0.3, 0] }); }
    else { at(GUARD, 0.9, 0, -1.9, -0.25); const cross = E('back.out(1.6)', clamp((p - 0.5) / 0.25)); pose(GUARD, { t, expr: p > 0.5 ? 'angry' : 'focus', armL: [lerp(-0.2, -1.2, cross), lerp(-0.15, 0.6, cross)], armR: [lerp(-0.2, -1.2, cross), lerp(0.15, -0.6, cross)], elL: lerp(0.3, 1.9, cross), elR: lerp(0.3, 1.9, cross), look: [0.3, 0.05], turn: 0.25, nod: 0.05 * hit(p, 0.55, 0.3) }); }
  }

  // ================= OFFICE =================
  if (sh.set === 'office') { scene.background = new THREE.Color(0xa8c8e8); amb.color.set(0xfff2e0); amb.intensity = 1.05; key.color.set(0xffeed8); key.intensity = 1.8; keyFrom(1.5, 6, 5, 0, 1, -1); rim.color.set(0xffe0a0); rim.intensity = 1.0; rim.position.set(0, 4, -6); offL.intensity = 6; scrLo.intensity = 2;
    const ctr = name === 'contractor' || name === 'usb'; VIEW.redraw(ctr ? 'desert' : 'summer', (c, W, H) => drawView(c, W, H, ctr ? 'desert' : 'summer')); OSCR.flick = 0; OWORM.visible = false; USBP.visible = false; OCH.visible = name !== 'minsk';
    CON.g.visible = ctr; ANA.g.visible = !ctr && name !== 'minsk'; HAND.position.set(0, 0, 0); HAND.rotation.set(0, 0, 0); if (HAND.parent !== OPHONE) OPHONE.add(HAND);
    if (name === 'contractor') { at(CON, 0, 0, -1.0, 0); const wq = (p * 1.2) % 1; OSCR.draw('w' + Math.floor(p * 12), (c, W, H) => { c.fillStyle = '#e8eef6'; c.fillRect(0, 0, W, H); c.fillStyle = '#2a4a8a'; c.fillRect(0, 0, W, 50); TXT(c, 'PLANT ORDERS.xls', W / 2, 26, 30, '#ffffff', 'center', 'Inter', 600); for (let r = 0; r < 7; r++) { c.fillStyle = r % 2 ? '#d8e0ec' : '#f4f7fb'; c.fillRect(20, 70 + r * 38, W - 40, 36); } const x = lerp(-60, W + 60, (p * 1.1) % 1), y = 170; c.fillStyle = '#1d2030'; c.beginPath(); c.ellipse(x, y, 46, 26, 0, 0, 7); c.fill(); c.fillStyle = '#ffb02e'; c.beginPath(); c.arc(x + 34, y - 4, 10, 0, 7); c.fill(); c.strokeStyle = '#5aff7a'; c.lineWidth = 4; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(x - 10 + i * 12, y, 18, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); } });
      pose(CON, { t, sit: true, expr: 'calm', turn: 0.55, look: [0.7, -0.15], ...typing(t), twist: 0.15 }); }
    if (name === 'usb') { at(CON, 0, 0, -1.0, 0); pose(CON, { t, sit: true, expr: 'calm', turn: 0.5, look: [0.6, -0.4] }); USBP.visible = true; const ins = E('power3.out', clamp(p / 0.25)); const P0 = TOWERPC.localToWorld(V3(0, 0.36, 0.3)), P1 = TOWERPC.localToWorld(V3(0, 0.36, 0.27)); USBP.position.copy(P0.clone().lerp(P1, ins)); USBP.quaternion.copy(TOWERPC.quaternion); USBP.rotateX(Math.PI); USBP.rotateZ(Math.PI / 2); USBP.scale.setScalar(1.5);
      OWORM.visible = p < 0.86; const wk = clamp((p - 0.15) / 0.6); const A = TOWERPC.localToWorld(V3(0, 0.5, -0.18)), B = TOWERPC.localToWorld(V3(0, 0.5, 0.2)), Cw = TOWERPC.localToWorld(V3(0, 0.37, 0.36)); const pos = wk < 0.75 ? A.clone().lerp(B, wk / 0.75) : B.clone().lerp(Cw, (wk - 0.75) / 0.25); pos.y += wk >= 0.75 ? 0.06 * Math.sin((wk - 0.75) / 0.25 * Math.PI) : 0; OWORM.position.copy(pos); OWORM.quaternion.copy(TOWERPC.quaternion); OWORM.upd(t, { walk: wk < 0.75 ? t * 14 : null, eye: 'amber', look: [0, 0.3] }); OWORM.scale.setScalar(1 - clamp((p - 0.78) / 0.08) * 0.9); }
    if (name === 'minsk') { CON.g.visible = ANA.g.visible = false; sky.visible = true; setSky(0x4a8ad8, 0x8ac0f0, 0xf0f4ff); key.position.set(45, 12, 10); key.target.position.set(40, 0, -6); key.target.updateMatrixWorld(); key.intensity = 2.2; }
    if (name === 'call' || name === 'code' || name === 'crash') { at(ANA, 0, 0, -1.0, 0); }
    if (name === 'call') { const pick = E('back.out(1.4)', clamp((p - 0.42) / 0.22)); const rng_ = p < 0.42; HAND.position.set(0.02 * Math.sin(t * 60) * (rng_ ? 1 : 0), 0.015 * Math.abs(Math.sin(t * 40)) * (rng_ ? 1 : 0), 0);
      if (pick > 0.02) { const hw = ANA.hands[0]; if (HAND.parent !== hw && pick > 0.3) { hw.add(HAND); } if (HAND.parent === hw) { HAND.position.set(0, -0.1, 0.05); HAND.rotation.set(0, 0, Math.PI / 2); } }
      OSCR.draw('idle', (c, W, H) => { c.fillStyle = '#0a1420'; c.fillRect(0, 0, W, H); TXT(c, 'NEW REPORT', W / 2, H / 2 - 30, 56, '#9adfff'); TXT(c, 'from IRAN', W / 2, H / 2 + 40, 44, '#ffffff'); });
      pose(ANA, { t, sit: true, expr: p > 0.6 ? 'focus' : 'calm', talk: p > 0.68 ? 1 : 0, noSync: true, armL: pick > 0.02 ? [lerp(-0.2, -1.35, pick), lerp(-0.15, -0.3, pick)] : [-0.6, -0.1], elL: lerp(0.6, 1.9, pick), armR: [-0.7, 0.1], elR: 1.2, turn: lerp(-0.45, 0.1, pick), look: [lerp(-0.6, 0.2, pick), -0.1] }); }
    if (name === 'crash') { const ph = Math.floor(local * 3.2) % 3; OSCR.flick = ph === 2 ? 0.8 : 0; OSCR.draw('cr' + ph, (c, W, H) => { if (ph === 2) { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); TXT(c, 'RESTARTING…', W / 2, H / 2, 56, '#9a9aa6', 'center', 'JetBrains Mono', 500); return; } c.fillStyle = '#1a3aa8'; c.fillRect(0, 0, W, H); TXT(c, ':(', 90, 80, 90, '#ffffff', 'left'); TXT(c, 'SYSTEM ERROR', W / 2, 190, 64, '#ffffff'); TXT(c, ph ? 'CRASH #' + (12 + Math.floor(local * 3.2)) : 'CRASHED AGAIN', W / 2, 270, 44, '#c8d8ff'); }); pose(ANA, { t, sit: true, expr: 'worry', turn: 0.5, look: [0.6, -0.1] }); }
    if (name === 'code') { const q = local * 40; OSCR.draw('cd' + Math.floor(q), (c, W, H) => { c.fillStyle = '#0a0f18'; c.fillRect(0, 0, W, H); c.font = '500 22px "JetBrains Mono"'; c.textAlign = 'left'; c.textBaseline = 'top'; for (let r = 0; r < 14; r++) { const ln = Math.floor(q) + r; c.fillStyle = (ln % 7 === 3) ? '#ff5a6a' : '#7dffa0'; let s = ''; for (let j = 0; j < 30; j++) s += '0123456789ABCDEF'[Math.floor(rnd(ln * 31 + j) * 16)] + (j % 2 ? ' ' : ''); c.fillText(s, 16, 12 + r * 24); } c.fillStyle = 'rgba(29,32,48,0.92)'; c.beginPath(); c.ellipse(W * 0.62, H * 0.5, 120, 66, 0, 0, 7); c.fill(); c.fillStyle = '#ff2a3a'; c.beginPath(); c.arc(W * 0.62 + 88, H * 0.47, 22, 0, 7); c.fill(); c.strokeStyle = '#ff3b50'; c.lineWidth = 5; c.strokeRect(W * 0.62 - 150, H * 0.5 - 90, 300, 180); TXT(c, 'UNKNOWN', W * 0.62, H * 0.5 + 120, 30, '#ff5a6a'); });
      const lean = E('back.out(1.6)', clamp((p - 0.2) / 0.3)); pose(ANA, { t, sit: true, expr: p > 0.35 ? 'shock' : 'focus', turn: 0.55, look: [0.75, -0.1], lean: lerp(0, 0.18, lean), armL: [-0.9, 0.05], armR: [-0.9, -0.05], elL: 0.9, elR: 0.9, twist: 0.2 * lean }); }
    OSCR.upd(t);
  }

  // ================= VOID =================
  if (sh.set === 'void') { const act = ['holes', 'certs'].includes(name) ? [0x9a6aff, 0x0c0620] : ['escape', 'spread'].includes(name) ? [0xff4a5a, 0x1a0508] : ['weapon', 'who', 'unconfirmed'].includes(name) ? [0xffb020, 0x140d02] : [0x3de8ff, 0x060a1a]; VFLOOR.material.color.set(act[0]); scene.background = new THREE.Color(act[1]); scene.fog = new THREE.Fog(act[1], 10, 34); amb.color.set(0xb8c8ff); amb.intensity = 0.9; key.color.set(0xd8e8ff); key.intensity = 1.4; rim.color.set(0x3de8ff); rim.intensity = 1.6; voidL.intensity = 8; voidL.position.set(C[0], 3, C[2] - 1);
    keyFrom(C[0] + 3, 8, C[2] + 4, C[0], 1, C[2] - 4); BITS.children.forEach((m, i) => { m.rotation.set(t + i, t * 0.7 + i, 0); m.position.y = 0.5 + ((rnd(i + 1) * 9 + t * 0.2 * (0.5 + rnd(i))) % 9); });
    VW.visible = false; VWS.forEach(w => w.visible = false); AGAP.x.visible = false; SHADOWS.visible = name === 'who';
    if (name === 'airgap') { AGAP.cloud.position.y = 3.0 + 0.08 * Math.sin(t * 1.5); pop(AGAP.x, (p - 0.3) / 0.2, 1); AGAP.gap.scale.setScalar(1 + 0.06 * Math.sin(t * 6)); SHK = 0.002 + 0.012 * hit(p, 0.33, 0.2); }
    if (name === 'travel') { const z = lerp(5, -6.4, E('sine.inOut', p)), y = 1.0 + 0.15 * Math.sin(t * 3); BIGUSB.position.set(0, y, z); BIGUSB.rotation.set(0.08 * Math.sin(t * 2.2), Math.PI, 0.06 * Math.sin(t * 2.7)); VW.visible = true; VW.position.set(12, y + 0.12, z + 0.25); VW.rotation.y = Math.PI; VW.upd(t, { eye: 'amber', open: 1, look: [0, 0.1], roll: 0.06 * Math.sin(t * 2.7) });
      const op = clamp((p - 0.6) / 0.3); BDL.position.x = lerp(-0.6, -1.5, E('power2.out', op)); BDR.position.x = lerp(0.6, 1.5, E('power2.out', op)); C = [12 + lerp(1.9, 1.1, p), y + lerp(1.0, 0.7, p), z + lerp(2.6, 2.2, p)]; L = [12, y + 0.35, z - 0.8]; }
    else { BDL.position.x = -0.6; BDR.position.x = 0.6; }
    if (name === 'record') { VW.visible = true; VW.position.set(24.4, 0, 0.7); VW.rotation.y = -0.9; const press = E('back.out(2)', clamp((p - 0.18) / 0.15)); VW.upd(t, { eye: 'amber', open: 1, look: [0.6, -0.2], nod: 0.25 * press * (1 - clamp((p - 0.5) / 0.2)), hop: 0.05 * hit(p, 0.25, 0.2) });
      REELS.forEach((r, i) => { r.rotation.z = p > 0.25 ? -(local - 0.25) * 5 * (i ? 1.2 : 1) : 0; }); RECL.visible = p > 0.25 && Math.sin(t * 8) > -0.3; const sec = Math.min(21, Math.floor(clamp((p - 0.25) / 0.7) * 21.99));
      RECB.redraw('r' + sec + (p > 0.25), (c, W, H) => { pill(c, 8, 8, W - 16, H - 16, 'rgba(8,10,22,0.95)', '#ff3b50'); TXT(c, (p > 0.25 ? '● REC  ' : '■  ') + '0:' + String(sec).padStart(2, '0'), W / 2, H / 2 - 10, 100, p > 0.25 ? '#ff5a6a' : '#ffffff'); }); POST.push(() => RECB.lookAt(camera.position));
      RCRT.scr.draw('n', (c, W, H) => CASC(c, W, H, { title: 'NORMAL READINGS', l1: 'SPEED   63,000 RPM', l2: 'PRESSURE OK' })); RCRT.scr.upd(t); }
    REC.children.forEach(o => { if (o !== LOOPG) o.visible = name !== 'loop'; });
    if (name === 'loop') { LOOPG.ticks.forEach((s, i) => { const q = (t * 0.35 + i / 10) % 1, pt = LOOPG.curve.getPointAt(q); s.position.copy(pt); s.lookAt(LOOPG.localToWorld(LOOPG.curve.getPointAt((q + 0.01) % 1).clone()).sub(LOOPG.position).add(LOOPG.position)); });
      VW.visible = true; VW.position.set(24, 2.95, -4); VW.rotation.y = 0.3 * Math.sin(t * 0.8); VW.upd(t, { eye: 'green', open: 0.75, look: [0, 0.2], roll: 0.15 * Math.sin(t * 1.6) }); }
    if (name === 'holes') { VW.visible = true; const q = E('none', p) * 4.2; const i = Math.min(3, Math.floor(q)), f = q - i, z = 1.2 - q * 2.2, hx = k2 => (k2 % 2 ? 0.6 : -0.6); const x = lerp(i ? hx(i - 1) : hx(0), hx(i), E('sine.inOut', clamp(f * 1.4))); VW.position.set(36 + x, 1.2 - 0.38 + 0.25 * Math.abs(Math.sin(f * Math.PI)), z); VW.rotation.y = Math.PI + (hx(i) - x) * 0.6; VW.upd(t, { walk: t * 16, eye: 'amber', open: 1 });
      SHW.forEach((w, j) => { w.children[1].material.color.set(j < q - 0.35 ? 0x5aff7a : 0xff3b50).multiplyScalar(2.4); }); C = [36 + lerp(3.4, 2.8, p), 3.4, lerp(4.6, 3.6, p)]; L = [36 + x * 0.3, 1.2, lerp(-1.5, -3.5, p)]; }
    if (name === 'certs') { pop(STOLEN, (p - 0.38) / 0.16, 1); STOLEN.scale.multiplyScalar(1 + 0.4 * (1 - clamp((p - 0.38) / 0.1))); SHK = 0.002 + 0.02 * hit(p, 0.42, 0.2); CERTA.position.y = 1.9 + 0.03 * Math.sin(t * 2); CERTB.position.y = 1.6 + 0.03 * Math.sin(t * 2 + 1); }
    if (name === 'escape') { VW.visible = true; const q = E('power1.in', p); VW.position.set(lerp(48.6, 46.5, q), 0, lerp(1.2, -0.6, q)); VW.rotation.y = -2.2; VW.upd(t, { walk: t * 18, eye: 'amber', open: 1, look: [0.2, 0] }); VW.scale.setScalar(1); EXITO.material.color.setScalar(1.3 + 0.6 * Math.sin(t * 5) ** 2);
      VWS.forEach((w, i) => { if (i > 2) return; w.visible = p > 0.35 + i * 0.12; w.position.set(lerp(49.4, 46.6, clamp((p - 0.35 - i * 0.12) * 2)) + i * 0.3, 0, lerp(1.6, -0.6, clamp((p - 0.35 - i * 0.12) * 2)) + i * 0.4); w.rotation.y = -2.2; w.upd(t + i, { walk: t * 18 + i, eye: 'amber' }); }); }
    if (name === 'spread') { PCS.forEach((g, i) => { const on = p > 0.1 + (i % 6 + Math.floor(i / 6)) * 0.07; g.s.material.color.set(on ? 0xff3b50 : 0x0a1a2a); if (on) g.s.material.color.multiplyScalar(1.6 + 0.6 * Math.sin(t * 9 + i)); });
      VWS.forEach((w, i) => { const g = PCS[(i * 5) % 24], on = p > 0.1 + ((i * 5) % 6 + Math.floor(((i * 5) % 24) / 6)) * 0.07; w.visible = on; w.position.copy(g.position).add(ESC.position).add(V3(0, 0.86, 0.02)); w.scale.setScalar(0.5); w.rotation.y = 0.3 * Math.sin(t + i); w.upd(t + i, { eye: 'red', open: 1, hop: 0.06 * Math.abs(Math.sin(t * 5 + i)) }); }); }
    if (name === 'weapon') { VW.visible = true; VW.position.set(60, 1.05, 0); VW.scale.setScalar(0.85); VW.rotation.y = 0.25 * Math.sin(t * 0.7); VW.upd(t, { eye: 'red', open: 1, look: [0, 0.15], light: 4 }); MSPOT.material.opacity = 0.14; }
    else VW.scale.setScalar(1);
    if (name === 'who') { at(SH1, -0.7, 0, 0, 0.15); at(SH2, 0.7, 0, 0, -0.15); pose(SH1, { t, expr: 'calm', armL: [-0.1, -0.1], armR: [-0.1, 0.1] }); pose(SH2, { t: t + 2, expr: 'calm', armL: [-0.15, -0.1], armR: [-0.15, 0.1] }); pop(QM1, (p - 0.15) / 0.15, 1); pop(QM2, (p - 0.25) / 0.15, 1); QM1.position.set(-0.7, 2.35 + 0.05 * Math.sin(t * 3), 0.2); QM2.position.set(0.7, 2.45 + 0.05 * Math.sin(t * 3 + 1), 0.2); pop(REPORT, (p - 0.4) / 0.15, 1); BACKL.material.color.set(0x3de8ff).multiplyScalar(0.9 + 0.2 * Math.sin(t * 2)); }
    if (name === 'unconfirmed') { pop(NEVER, (p - 0.3) / 0.14, 1); NEVER.scale.multiplyScalar(1 + 0.5 * (1 - clamp((p - 0.3) / 0.1))); SHK = 0.002 + 0.022 * hit(p, 0.34, 0.2); }
  }

  // ================= GLOBE =================
  if (sh.set === 'globe') { scene.background = new THREE.Color(0x03060f); amb.intensity = 0.8; GLOBE.rotation.y = -1.6 + t * 0.12 - 0.35; GLOBE.rotation.x = 0.35; const q = E('power2.out', clamp((p - 0.05) / 0.75)); drawGlobe(q);
    const n = Math.round(100000 * q); GCOUNT.redraw('g' + Math.round(n / 500) + (p > 0.82), (c, W, H) => drawCount(c, W, H, p > 0.82 ? '≈100,000' : fmt(n), p > 0.82)); POST.push(() => GCOUNT.lookAt(camera.position));
    GW.position.set(0, 1.9 + 1.5 + 0.02, 0); GW.rotation.y = 0.6 * Math.sin(t * 0.8); GW.upd(t, { eye: 'red', open: 1, walk: t * 10, look: [0, 0.2] }); }

  // ================= ROOM =================
  if (sh.set === 'room') { scene.background = new THREE.Color(0x14123a); amb.color.set(0xe0d8ff); amb.intensity = 0.95; keyFrom(2, 7, 7, 0, 1.5, -1); key.intensity = 1.3; rim.color.set(0xb04aff); rim.intensity = 1.4; RLAMP.intensity = 7; RLEDL.intensity = 4; BYES.visible = BNO.visible = false;
    at(YOU, 0, 0, -1.15, 0); const grab = name === 'youQ' ? E('back.out(1.5)', clamp((p - 0.35) / 0.25)) : 1; const inHand = grab > 0.55;
    if (inHand) { if (RUSB.parent !== YOU.hands[1]) YOU.hands[1].add(RUSB); RUSB.position.set(0, -0.09, 0.06); RUSB.rotation.set(-0.3, 0, 0.3); RUSB.scale.setScalar(1.6); } else { if (RUSB.parent !== room) room.add(RUSB); RUSB.position.set(0.3, 0.795, -0.4); RUSB.rotation.set(0, 0.6, 0); RUSB.scale.setScalar(1.6); }
    if (name === 'youQ') pose(YOU, { t, sit: true, expr: p > 0.6 ? 'smirk' : 'focus', armR: [lerp(-0.8, -1.55, grab), lerp(0.1, 0.25, grab)], elR: lerp(0.8, 1.7, grab), armL: [-0.7, -0.1], elL: 1.1, look: p > 0.6 ? [0, 0.05] : [-0.25, -0.6], nod: p > 0.6 ? 0 : 0.25, turn: p > 0.6 ? 0 : -0.2, tilt: p > 0.6 ? 0.12 : 0 });
    if (name === 'youPick') { const hy = spring(Math.max(0, local - 0.08 * SH.dur), 2.0, 0.45), hn = spring(Math.max(0, local - 0.28 * SH.dur), 2.0, 0.45), tn = 0.45 * hy - 0.85 * hn; pose(YOU, { t, sit: true, expr: 'happy', armR: [-1.55 + 0.25 * Math.sin(t * 4), 0.3], elR: 1.4, armL: [-0.4, -0.2], elL: 0.8, turn: -tn, tilt: 0.1 * tn, look: [-tn * 1.2, 0.35] }); pop(BYES, (p - 0.08) / 0.15, 1); BYES.position.set(-0.55, 2.2, -0.6); BYES.rotation.z = 0.08; pop(BNO, (p - 0.28) / 0.15, 1); BNO.position.set(0.45, 1.95, -0.55); BNO.rotation.z = -0.08; }
  }

  C[0] += Math.sin(t * 1.7) * 0.008 + Math.sin(t * 37) * SHK; C[1] += Math.sin(t * 2.3 + 1) * 0.008 + Math.cos(t * 41) * SHK;
  camera.position.set(...C); camera.lookAt(L[0] + Math.sin(t * 37) * SHK * 0.5, L[1], L[2]); camera.updateProjectionMatrix();
  POST.forEach(f => f());
  SHOOT(t, S, L, { ...GRADE[sh.set] });
}
window.FILM = { render };
window.FILM_READY = true;
