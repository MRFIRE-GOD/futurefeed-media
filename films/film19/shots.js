// ---------- shots ----------
const GRADE = { moon: { warm: -0.02, bloom: 0.9, sat: 1.05, contrast: 0.45, air: 0, vignette: 0.5 }, cock: { warm: 0.02, bloom: 1.0, sat: 1.12, contrast: 0.4, near: 0.45 }, mocr: { warm: 0.05, bloom: 0.8, sat: 1.08 },
  void: { bloom: 1.15, sat: 1.2, air: 0, contrast: 0.42 }, weave: { warm: 0.08, bloom: 0.8, sat: 1.12 }, room: { bloom: 0.9, sat: 1.15, warm: 0.02 } };
const BRX0 = 50; // back room offset in the mocr set
const S = {
  hookCock: { set: 'cock', ease: 'out', c0: [0.18, 1.5, -1.3], c1: [0.05, 1.5, -0.88], l0: [0, 1.44, 0.55], l1: [0, 1.46, 0.55], fov: 78 },
  hookLM: { set: 'moon', track: 1, antic: 0.06, lm0: [-4, 66, 110], lm1: [-3, 61, 96], tilt: 0.55, c0: [13, 63, 100], c1: [10, 60, 89], l0: [-4, 68, 109], l1: [-3, 63, 95], fov: 50, earth: [-0.18, 0.28], look: { aperture: 0 } },
  dsky: { set: 'cock', antic: 0.08, look: { insert: 1, near: 0.95 }, c0: [0.12, 1.62, 0.5], c1: [0.04, 1.48, 0.36], l0: [0.03, 1.05, -0.03], l1: [0.03, 1.05, -0.03], fov: 46 },
  faces: { set: 'cock', ease: 'drift', c0: [0.75, 1.55, -0.6], c1: [0.55, 1.6, -0.75], l0: [-0.05, 1.62, 0.55], l1: [0.0, 1.62, 0.55], fov: 60 },
  radio: { set: 'cock', antic: 0.05, c0: [0.05, 1.58, -0.95], c1: [-0.1, 1.6, -0.78], l0: [-0.4, 1.52, 0.55], l1: [-0.4, 1.54, 0.55], fov: 50 },
  hWide: { set: 'mocr', ease: 'reveal', c0: [6.5, 6.2, 9], c1: [3.5, 4.2, 6.5], l0: [0, 3, -9], l1: [0, 3.2, -9], fov: 60 },
  abortBtn: { set: 'cock', antic: 0.06, look: { insert: 1, near: 0.95 }, c0: [0.3, 1.25, 0.95], c1: [0.18, 1.12, 0.78], l0: [0, 0.86, 0.2], l1: [0, 0.85, 0.2], fov: 44 },
  earthFar: { set: 'moon', track: 1, ease: 'drift', lm0: [-6, 52, 70], lm1: [-5, 50, 64], tilt: 0.45, c0: [-26, 4.5, -18], c1: [-25, 4.8, -20], l0: [-6, 18, 60], l1: [-6, 20, 58], fov: 52, earth: [0.12, 0.2], look: { aperture: 0 } },
  bales: { set: 'mocr', antic: 0.05, c0: [0.9, 1.55, -7.4], c1: [0.45, 1.5, -6.5], l0: [0, 1.32, -4.15], l1: [0, 1.34, -4.15], fov: 50 },
  balesClose: { set: 'mocr', ease: 'drift', c0: [-0.75, 1.5, -5.6], c1: [-0.6, 1.48, -5.35], l0: [0, 1.38, -4.15], l1: [0, 1.38, -4.15], fov: 46 },
  sim: { set: 'mocr', ease: 'drift', c0: [1.2, 2.2, -1.6], c1: [0.8, 2.0, -2.4], l0: [0, 3.4, -9], l1: [0, 3.6, -9], fov: 56 },
  simAbort: { set: 'mocr', antic: 0.1, c0: [-1.2, 1.7, -6.2], c1: [-0.8, 1.6, -5.6], l0: [0, 1.3, -4.15], l1: [0, 1.32, -4.15], fov: 50 },
  wrong: { set: 'mocr', ease: 'drift', look: { aperture: 0 }, c0: [-1.6, 1.8, -6.6], c1: [-1.2, 1.75, -6.0], l0: [0.4, 1.5, -3.4], l1: [0.4, 1.5, -3.4], fov: 54 },
  gWrite: { set: 'mocr', ease: 'reveal', c0: [BRX0 + 0.9, 1.9, -2.6], c1: [BRX0 + 0.4, 1.55, -2.3], l0: [BRX0 - 0.25, 1.15, -0.4], l1: [BRX0 - 0.25, 1.2, -0.4], fov: 54 },
  list: { set: 'mocr', antic: 0.05, look: { insert: 1 }, c0: [BRX0 - 0.3, 1.5, -0.62], c1: [BRX0 - 0.34, 1.3, -0.72], l0: [BRX0 - 0.35, 0.76, -0.86], l1: [BRX0 - 0.35, 0.76, -0.86], fov: 46 },
  gCheck: { set: 'mocr', antic: 0.05, look: { insert: 1 }, c0: [BRX0 - 0.42, 1.2, -0.66], c1: [BRX0 - 0.36, 1.12, -0.74], l0: [BRX0 - 0.35, 0.76, -0.9], l1: [BRX0 - 0.35, 0.76, -0.92], fov: 42 },
  gSay: { set: 'mocr', antic: 0.05, c0: [BRX0 + 0.8, 1.5, -2.0], c1: [BRX0 + 0.5, 1.45, -1.7], l0: [BRX0 - 0.2, 1.3, -0.1], l1: [BRX0 - 0.2, 1.32, -0.1], fov: 50 },
  balesGo: { set: 'mocr', antic: 0.12, c0: [1.3, 1.35, -6.0], c1: [0.7, 1.5, -5.4], l0: [0, 1.45, -4.15], l1: [0, 1.45, -4.15], fov: 50 },
  cockGo: { set: 'cock', ease: 'drift', c0: [-0.3, 1.5, -1.05], c1: [-0.05, 1.55, -0.92], l0: [0, 1.36, 0.55], l1: [0, 1.38, 0.55], fov: 68 },
  dive: { set: 'void', ease: 'out', c0: [0.4, 13, 12], c1: [0.1, 1.9, 5.8], l0: [0, 1.6, -2], l1: [0, 1.5, -2], fov: 62 },
  junk: { set: 'void', antic: 0.04, c0: [2.4, 1.25, 4.6], c1: [1.6, 1.4, 4.4], l0: [0.4, 1.6, -2], l1: [0.4, 1.6, -2], fov: 62 },
  chip: { set: 'void', antic: 0.06, c0: [12.45, 0.5, 0.55], c1: [12.3, 0.55, 0.3], l0: [12.0, 0.4, -0.9], l1: [12.0, 0.42, -0.9], fov: 50 },
  photo: { set: 'void', ease: 'expo', c0: [11.0, 1.1, 1.9], c1: [12.8, 2.0, 4.6], l0: [12.0, 0.45, -0.9], l1: [13.4, 2.0, -2], fov: 56 },
  weave: { set: 'weave', ease: 'drift', c0: [2.4, 2.0, 0.7], c1: [1.3, 1.85, 0.25], l0: [0.2, 1.05, -1.6], l1: [-0.1, 1.05, -1.65], fov: 56 },
  weaveClose: { set: 'weave', antic: 0.05, look: { insert: 1, near: 0.3 }, c0: [0.6, 1.32, -1.38], c1: [0.48, 1.26, -1.46], l0: [0, 1.05, -1.75], l1: [0.02, 1.05, -1.75], fov: 46 },
  hamilton: { set: 'weave', antic: 0.05, c0: [-29.1, 1.7, 3.8], c1: [-29.4, 1.65, 3.0], l0: [-29.25, 1.75, -2.5], l1: [-29.3, 1.7, -2.5], fov: 60 },
  restart: { set: 'void', antic: 0.08, c0: [-0.3, 1.8, 5.0], c1: [-0.1, 1.7, 5.6], l0: [0, 1.5, -2], l1: [0, 1.5, -2], fov: 62 },
  keep: { set: 'void', ease: 'drift', c0: [-1.8, 1.1, 4.2], c1: [-1.2, 1.3, 4.6], l0: [0, 1.5, -2], l1: [0, 1.5, -2], fov: 62 },
  alarm2: { set: 'cock', antic: 0.1, c0: [-0.6, 1.3, -0.7], c1: [-0.45, 1.32, -0.85], l0: [-0.1, 1.5, 0.55], l1: [-0.1, 1.5, 0.55], fov: 64 },
  same: { set: 'mocr', antic: 0.06, c0: [BRX0 + 0.5, 1.5, -2.5], c1: [BRX0 + 0.3, 1.48, -2.2], l0: [BRX0 - 0.2, 1.35, -0.1], l1: [BRX0 - 0.2, 1.38, -0.1], fov: 50 },
  alarm3: { set: 'cock', antic: 0.08, look: { insert: 1, near: 0.95 }, c0: [-0.06, 1.66, 0.55], c1: [-0.02, 1.56, 0.46], l0: [0.05, 1.04, -0.04], l1: [0.05, 1.04, -0.04], fov: 46 },
  window: { set: 'moon', track: 1, ease: 'drift', lm0: [3, 22, 26], lm1: [3, 21, 21], tilt: 0.3, c0: [5, 27.5, 40], c1: [4.5, 26.5, 34], l0: [0, 2, -6], l1: [0, 1, -8], fov: 54, look: { aperture: 0 } },
  crater: { set: 'moon', ease: 'reveal', lm0: [3, 40, 30], lm1: [3, 40, 30], tilt: 0.3, c0: [10, 30, 30], c1: [6, 25, 21], l0: [0, 0, -1], l1: [0, 0, -3], fov: 54, look: { aperture: 0 } },
  manual: { set: 'cock', antic: 0.08, look: { near: 0.3 }, c0: [-0.05, 1.5, -0.95], c1: [-0.2, 1.45, -0.75], l0: [-0.48, 1.3, 0.35], l1: [-0.48, 1.32, 0.35], fov: 54 },
  skim: { set: 'moon', track: 1, ease: 'sine', lm0: [-1, 10, 6], lm1: [6, 8, -16], tilt: 0.18, c0: [19, 8.5, 9], c1: [21, 7.5, -13], l0: [-1, 7, 4], l1: [6, 6, -16], fov: 48, earth: [-0.2, 0.32], look: { aperture: 0 } },
  fuelH: { set: 'mocr', antic: 0.04, c0: [0.9, 2.1, -1.2], c1: [0.6, 2.0, -2.2], l0: [0, 3.6, -9], l1: [0, 3.8, -9], fov: 54 },
  dustLow: { set: 'moon', track: 1, ease: 'drift', lm0: [9.5, 6.0, -36], lm1: [10, 3.2, -38], tilt: 0.08, c0: [21, 1.1, -27], c1: [19.5, 1.0, -28.5], l0: [10, 4, -38], l1: [10, 3, -38], fov: 52, earth: [0.16, 0.34], look: { aperture: 0 } },
  fuel30: { set: 'cock', antic: 0.06, look: { insert: 1 }, c0: [0.7, 1.62, -0.3], c1: [0.75, 1.58, -0.35], l0: [1.05, 1.42, -0.9], l1: [1.05, 1.42, -0.9], fov: 52 },
  touch: { set: 'moon', ease: 'drift', lm0: [10, 1.0, -38], lm1: [10, 0, -38], tilt: 0.02, c0: [16.4, 0.75, -31.2], c1: [16.0, 0.6, -31.6], l0: [12.97, 0.25, -35.03], l1: [12.97, 0.2, -35.03], fov: 46, look: { aperture: 0.35 } },
  landed: { set: 'moon', antic: 0.06, lm0: [10, 0, -38], lm1: [10, 0, -38], tilt: 0, c0: [24, 2.5, -20], c1: [22, 6, -16], l0: [10, 4, -38], l1: [10, 5, -38], fov: 50, earth: [-0.08, 0.3], look: { aperture: 0 } },
  cheer: { set: 'mocr', antic: 0.06, c0: [0.3, 3.6, -8.4], c1: [0.0, 3.0, -7.8], l0: [0, 1.7, -3.6], l1: [0, 1.8, -3.6], fov: 62, look: { aperture: 0.25 } },
  breathe: { set: 'mocr', ease: 'drift', c0: [BRX0 + 0.7, 1.45, -1.9], c1: [BRX0 + 0.45, 1.4, -1.55], l0: [BRX0 - 0.2, 1.3, -0.1], l1: [BRX0 - 0.2, 1.28, -0.1], fov: 50 },
  youQ: { set: 'room', ease: 'drift', c0: [-0.6, 1.5, 2.6], c1: [-0.35, 1.45, 2.15], l0: [0.3, 1.15, -0.55], l1: [0.3, 1.2, -0.55], fov: 54 },
  endLoop: { set: 'cock', ease: 'drift', c0: [0.3, 1.48, -1.45], c1: [0.18, 1.5, -1.3], l0: [0, 1.42, 0.55], l1: [0, 1.44, 0.55], fov: 78 },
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
const alarmBlink = t => (Math.sin(t * Math.PI * 2 * 2.5) > -0.2 ? 1 : 0.15);
const HUDC = new THREE.Group(); scene.add(HUDC); // camera-pinned cards live in the scene, shown per shot
const STAMP = boardMesh(HUDC, 1, 0.42, 700, 294, () => {}); STAMP.visible = false; const STAMP2 = boardMesh(HUDC, 1, 0.5, 700, 350, () => {}); STAMP2.visible = false;
const PP = new THREE.Vector3();

function render(t) {
  const { name, p, local, s: SH } = shotAt(t); const sh = S[name];
  for (const k in SETS) SETS[k].visible = k === sh.set;
  sky.visible = false; stars.visible = false; scene.fog = null; redL.intensity = 0; warmL.intensity = 0; SHK = 0.002; HUDC.visible = true; STAMP.visible = STAMP2.visible = false;
  amb.color.set(0xe4e2ff); amb.intensity = 1.0; key.color.set(0xfff4e4); key.intensity = 2.0; keyFrom(3, 8, 8, 0, 1.5, 0); rim.intensity = 1.2; rim.color.set(0x9fc8ff); rim.position.set(-5, 6, -6);
  const k = sh.ease === 'sine' ? E('sine.inOut', p) : sh.ease === 'reveal' ? E('back.out(1.2)', p) : sh.ease === 'drift' ? antic(p, 0.03) : sh.ease === 'out' ? E('expo.out', p) : sh.ease === 'expo' ? E('expo.inOut', p) : antic(p, sh.antic ?? 0.035);
  let C = lerp3(sh.c0, sh.c1, k), L = lerp3(sh.l0, sh.l1, k); camera.fov = lerp(sh.fov, sh.fov1 ?? sh.fov, k);
  const POST = [];

  // ================= MOON =================
  if (sh.set === 'moon') { scene.background = new THREE.Color(0x000000); stars.visible = true; stars.material.opacity = 0.9;
    amb.color.set(0x8a90a8); amb.intensity = 0.35; key.color.set(0xfff6ea); key.intensity = 3.2; rim.color.set(0x6a8aff); rim.intensity = 0.5; rim.position.set(-20, 10, -40);
    const lp = lerp3(sh.lm0, sh.lm1, k); const gy = GH(lp[0], lp[2]); LM.position.set(lp[0], Math.max(gy - 0.1, gy - 0.1 + lp[1]), lp[2]);
    if (sh.track) { const d = [LM.position.x - lp[0], LM.position.y - lp[1], LM.position.z - lp[2]]; L = [L[0] + d[0], L[1] + d[1], L[2] + d[2]]; C = [C[0] + d[0], C[1] + d[1], C[2] + d[2]]; }
    LM.rotation.set(sh.tilt + 0.03 * Math.sin(t * 1.3), 0.15 * Math.sin(t * 0.4), 0.03 * Math.sin(t * 0.9)); LM.visible = !sh.win;
    const alt = lp[1], burn = name === 'landed' ? 0 : name === 'touch' ? 1 - clamp((p - 0.45) / 0.15) : 1; LM.flame.upd(t, burn * (0.75 + 0.25 * Math.sin(t * 31)), 1.6 + 0.6 * burn, 0.35, 0.7); LM.fl.intensity = 30 * burn;
    keyFrom(LM.position.x + 60, LM.position.y + 16, LM.position.z + 18, LM.position.x, LM.position.y, LM.position.z);
    // dust blown off the ground under the engine below ~12 m
    const dk = clamp((12 - alt) / 10) * burn; LM.dust.position.set(LM.position.x, GH(LM.position.x, LM.position.z) + 0.05, LM.position.z); LM.dust.upd(t, dk, 4 + 10 * dk);
    if (name === 'touch') { const tp = clamp((p - 0.42) / 0.5); LM.dust.upd(t, Math.max(dk * (1 - tp), 0.6 * hit(p, 0.45, 0.2)), 8); SHK = 0.002 + 0.02 * hit(p, 0.45, 0.12); }
    if (name === 'landed') LM.dust.upd(t, 0.25 * (1 - p), 9);
    if (sh.earth) { const f = new THREE.Vector3(...L).sub(new THREE.Vector3(...C)).normalize(), r2 = new THREE.Vector3().crossVectors(f, V3(0, 1, 0)).normalize(), u2 = new THREE.Vector3().crossVectors(r2, f); EARTH.position.copy(new THREE.Vector3(...C)).addScaledVector(f, 1500).addScaledVector(r2, 1500 * sh.earth[0]).addScaledVector(u2, 1500 * sh.earth[1]); EARTH.visible = true; EARTH.rotation.y = t * 0.02; } else EARTH.visible = false;
    if (name === 'hookLM') SHK = 0.004 + 0.012 * hit(local, 0, 0.3);
    if (name === 'skim') SHK = 0.003;
    WINF.visible = !!sh.win; if (sh.win) POST.push(() => { camCard(WINF, 0.55, 0, -0.06, 0.62); });
    if (name === 'crater') { POST.push(() => { MOONHUD.visible = true; camCard(MOONHUD, name === 'window' ? 0.5 : 1.2, 0, name === 'window' ? 0.58 : 0.5, 0.62); MOONHUD.redraw('mh' + name, (c, W, H) => { pill(c, 8, 8, W - 16, H - 16, 'rgba(8,8,14,0.9)', REDC, 8); TXT(c, 'BOULDERS', W / 2, H * 0.36, 100, '#ffffff'); TXT(c, 'AUTOPILOT → INTO THE CRATER', W / 2, H * 0.76, 32, '#ffb0b0'); }); MOONHUD.scale.multiplyScalar(E('back.out(1.8)', clamp((p - 0.25) / 0.15)) + 0.001); }); }
    else MOONHUD.visible = false;
  }

  // ================= COCKPIT =================
  if (sh.set === 'cock') { scene.background = new THREE.Color(0x05060a);
    const alarmOn = ['hookCock', 'dsky', 'faces', 'radio', 'abortBtn', 'alarm2', 'alarm3', 'endLoop'].includes(name), A = alarmOn ? alarmBlink(t) : 0;
    amb.color.set(0xb8c0d8); amb.intensity = 0.55; key.color.set(0xe8f0ff); key.intensity = 1.6; keyFrom(0.5, 3.5, -4, 0, 1.2, 0.5); rim.color.set(0x8ab0ff); rim.intensity = 0.8; rim.position.set(0, 2.5, 3);
    COCKL.intensity = 4; COCKW.intensity = 2.2; ALAMP.intensity = 4 * A; redL.position.set(0, 1.4, -0.3); redL.intensity = 0;
    MALARM.forEach(m => m.material.color.setRGB(0.4 + 2.4 * A, 0.35 + 0.4 * A, 0.35 + 0.3 * A));
    const code = name === 'alarm3' ? '1201' : alarmOn ? '1202' : null, rs = name === 'alarm3' || (name === 'alarm2' && p > 0.6) ? alarmBlink(t + 0.2) : 0;
    DSKY.redraw('d' + code + (A > 0.5) + rs + (name === 'cockGo' || name === 'manual' ? Math.floor(t * 3) : ''), (c, W, H) => drawDSKY(c, W, H, { code, alarm: A, restart: rs, r2: alarmOn ? '+00214' : '+0' + (2140 - Math.floor(t * 30) % 900), r3: '-000' + (58 - Math.floor(t * 4) % 40) }));
    DSKY.material.color.setScalar(1.0 + 0.4 * A);
    FUELG.redraw('f' + (name === 'fuel30' ? Math.floor(t * 4) % 2 : 0), (c, W, H) => { c.fillStyle = '#1a1c20'; c.fillRect(0, 0, W, H); TXT(c, 'DESCENT FUEL', W / 2, 36, 34, '#e8ecf0'); c.fillStyle = '#0a0a0c'; rr(c, 40, 70, 120, 250, 10); c.fill(); c.fillStyle = REDC; c.fillRect(48, 300, 104, 14); c.strokeStyle = '#c8ccd0'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(160, 80 + i * 46); c.lineTo(180, 80 + i * 46); c.stroke(); } seg7(c, '05', 205, 110, 92, '#ff8a6a', 'rgba(255,120,100,0.08)'); TXT(c, '%', 360, 160, 50, '#ff8a6a');
      const on = name === 'fuel30' ? Math.floor(t * 4) % 2 : 0; c.fillStyle = on ? '#ff3020' : '#3a1210'; rr(c, 200, 240, 180, 80, 10); c.fill(); TXT(c, 'LOW', 290, 280, 46, on ? '#fff' : '#7a3a3a'); });
    FUELG.material.color.setScalar(1.2);
    // the two men (CDR left, LMP right), facing the panel (-z)
    at(CDR, -0.4, 0, 0.55, Math.PI); at(LMP, 0.4, 0, 0.55, Math.PI);
    let pc = { t, expr: 'focus', look: [0.1, -0.35], nod: 0.12 }, pl = { t: t + 3, expr: 'focus', look: [-0.1, -0.35], nod: 0.12, blinkOff: 0.4 };
    if (name === 'hookCock' || name === 'endLoop') { const j = hit(local, 0, 0.25), k2 = name === 'hookCock' ? antic(clamp((p - 0.4) / 0.3), 0.2) : 0; pc = { t, expr: k2 > 0.5 ? 'worry' : 'shock', look: [lerp(0.25, 0.7, k2), lerp(-0.55, -0.1, k2)], turn: -0.35 * k2, nod: 0.18 - 0.1 * j - 0.1 * k2, armL: [lerp(-0.6, -1.4, k2), -0.1], elL: lerp(1.1, 0.5, k2), lean: -0.08 * j, squash: -0.03 * j }; pl = { t: t + 2, expr: 'shock', look: [lerp(-0.3, -0.7, k2), lerp(-0.55, -0.1, k2)], turn: 0.35 * k2, nod: 0.2 - 0.1 * k2, armR: [lerp(-0.7, -1.2, k2), 0.25], elR: lerp(1.2, 0.8, k2), blinkOff: 0.4 }; SHK = 0.003 + 0.02 * j; }
    if (name === 'dsky') { pc.expr = pl.expr = 'worry'; }
    if (name === 'faces') { const q = E('back.out(1.6)', clamp((p - 0.1) / 0.3)); pc = { t, expr: 'worry', look: [0.8 * q, -0.1], turn: -0.45 * q, nod: 0.05 }; pl = { t: t + 2, expr: 'worry', look: [-0.8 * q, -0.1], turn: 0.45 * q, nod: 0.05, armR: [-0.5 - 0.3 * q, 0.35], elR: 1.4, armL: [-0.4 - 0.2 * q, -0.3], elL: 1.2, tilt: 0.12 * q, blinkOff: 0.4 }; }
    if (name === 'radio') { const r = antic(clamp((p - 0.1) / 0.4), 0.15); pc = { t, expr: 'focus', talk: 0, look: [0.15, 0.05], nod: -0.02, armL: [lerp(-0.6, -2.2, r), -0.35], elL: lerp(0.8, 1.9, r) }; pl = { t: t + 2, expr: 'worry', look: [-0.5, -0.1], turn: 0.3 }; }
    if (name === 'abortBtn') { const r = antic(clamp((p - 0.05) / 0.6), 0.15); pc = { t, expr: 'worry', look: [0.3, -0.7], nod: 0.3, armL: [lerp(-0.2, -1.05, r), lerp(-0.15, 0.25, r)], elL: lerp(0.4, 0.5, r), grip: [0.3 * r, 0] }; }
    if (name === 'cockGo') { const q = E('back.out(1.8)', clamp((p - 0.15) / 0.3)); pc = { t, expr: q > 0.3 ? 'smirk' : 'focus', look: [0.1, -0.3], nod: 0.12 - 0.15 * Math.sin(Math.min(1, p * 1.6) * Math.PI * 2) * q }; pl = { t: t + 2, expr: q > 0.3 ? 'happy' : 'focus', look: [-0.6, 0], turn: 0.25 * q, armR: [lerp(-0.2, -1.5, q), 0.2], elR: lerp(0.3, 1.6, q), grip: [0, 1], blinkOff: 0.4 }; }
    if (name === 'alarm2') { const j = hit(local, 0.05, 0.25); pc = { t, expr: 'shock', look: [0.2, -0.6], nod: 0.2, lean: -0.06 * j, squash: -0.03 * j }; pl = { t: t + 2, expr: 'angry', look: [-0.2, -0.6], nod: 0.22, armR: [-0.9, 0.2], elR: 1.0 }; SHK = 0.003 + 0.02 * j; }
    if (name === 'manual') { const g = E('back.out(1.6)', clamp((p - 0.05) / 0.3)); pc = { t, expr: 'focus', look: [0.4, 0.3], nod: -0.1, armR: [lerp(-0.3, -0.95, g), lerp(0.1, -0.05, g)], elR: lerp(0.3, 0.75, g), grip: [0, g] }; HGRIP.rotation.set(0.15 * Math.sin(t * 3) * g, 0, 0.12 * Math.sin(t * 2.3 + 1) * g); }
    if (name === 'fuel30') { pc.expr = 'focus'; pl.expr = 'worry'; }
    pose(CDR, pc); pose(LMP, pl);
    if (alarmOn) { warmL.color.set(0xff3020); warmL.position.set(0.9, 1.4, -0.4); warmL.distance = 3.5; warmL.intensity = 4 * A; amb.color.set(A > 0.5 ? 0xe8c8c8 : 0xb8c0d8); COCKW.color.set(0xfff0e0); COCKW.position.set(-0.6, 1.6, -0.3); COCKW.intensity = 3.0; }
    else { warmL.color.set(0xffd8a8); warmL.position.set(0, 1.25, 0.1); warmL.distance = 3; warmL.intensity = 2.5; }
    if (name === 'manual') SHK = 0.004;
  }

  // ================= MISSION CONTROL =================
  if (sh.set === 'mocr') { scene.background = new THREE.Color(0x101418);
    const sim = ['sim', 'simAbort', 'wrong'].includes(name), back = C[0] > 30;
    amb.color.set(sim ? 0xc8d4ff : 0xe8e4d8); amb.intensity = back ? 0.75 : 0.9; key.color.set(0xfff0dc); key.intensity = 1.5; keyFrom(back ? BRX0 + 1 : 2, 6, back ? 2 : -6, back ? BRX0 : 0, 1, back ? 0 : -2); rim.color.set(0x9ab8ff); rim.intensity = 1.0; rim.position.set(0, 6, 8);
    SCRL.intensity = back ? 0 : 6; BRL.intensity = back ? 5 : 0;
    // the big screens
    const alarmTxt = sim ? (name === 'simAbort' || name === 'wrong' ? 'ABORT' : '1201') : ['hWide', 'bales', 'balesClose'].includes(name) ? '1202' : name === 'fuelH' ? (p < 0.55 ? '0:60' : '0:30') : name === 'cheer' ? 'LANDED' : null;
    const bc = name === 'cheer' ? LIME : name === 'fuelH' ? AMB : REDC, bl = alarmTxt && name !== 'cheer' && name !== 'fuelH' ? alarmBlink(t) : 1;
    BIGS[1].redraw('m' + alarmTxt + bl + sim + Math.floor(t * 2), (c, W, H) => drawMap(c, W, H, { sim, big: alarmTxt, bigCol: bc, alarm: bl, u: name === 'cheer' ? 1 : name === 'fuelH' ? 0.93 : 0.55 + 0.01 * Math.floor(t * 2) % 3 }));
    BIGS[0].redraw('a' + Math.floor(t * 4) + (name === 'fuelH'), (c, W, H) => drawData(c, W, H, { t, fuelRed: name === 'fuelH' })); BIGS[2].redraw('b' + Math.floor(t * 3), (c, W, H) => drawData(c, W, H, { t: t + 9 }));
    BIGS.forEach(m => m.material.color.setScalar(1.25));
    // controllers (backs to the camera in the wide, faces in the front shots)
    const stand = name === 'cheer' ? E('back.out(1.4)', clamp((p - 0.05) / 0.25)) : 0;
    CTRL.forEach((b, i) => { const [x, r] = SEATS[i]; at(b, x + 0.1 * rnd(i), TIERY[r], TIER[r] + 0.85, Math.PI); const lk = name === 'fuelH' || sim ? [0, 0.35] : undefined;
      if (stand > 0.02) { const s2 = clamp(stand * 1.3 - (i % 4) * 0.08), w = Math.sin(t * 9 + i) * 0.25; pose(b, { t: t + i, expr: 'happy', talk: 0.3, noSync: true, armL: [lerp(0, -2.8 - w, s2), -0.3], armR: [lerp(0, -2.8 + w, s2), 0.3], elL: 0.3, elR: 0.3, look: [0, 0.4] }); }
      else pose(b, { t: t + i * 0.7, sit: true, expr: name === 'fuelH' || name === 'hWide' ? 'worry' : 'focus', look: lk, nod: name === 'fuelH' ? -0.08 : 0.15, ...(i % 3 === 0 ? { armR: [-0.95, 0.05], elR: 0.8 } : {}) }); });
    at(BALES, 0, 0, -4.15, Math.PI); at(CAP, -2, TIERY[1], TIER[1] + 0.85, Math.PI); at(FD, 0.6, TIERY[2], TIER[2] + 0.6, Math.PI);
    let pb = { t, sit: true, expr: 'focus', look: [0, 0.35], nod: -0.05 };
    if (name === 'hWide') pb = { t, sit: true, expr: 'worry', look: [0, 0.4] };
    if (name === 'bales') { const q = E('back.out(1.6)', clamp((p - 0.25) / 0.3)); pb = { t, sit: true, expr: 'worry', look: [0, 0.35 - 0.2 * q], nod: -0.05 + 0.06 * q, armL: [-1.0, -0.1], elL: 1.6, armR: [-0.9, 0.1], elR: 1.0 }; }
    if (name === 'balesClose') pb = { t, sit: true, expr: 'worry', look: [0.15 * Math.sin(t * 2), 0.3], nod: -0.08, sweat: true, armR: [-1.1, 0.25], elR: 2.0 };
    if (name === 'sim') pb = { t, sit: true, expr: 'focus', look: [0, 0.4] };
    if (name === 'simAbort') { const q = antic(clamp((p - 0.05) / 0.5), 0.2); pb = { t, sit: true, expr: q > 0.3 ? 'angry' : 'worry', talk: q > 0.3 ? 1 : 0, noSync: true, look: [0, 0.2], lean: 0.15 * q, armR: [lerp(-0.6, -1.5, q), 0.1], elR: lerp(1.2, 0.2, q), pointR: q }; }
    if (name === 'wrong') { pb = { t, sit: true, expr: 'sad', look: [-0.2, -0.4], nod: 0.25 }; }
    if (name === 'balesGo') { const q = antic(clamp((p - 0.02) / 0.4), 0.2); pb = { t, sit: true, expr: q > 0.4 ? 'smirk' : 'focus', talk: 1, look: [0, 0.45], lean: 0.12 * q, armR: [lerp(-0.6, -1.9, q), 0.15], elR: lerp(1.2, 0.15, q), pointR: q }; }
    if (name === 'fuelH') pb = { t, sit: true, expr: 'worry', look: [0, 0.45], nod: -0.1, armL: [-1.2, -0.1], elL: 2.0 };
    if (name === 'cheer') { const s2 = clamp(stand * 1.2); pb = { t, expr: 'happy', talk: 0.4, noSync: true, armL: [lerp(0, -2.9, s2), -0.35], armR: [lerp(0, -2.9, s2), 0.35], elL: 0.25, elR: 0.25, look: [0, 0.4], bob: 0.05 * Math.abs(Math.sin(t * 8)) }; }
    if (!pb.sit) at(BALES, 0, 0, -4.15 + 0.3, Math.PI);
    pose(BALES, pb);
    pose(CAP, name === 'cheer' ? { t, expr: 'happy', talk: 1, look: [0, 0.3], armR: [-2.6, 0.3], elR: 0.3 } : { t: t + 5, sit: true, expr: name === 'fuelH' ? 'worry' : 'focus', talk: ['fuelH'].includes(name) ? 1 : 0, noSync: name === 'fuelH' ? false : true, look: [0, 0.4] });
    const fdq = name === 'wrong' ? antic(clamp((p - 0.05) / 0.5), 0.15) : 0;
    pose(FD, name === 'wrong' ? { t, expr: 'angry', talk: 1, noSync: true, turn: 0.35 * Math.sin(t * 9) * fdq, look: [0.3, -0.3], armL: [-0.9, -0.2], elL: 1.6, armR: [lerp(0, -1.3, fdq), 0.25], elR: 0.5, pointR: fdq } : name === 'cheer' ? { t, expr: 'happy', armL: [-2.8, -0.3], armR: [-2.8, 0.3], elL: 0.3, elR: 0.3, look: [0, 0.3] } : { t: t + 7, expr: 'focus', look: [0, 0.3], armL: [-0.4, -0.15], armR: [-0.4, 0.15], elL: 1.9, elR: 1.9 });
    if (name === 'cheer') { PAPERS.visible = true; PAPERS.upd(local - 0.2, 1); } else PAPERS.visible = false;
    if (name === 'wrong') POST.push(() => { STAMP.visible = true; camCard(STAMP, 1.2, 0, 0.45, 0.4); STAMP.redraw('wr', (c, W, H) => { c.save(); c.translate(W / 2, H / 2); c.rotate(-0.08); c.strokeStyle = REDC; c.lineWidth = 18; rr(c, -W / 2 + 20, -H / 2 + 20, W - 40, H - 40, 26); c.stroke(); TXT(c, 'WRONG CALL', 0, 0, 100, REDC); c.restore(); }); STAMP.scale.multiplyScalar(lerp(1.8, 1, E('expo.out', clamp((p - 0.35) / 0.15))) * (p > 0.35 ? 1 : 0.001)); });
    // back room
    at(GAR, -0.2, 0, -0.1, Math.PI); at(BRX[0], 2.2, 0, -0.1, Math.PI); at(BRX[1], -2.4, 0, -0.1, Math.PI);
    let pg = { t, sit: true, expr: 'focus', look: [0, -0.5], nod: 0.25 };
    if (name === 'gWrite') pg = { t, sit: true, expr: 'focus', look: [-0.1, -0.7], nod: 0.35, armL: [-0.75, 0.1], elL: 1.2, armR: [-0.85 + 0.04 * Math.sin(t * 13), -0.05], elR: 1.1 + 0.12 * Math.sin(t * 17) };
    if (name === 'gSay') { const q = antic(clamp((p - 0.5) / 0.3), 0.15); pg = { t, sit: true, expr: p > 0.5 ? 'smirk' : 'focus', talk: 1, look: [0.3, 0.1], nod: -0.05 + 0.2 * hit(t, WT('fine'), 0.3), armL: [lerp(-2.3, -1.1, q), lerp(-0.35, 0.3, q)], elL: lerp(2.0, 0.6, q), armR: [-0.7, 0.2], elR: 1.0 }; }
    if (name === 'same') { const q = antic(clamp((p - 0.05) / 0.4), 0.2); pg = { t, sit: true, expr: q > 0.4 ? 'smirk' : 'focus', talk: 1, look: [0.2, 0.3], lean: 0.12 * q, armR: [lerp(-0.6, -1.6, q), 0.3], elR: lerp(1.2, 0.4, q), pointR: q, armL: [-0.6, -0.2], elL: 1.2 }; }
    if (name === 'breathe') { const q = antic(clamp((p - 0.1) / 0.5), 0.15); pg = { t, sit: true, expr: q > 0.5 ? 'happy' : 'worry', look: [0, lerp(0.2, 0.7, q)], nod: lerp(0, -0.35, q), lean: lerp(0, -0.22, q), armL: [lerp(-0.6, -2.6, q), -0.4], elL: lerp(1, 2.2, q), armR: [lerp(-0.6, -2.5, q), 0.4], elR: lerp(1, 2.2, q), squash: -0.03 * Math.sin(Math.min(1, p * 1.4) * Math.PI) }; }
    pose(GAR, pg); BRX.forEach((b, i) => pose(b, { t: t + i * 3, sit: true, expr: name === 'breathe' ? 'happy' : 'focus', look: [i ? 0.4 : -0.4, 0], turn: name === 'breathe' ? (i ? 0.4 : -0.4) : 0 }));
    const hi = name === 'gCheck' ? E('power2.out', clamp((p - 0.25) / 0.45)) : 0; LISTP.redraw('l' + Math.round(hi * 20), (c, W, H) => drawList(c, W, H, { hi }));
    if (name === 'list' || name === 'gCheck') { LISTP.material.color.setScalar(1.0); warmL.color.set(0xfff0d0); warmL.position.set(BRX0 - 0.3, 1.6, -0.6); warmL.distance = 3; warmL.intensity = 3; }
    if (back) { warmL.color.set(0xffe0b0); warmL.position.set(BRX0 - 0.2, 1.6, -0.9); warmL.distance = 3.5; warmL.intensity = warmL.intensity || 2.5; }
    if (!back && name !== 'hWide' && name !== 'sim' && name !== 'fuelH') { warmL.color.set(0x9ad8ff); warmL.position.set(0, 1.6, -5.0); warmL.distance = 3; warmL.intensity = 3; } // screen glow on Bales' face
    if (name === 'cheer') SHK = 0.004;
    CONSOLE_SCR.forEach(m => m.material.color.setScalar(1.15));
  }

  // ================= INSIDE THE COMPUTER =================
  if (sh.set === 'void') { const act = name === 'dive' ? 0 : name === 'junk' ? 1 : name === 'restart' ? 2 : name === 'keep' ? 3 : 4;
    scene.background = new THREE.Color([0x0a0820, 0x1a0814, 0x101018, 0x061a10, 0x0a0a20][act]);
    amb.color.set([0x8a7aff, 0xff7a8a, 0xffffff, 0x7aff9a, 0x8a7aff][act]); amb.intensity = 0.7; key.intensity = 1.4; key.color.set(0xffffff); keyFrom(4, 8, 8, 0, 1, -2); rim.color.set([0x7a6aff, 0xff3b50, 0xffffff, 0x5aff7a, 0x7a6aff][act]); rim.intensity = 2.0; rim.position.set(-4, 5, -6); VL.intensity = 8; VL.color.set(rim.color);
    VFLASH.intensity = 0;
    // which boxes sit in which slot
    const place = (b, k, tIn, from) => { const e = E('back.out(1.4)', clamp(tIn)); b.visible = tIn > 0; const x0 = from ? from[0] : SLOTX(k), y0 = from ? from[1] : 4; b.position.set(lerp(x0, SLOTX(k), e), lerp(y0, 1.33, e) + (from ? 1.2 * Math.sin(e * Math.PI) : 0), 0.05); b.rotation.set(0, 0, (1 - e) * 1.5); };
    GOOD.forEach(b => b.visible = false); JUNK.forEach(b => b.visible = false);
    let led = k => 0, sign = ['ONLY 7 JOB SLOTS', '#f5f5f7', '#2a2a5a'];
    if (act <= 1 || act === 4) GOOD.forEach((b, i) => place(b, i, 1));
    if (act === 1) { const PM = [-1.8, 2.9]; for (let i = 0; i < 4; i++) place(JUNK[i], 3 + i, (p - 0.08 - i * 0.12) / 0.14, PM);
      for (let i = 4; i < 8; i++) { const tt2 = clamp((p - 0.6 - (i - 4) * 0.07) / 0.35); JUNK[i].visible = tt2 > 0; JUNK[i].position.set(lerp(-1.0, 2.6 + (i - 4) * 0.4, tt2), 1.9 + 0.5 * tt2 - 2.6 * tt2 * tt2, 1.0 + 0.6 * (i - 4) * tt2); JUNK[i].rotation.set(tt2 * 4, tt2 * 2, tt2 * 5); }
      const full = p > 0.56; led = k => (k < 3 ? 0 : full ? 2 : p > 0.08 + (k - 3) * 0.12 + 0.14 ? 1 : 0); if (full) { sign = ['1202 · NO ROOM', '#ffffff', '#8a1420']; SHK = 0.004 + 0.01 * hit(p, 0.56, 0.2); } }
    if (act === 2) { const f = hit(p, 0.18, 0.25); VFLASH.intensity = 60 * f; amb.intensity = 0.7 + 3 * f; sign = p < 0.18 ? ['1202 · NO ROOM', '#ffffff', '#8a1420'] : ['RESTART', '#111118', '#f5f5f7'];
      const out = clamp((p - 0.18) / 0.3); [...GOOD, ...JUNK.slice(0, 4)].forEach((b, i) => { const k = i < 3 ? i : i; b.visible = out < 1; const e = E('power2.in', out); b.position.set(SLOTX(k) + (i - 3) * 0.4 * e, 1.33 + 2.5 * e * (i < 3 ? 1 : 0.3), 0.05 + 3 * e * (i < 3 ? 0 : 1)); b.rotation.set(e * 2 * (i % 2 ? 1 : -1), 0, e * 3); }); }
    if (act === 3) { GOOD.forEach((b, i) => place(b, i, (p - 0.05 - i * 0.12) / 0.2)); led = k => (k < 3 && p > 0.15 + k * 0.12 ? 3 : 0); sign = p > 0.5 ? ['KEEP WHAT MATTERS', '#111118', LIME] : ['RESTART', '#111118', '#f5f5f7'];
      JUNK.slice(0, 4).forEach((b, i) => { const f2 = clamp((p - i * 0.06) / 0.5); b.visible = f2 < 1; b.position.set(SLOTX(3 + i) + 0.3 * f2, lerp(0.3, -0.8, f2), 1.0 + 0.5 * i); b.rotation.set(1 + f2, 0.4 * i, 2 + f2); b.scale.setScalar(1 - f2 * 0.6); }); }
    else JUNK.forEach(b => b.scale.setScalar(1));
    SLOTLED.forEach((m, k2) => { const s2 = led(k2); m.material.color.set(s2 === 2 ? (alarmBlink(t) > 0.5 ? 0xff3b50 : 0x401010) : s2 === 1 ? 0xff8a3a : s2 === 3 ? 0x5aff7a : 0x3a3a5a).multiplyScalar(2); });
    SHELFSIGN.material.color.setScalar(sign[2] === LIME ? 0.45 : 0.8); SHELFSIGN.redraw('s' + sign.join(), (c, W, H) => { pill(c, 10, 10, W - 20, H - 20, sign[2], '#07070c', 10); TXT(c, sign[0], W / 2, H / 2, 88, sign[1]); });
    SHELF.visible = act <= 3; RPIPE.visible = act <= 1; PHONE.visible = CHIP.visible = act === 4;
    if (act === 4) { CHIPL.scale.setScalar(name === 'photo' ? 1.6 : 0.95); CHIPL.position.set(name === 'photo' ? 0.75 : 0, name === 'photo' ? 0.9 : 0.62, 0); PHS.material.color.setScalar(1.15); amb.intensity = 0.9; keyFrom(16, 8, 8, 13, 1, -2); rim.position.set(10, 5, -6); }
    if (name === 'dive') SHK = 0.002;
  }

  // ================= WEAVING FLOOR + MIT OFFICE =================
  if (sh.set === 'weave') { scene.background = new THREE.Color(0x2a2418);
    amb.color.set(0xfff0dc); amb.intensity = 1.0; key.color.set(0xfff2dc); key.intensity = 1.6; keyFrom(2, 6, 5, 0, 1, -1.5); rim.color.set(0xffd8a0); rim.intensity = 1.0; WVL.intensity = 5; MITL.intensity = name === 'hamilton' ? 6 : 0;
    WEAVERS.forEach((b, i) => { const l = LOOMS[i]; at(b, l.position.x, 0, -0.85, Math.PI); const th = t * (2.2 + i * 0.3) + i * 2; pose(b, { t: t + i * 2, sit: true, expr: 'focus', look: [0.1 * Math.sin(th), -0.55], nod: 0.32, armL: [-1.1, 0.15], elL: 0.7, armR: [-1.05 + 0.12 * Math.sin(th), -0.1 + 0.08 * Math.cos(th)], elR: 0.55 + 0.2 * Math.sin(th * 1.3), grip: [0.4, 0.8] }); });
    // the thread follows the needle tip in the middle weaver's hand
    NEEDLE.updateMatrixWorld(true); const tip = NEEDLE.localToWorld(V3(0, 0, 0.29)); THREAD.set(tip, V3(0.05, 1.08, -1.72), 0.04); THREAD.visible = name !== 'hamilton';
    if (name === 'hamilton') { const q = E('back.out(1.6)', clamp((p - 0.55) / 0.25)); at(HAM, 1.45, 0, -1.7, lerp(-2.6, -0.4, q)); at(HAMX[0], -2.3, 0, -0.55, Math.PI * 0.85);
      pose(HAM, { t, expr: q > 0.5 ? 'smirk' : 'focus', talk: 0, look: [q > 0.5 ? 0 : -0.3, 0.2], armR: [lerp(-2.0 + 0.1 * Math.sin(t * 8), -1.3, q), lerp(0.3, 0.25, q)], elR: lerp(0.4, 0.3, q), pointR: q, armL: [-0.5, -0.2], elL: 1.6 });
      pose(HAMX[0], { t: t + 3, sit: false, expr: 'happy', look: [0.6, 0.2], turn: 0.3, armL: [-0.6, -0.2], elL: 1.5 });
      CHALK.redraw('c' + Math.floor(clamp(p / 0.75) * 30), (c, W, H) => drawChalk(c, W, H, clamp(p / 0.75)));
      keyFrom(-26, 6, 5, -30, 1.5, -2); }
  }

  // ================= ROOM =================
  if (sh.set === 'room') { scene.background = new THREE.Color(0x0c0e2a); amb.color.set(0xd8d8ff); amb.intensity = 0.8; keyFrom(2, 7, 7, 0, 1.5, -1); key.intensity = 1.1; rim.color.set(0x9a6aff); rim.intensity = 1.4; RLAMP.intensity = 6; RLEDL.intensity = 4; BYES.visible = BNO.visible = false;
    at(YOU, 0.3, 0, -0.55, 0.15); const hy = spring(Math.max(0, t - WT('yes') + 0.05), 2.0, 0.45), hn = spring(Math.max(0, t - (WT('yes') + 0.28) + 0.05), 2.0, 0.45), tn = 0.45 * hy - 0.85 * hn;
    const lookUp2 = clamp((p - 0.08) / 0.2) * (1 - clamp((p - 0.5) / 0.15));
    pose(YOU, { t, sit: true, expr: hy > 0.3 ? 'smirk' : lookUp2 > 0.5 ? 'worry' : 'focus', armR: [-1.2, 0.15], elR: 1.35, armL: [-0.5, -0.15], elL: 0.7, look: hy > 0.3 ? [-tn * 1.2, 0.3] : lookUp2 > 0.5 ? [0.2, 0.9] : [0.15, -0.5], nod: lookUp2 > 0.5 ? -0.35 : hy > 0.3 ? 0 : 0.25, turn: -tn });
    YPH.scr.material.color.setRGB(2.2 * alarmBlink(t) + 0.4, 0.6, 0.6);
    pop(BYES, (t - WT('yes') + 0.05) / 0.2, 1); BYES.position.set(-0.15, 1.95, -0.2); BYES.rotation.z = 0.08; pop(BNO, (t - WT('yes') - 0.05) / 0.2, 1); BNO.position.set(0.6, 1.95, -0.25); BNO.rotation.z = -0.08; POST.push(() => { BYES.lookAt(camera.position); BNO.lookAt(camera.position); });
    POST.push(() => { YSCR.visible = p < 0.62; if (YSCR.visible) { camCard(YSCR, 1.2, 0, 0.36, 0.3); YSCR.redraw('ph' + (alarmBlink(t) > 0.5), (c, W, H) => { c.fillStyle = '#0a0a12'; rr(c, 6, 6, W - 12, H - 12, 34); c.fill(); c.strokeStyle = '#f5f5f7'; c.lineWidth = 8; c.stroke(); TXT(c, 'ALARM', W / 2, 90, 52, alarmBlink(t) > 0.5 ? REDC : '#8a3a3a'); seg7(c, '1202', 28, 140, 110, '#ff6a5a', 'rgba(255,90,80,0.08)'); pill(c, 30, 330, W - 60, 110, '#1a7a2a', '#07070c'); TXT(c, 'GO', W / 2, 385, 74, '#ffffff'); pill(c, 30, 470, W - 60, 110, '#8a1420', '#07070c'); TXT(c, 'ABORT', W / 2, 525, 64, '#ffffff'); }); YSCR.scale.multiplyScalar(E('back.out(1.8)', clamp(p / 0.12)) + 0.001); } }); }

  C[0] += Math.sin(t * 1.7) * 0.006 + Math.sin(t * 37) * SHK; C[1] += Math.sin(t * 2.3 + 1) * 0.006 + Math.cos(t * 41) * SHK;
  camera.position.set(...C); camera.lookAt(L[0] + Math.sin(t * 37) * SHK * 0.5, L[1], L[2]); camera.updateProjectionMatrix();
  POST.forEach(f => f());
  SHOOT(t, S, L, { ...GRADE[sh.set] });
}
window.FILM = { render };
window.FILM_READY = true;
