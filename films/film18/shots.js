// ---------- shots ----------
const GRADE = { city: { warm: 0.04, bloom: 1.1, sat: 1.15, contrast: 0.42 }, control: { warm: 0.03, bloom: 0.8, sat: 1.1 }, field: { warm: 0.1, bloom: 0.8, sat: 1.18 },
  void: { bloom: 1.15, sat: 1.2, air: 0, contrast: 0.42 }, map: { bloom: 1.1, sat: 1.2, air: 0 }, subway: { bloom: 0.9, sat: 1.1 }, room: { bloom: 0.9, sat: 1.15, warm: 0.02 } };
const SX = 200, BX = -300; // street + bridge group offsets in the city set
const S = {
  hookCity: { set: 'city', look: { aperture: 0 }, ease: 'out', c0: [-8, 3, -24], c1: [-2, 8, -55], l0: [-4, 42, -300], l1: [2, 46, -300], fov: 52 },
  hookStreet: { set: 'city', antic: 0.06, c0: [SX + 0.8, 1.6, 9.5], c1: [SX + 0.3, 2.0, 6.5], l0: [SX, 3.6, -30], l1: [SX - 0.2, 4.6, -30], fov: 58 },
  hookAlarm: { set: 'control', antic: 0.08, look: { insert: 1 }, c0: [-5.1, 2.9, -1.2], c1: [-6.0, 2.85, -1.55], l0: [-7.05, 2.75, -1.65], l1: [-7.05, 2.75, -1.65], fov: 46 },
  hookOp: { set: 'control', ease: 'drift', c0: [0.9, 1.45, 1.5], c1: [0.55, 1.4, 0.95], l0: [0.0, 1.45, -1.6], l1: [0.0, 1.5, -1.6], fov: 52 },
  ohio: { set: 'field', ease: 'reveal', c0: [30, 46, 80], c1: [15, 8, 46], l0: [0, 6, -40], l1: [0, 9, -10], fov: 52 },
  plantExt: { set: 'field', ease: 'drift', c0: [-95, 8, -62], c1: [-104, 10, -74], l0: [-160, 24, -175], l1: [-162, 26, -178], fov: 52 },
  ctrlWide: { set: 'control', ease: 'reveal', c0: [0.4, 4.6, 5.2], c1: [1.6, 1.9, 3.7], l0: [0, 1.4, -2.5], l1: [0, 1.7, -2.5], fov: 58 },
  ctrlScreens: { set: 'control', antic: 0.05, c0: [-1.9, 2.35, 0.9], c1: [-0.9, 2.55, -0.7], l0: [-0.2, 2.55, -3.9], l1: [0.1, 2.6, -3.9], fov: 52 },
  clock214: { set: 'control', antic: 0.06, look: { insert: 1 }, c0: [0.35, 4.35, -2.35], c1: [0.1, 4.5, -2.85], l0: [0, 4.55, -4], l1: [0, 4.55, -4], fov: 46 },
  freeze: { set: 'control', antic: 0.08, look: { insert: 1 }, c0: [-5.7, 2.15, -1.7], c1: [-5.9, 2.1, -1.8], l0: [-6.85, 2.12, -1.9], l1: [-6.85, 2.12, -1.9], fov: 44 },
  silence: { set: 'control', antic: 0.05, c0: [0, 4.4, 1.6], c1: [0, 3.5, 0.7], l0: [0, 1.4, -3], l1: [0, 1.6, -3], fov: 56 },
  dive: { set: 'void', ease: 'out', c0: [0.4, 14, 13], c1: [0.1, 1.9, 2.4], l0: [0, 2, -2], l1: [0, 1.15, -2], fov: 58 },
  race: { set: 'void', antic: 0.05, c0: [0.3, 1.75, 3.4], c1: [0.05, 1.6, 2.8], l0: [0, 1.2, -2], l1: [0, 1.15, -2], fov: 56 },
  loop: { set: 'void', ease: 'sine', c0: [14 + 3.0, 4.6, 3.2], c1: [14 - 2.2, 4.4, 3.8], l0: [14, 0.5, -2], l1: [14, 0.6, -2], fov: 58 },
  backup: { set: 'control', antic: 0.06, c0: [3.5, 1.8, -0.4], c1: [4.1, 1.7, -1.0], l0: [5.5, 1.4, -3.5], l1: [5.55, 1.35, -3.5], fov: 54 },
  normal: { set: 'control', ease: 'drift', c0: [-0.3, 1.05, 1.0], c1: [-0.1, 1.1, 0.6], l0: [0.05, 1.9, -3], l1: [0.05, 2.0, -3], fov: 56 },
  nobody: { set: 'control', antic: 0.05, c0: [-0.1, 1.55, 3.0], c1: [-0.4, 1.5, 2.6], l0: [-0.7, 1.25, -1.5], l1: [-0.65, 1.25, -1.5], fov: 54 },
  sag: { set: 'field', ease: 'drift', c0: [-24, 4, -6], c1: [-21, 4.5, -9], l0: [-6.2, 8.0, -20], l1: [-6.2, 8.3, -20], fov: 56 },
  zap: { set: 'field', antic: 0.1, c0: [-17.0, 2.6, -13.2], c1: [-16.2, 2.9, -13.8], l0: [-6.2, 9.6, -20], l1: [-6.2, 9.7, -20], fov: 32 },
  lineOff: { set: 'control', ease: 'drift', look: { insert: 1 }, c0: [0.2, 2.75, -1.6], c1: [-0.15, 2.8, -1.95], l0: [-0.3, 2.75, -3.93], l1: [-0.3, 2.75, -3.93], fov: 46 },
  second: { set: 'field', ease: 'drift', c0: [16, 4.5, -64], c1: [10, 4.6, -70], l0: [6.2, 8, -100], l1: [6.2, 8.5, -100], fov: 48 },
  third: { set: 'field', antic: 0.06, c0: [-14, 10, -160], c1: [-12, 8, -166], l0: [-6.2, 8.6, -180], l1: [-6.2, 8.4, -180], fov: 52 },
  call: { set: 'control', antic: 0.05, c0: [-1.6, 1.5, 1.2], c1: [-2.0, 1.45, 0.75], l0: [-2.6, 1.25, -1.4], l1: [-2.6, 1.3, -1.4], fov: 52 },
  noClue: { set: 'control', ease: 'drift', c0: [0.8, 1.5, 1.4], c1: [0.4, 1.5, 1.0], l0: [0, 1.4, -1.5], l1: [0, 1.45, -1.5], fov: 52 },
  clock342: { set: 'control', antic: 0.06, look: { insert: 1 }, c0: [-0.35, 4.4, -2.4], c1: [-0.1, 4.5, -2.9], l0: [0, 4.55, -4], l1: [0, 4.55, -4], fov: 46 },
  realize: { set: 'control', antic: 0.1, c0: [0.7, 1.55, 1.6], c1: [0.25, 1.65, 0.75], l0: [0, 1.5, -1.5], l1: [0, 1.6, -1.5], fov: 50 },
  tooLate: { set: 'control', ease: 'drift', c0: [0.0, 1.2, 3.4], c1: [0.0, 1.5, 2.6], l0: [0, 2.2, -3], l1: [0, 2.3, -3], fov: 52 },
  overload: { set: 'map', antic: 0.05, fov: 50 },
  cities: { set: 'map', ease: 'sine', fov: 50 },
  cities2: { set: 'map', ease: 'sine', fov: 56 },
  plants: { set: 'field', ease: 'drift', look: { aperture: 0 }, c0: [-100, 7, -80], c1: [-108, 9, -90], l0: [-160, 22, -170], l1: [-160, 24, -172], fov: 54 },
  subway: { set: 'subway', ease: 'drift', look: { aperture: 0.3 }, c0: [0.75, 1.6, 6.8], c1: [0.6, 1.55, 5.8], l0: [-0.2, 1.4, 1.0], l1: [-0.2, 1.4, 1.0], fov: 56 },
  bridge: { set: 'city', ease: 'drift', c0: [BX + 1.6, 9.6, 9], c1: [BX + 0.9, 9.4, 6], l0: [BX, 9.8, -25], l1: [BX - 0.2, 10.2, -25], fov: 54, look: { near: 2.2, aperture: 0 } },
  lookUp: { set: 'city', ease: 'drift', c0: [SX + 0.6, 1.25, -6.6], c1: [SX + 0.2, 1.3, -7.4], l0: [SX, 1.75, -12.5], l1: [SX, 1.85, -12.5], fov: 54 },
  stars: { set: 'city', ease: 'sine', c0: [SX + 0.2, 1.6, -6], c1: [SX + 0.2, 1.7, -6.2], l0: [SX, 4, -30], l1: [SX, 30, -36], fov: 60 },
  cause: { set: 'void', antic: 0.05, c0: [-14.2, 2.0, 5.6], c1: [-14.0, 1.9, 4.9], l0: [-14, 1.5, 0], l1: [-14, 1.55, 0], fov: 54 },
  weeks: { set: 'control', ease: 'drift', c0: [-2.9, 1.55, 4.8], c1: [-3.2, 1.5, 4.3], l0: [-4.6, 1.2, 2.0], l1: [-4.6, 1.25, 2.0], fov: 54 },
  youPick: { set: 'room', ease: 'sine', c0: [0.9, 1.6, 2.7], c1: [-0.2, 1.65, 2.8], l0: [0.2, 1.4, -0.5], l1: [0.2, 1.45, -0.5], fov: 56 },
  youQ: { set: 'room', ease: 'drift', c0: [-0.7, 1.5, 3.1], c1: [-0.45, 1.45, 2.6], l0: [0.3, 1.15, -0.5], l1: [0.3, 1.2, -0.5], fov: 54 },
  endLoop: { set: 'city', look: { aperture: 0 }, ease: 'drift', c0: [0, 9, -58], c1: [-6, 5, -40], l0: [4, 48, -300], l1: [-4, 42, -300], fov: 52 },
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
const S0 = n => (window.SHOTS.find(s => s.shot === n) || { start: 0 }).start, SD = n => (window.SHOTS.find(s => s.shot === n) || { dur: 1 }).dur;
const WT = (w, n = 0) => { const a = (window.WORDS || []).filter(x => x[2].toLowerCase().replace(/[^a-z0-9:]/g, '') === w); return a[Math.min(n, a.length - 1)]?.[0] ?? 0; }; // time a word is spoken
let SHK = 0;
const FOGC = new THREE.Fog(0x4a3050, 160, 1100), FOGF = new THREE.Fog(0xcfe4f4, 120, 700), FOGN = new THREE.Fog(0x060a18, 40, 300);
// operators sit at their desks (chairs at desk z - 0.62), facing the camera
const seat = i => [DESKS[i].position.x, 0, DESKS[i].position.z - 0.62];
// bubbles / cards
const BUB1 = boardMesh(control, 1.5, 0.62, 600, 250, () => {}); BUB1.visible = false; const BUB2 = boardMesh(control, 1.5, 0.62, 600, 250, () => {}); BUB2.visible = false;
const drawBubble = (c, W, H, txt, col, tail = 1) => { c.fillStyle = col; rr(c, 10, 10, W - 20, H - 70, 46); c.fill(); c.strokeStyle = '#07070c'; c.lineWidth = 10; c.stroke(); c.beginPath(); c.moveTo(W / 2 - 40 * tail, H - 64); c.lineTo(W / 2 - 80 * tail, H - 8); c.lineTo(W / 2 + 10 * tail, H - 64); c.closePath(); c.fill(); c.stroke(); let fs = 74; c.font = `700 ${fs}px Space Grotesk`; while (c.measureText(txt).width > W - 90) { fs -= 4; c.font = `700 ${fs}px Space Grotesk`; } c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#111118'; c.fillText(txt, W / 2, (H - 60) / 2 + 6); };
const HUD = boardMesh(scene, 1, 0.6, 700, 420, () => {}); HUD.visible = false; HUD.renderOrder = 20; HUD.material.depthTest = false;
const drawCount = (c, W, H, big, sub, col) => { pill(c, 8, 8, W - 16, H - 16, 'rgba(8,10,22,0.94)', col); TXT(c, big, W / 2, H * 0.42, 150, col); TXT(c, sub, W / 2, H * 0.78, 52, '#f5f5f7'); };
const CALS = boardMesh(scene, 1, 1.2, 420, 500, () => {}); CALS.visible = false; CALS.renderOrder = 21; CALS.material.depthTest = false;

function cityLights(wave, dir = 1, soft = 18) { return (x, z) => clamp(dir * (x - wave) / soft + 0.5); } // lit to the right of the wave front (dir 1) — the dark spreads west -> east
function render(t) {
  const { name, p, local, s: SH } = shotAt(t); const sh = S[name];
  for (const k in SETS) SETS[k].visible = k === sh.set;
  sky.visible = stars.visible = false; MILKY.visible = false; scene.fog = null; redL.intensity = 0; warmL.intensity = 0; SHK = 0.002;
  amb.color.set(0xe4e2ff); amb.intensity = 1.0; key.color.set(0xfff4e4); key.intensity = 2.0; keyFrom(3, 8, 8, 0, 1.5, 0); rim.intensity = 1.2; rim.color.set(0x9fc8ff); rim.position.set(-5, 6, -6);
  const k = sh.ease === 'sine' ? E('sine.inOut', p) : sh.ease === 'reveal' ? E('back.out(1.2)', p) : sh.ease === 'drift' ? antic(p, 0.03) : sh.ease === 'out' ? E('expo.out', p) : antic(p, sh.antic ?? 0.035);
  let C = sh.c0 ? lerp3(sh.c0, sh.c1, k) : [0, 1.6, 4], L = sh.l0 ? lerp3(sh.l0, sh.l1, k) : [0, 1.4, 0]; camera.fov = lerp(sh.fov, sh.fov1 ?? sh.fov, k);
  const POST = []; HUD.visible = false; CALS.visible = false; BUB1.visible = BUB2.visible = false;

  // ================= CITY =================
  if (sh.set === 'city') {
    const night = ['lookUp', 'stars'].includes(name), dusk = !night;
    sky.visible = true; if (night) { setSky(0x02040c, 0x050a1e, 0x0c1430); stars.visible = true; scene.fog = FOGN; scene.background = new THREE.Color(0x02040c); } else { setSky(0x141a40, 0x5a3a7a, 0xff8a4a); scene.fog = FOGC; scene.background = new THREE.Color(0x1a2350); }
    amb.color.set(night ? 0x8090c8 : 0xd8c0e0); amb.intensity = night ? 0.55 : 0.85; key.color.set(night ? 0xa8b8ff : 0xffb07a); key.intensity = night ? 0.6 : 1.5; keyFrom(-20, 12, -40, 0, 0, 0); rim.color.set(night ? 0x5a7aff : 0xff8a5a); rim.intensity = 1.3; rim.position.set(-10, 8, -30);
    // the skyline blackout wave (west -> east); endLoop brings the lights back east -> west to land on the cover frame
    let wave = 999; if (name === 'hookCity') wave = lerp(-15, 75, E('power2.out', p)); else if (name === 'endLoop') wave = lerp(80, -12, E('power2.out', p)); else if (name === 'hookStreet') wave = 999;
    const lit = name === 'hookCity' || name === 'endLoop' ? cityLights(wave) : () => 0; SKYL.upd(lit, t); RIVERG.material.opacity = 0.12 * clamp((30 - wave) / 120);
    if (name === 'hookCity' || name === 'endLoop') { SHK = 0.003 + (name === 'hookCity' ? 0.02 * hit(p, 0.0, 0.2) : 0); stars.visible = true; stars.material.opacity = 0.35; }
    // street: the dark runs down the street from far to near during hookStreet
    { const front = name === 'hookStreet' ? lerp(-50, 12, E('power2.in', clamp((p - 0.12) / 0.6))) : 99; const litS = name === 'hookStreet' ? (x, z) => clamp((z - front) / 4 + 0.5) : () => 0; NEAR.upd(litS, t);
      SIGNS.forEach(m => { const kk = litS(0, m.position.z); m.material.opacity = 0.12 + 0.88 * kk; m.material.color.setScalar(0.25 + 0.75 * kk); });
      SLAMPS.forEach(b => { const kk = litS(0, b.parent.position.z); b.material.color.setRGB(2.4 * kk + 0.08, 1.9 * kk + 0.06, 1.2 * kk + 0.05); });
      const kt = litS(0, TLIGHT.position.z); TLAMP.forEach((m, i) => { const on = i === Math.floor(t / 1.2) % 3; m.material.color.set(m.c).multiplyScalar(on ? 2.2 * kt + 0.05 : 0.12); });
      STL.intensity = 14 * litS(0, -6); STL2.intensity = 14 * litS(0, -20); }
    if (name === 'hookStreet' || name === 'lookUp' || name === 'stars') {
      CARS.forEach((c, i) => { const lane = i % 2 ? 1.9 : -1.9, dir = i % 2 ? 1 : -1, z0 = [-14, -30, -42, -22][i]; c.position.set(lane, 0, name === 'hookStreet' ? z0 + dir * 6 * local : z0 + 3); c.rotation.y = dir > 0 ? 0 : Math.PI; c.visible = name === 'hookStreet' || i < 2; });
      PEDS.forEach((b, i) => { const side = i % 2 ? 1 : -1, x = side * (4.6 + 0.6 * rnd(i)), z0 = -3 - i * 3.2, dir = rnd(i + 4) > 0.5 ? 1 : -1, stop = name === 'hookStreet' ? clamp((p - 0.45 - 0.04 * (i % 3)) / 0.15) : 1;
        if (name === 'hookStreet') { at(b, x, 0, z0 + dir * 1.25 * (local - stop * 0.4), dir > 0 ? 0 : Math.PI); pose(b, { t: t + i, walk: stop < 1 ? t * 7.5 + i : undefined, expr: stop > 0.5 ? 'shock' : 'calm', look: stop > 0.5 ? [0, 0.6] : undefined, nod: -0.25 * stop, turn: stop * (dir > 0 ? 0 : 0) }); if (stop > 0.5) b.g.rotation.y = lerp(b.g.rotation.y, side > 0 ? -0.6 : 0.6, stop); }
        else if (name === 'lookUp' || name === 'stars') { const xs = [-1.0, -0.1, 0.8, 1.6, -1.8, 2.3, -2.6, 0.4, 1.1][i], zs = [-12, -12.6, -11.8, -13.2, -13.4, -12.4, -14.2, -15, -15.6][i]; at(b, xs, 0, zs, (rnd(i + 2) - 0.5) * 0.6); const u = name === 'lookUp' ? antic(clamp((p - 0.05 - 0.04 * (i % 3)) / 0.45), 0.1) : 1, pt = name === 'lookUp' ? E('back.out(1.8)', clamp((p - 0.4) / 0.25)) : 1; pose(b, { t: t + i * 0.7, expr: u > 0.9 ? 'happy' : 'shock', look: [0, lerp(0, 0.9, u)], nod: lerp(0.1, -0.45, u), armR: i === 1 ? [lerp(-0.3, -2.6, pt), 0.3] : undefined, elR: i === 1 ? lerp(0.4, 0.2, pt) : undefined, armL: i === 4 ? [-0.6, -0.4] : undefined }); } });
      if (name !== 'hookStreet') { amb.intensity = 0.7; rim.intensity = 1.8; key.intensity = 1.0; warmL.color.set(0x9ab0ff); warmL.position.set(SX, 3.2, -9); warmL.distance = 9; warmL.intensity = 6; }
      if (name === 'lookUp' || name === 'stars') { MILKY.visible = true; MILKY.material.color.setScalar(2.2); POST.push(() => { const d = V3(); camera.getWorldDirection(d); MILKY.position.copy(camera.position).addScaledVector(V3(0, 0.62, -0.78).normalize(), 1300); MILKY.lookAt(camera.position); }); stars.material.opacity = 1; }
      if (name === 'hookStreet') SHK = 0.003 + 0.012 * hit(p, 0.45, 0.3);
    }
    if (name === 'bridge') { scene.fog = FOGC; BSKY.upd(() => 0, t); amb.intensity = 0.75; key.intensity = 1.2;
      WALKERS.forEach((b, i) => { const lane = ((i * 0.618) % 1 - 0.5) * 8.6, z = -26 + ((i * 3.7) % 26) + 1.15 * local, w = t * (7 + rnd(i) * 1.4) + i * 2; at(b, lane, 8.02, z, (rnd(i + 3) - 0.5) * 0.3); pose(b, { t: t + i, walk: w, expr: ['calm', 'happy', 'worry', 'calm'][i % 4], talk: i % 5 === 0 ? 0.4 : 0, look: [0, 0.1] }); b.g.visible = z < (C[2] - BX * 0) - 3 || true; }); }
  }

  // ================= CONTROL ROOM =================
  if (sh.set === 'control') { const nightW = name === 'weeks'; scene.background = new THREE.Color(0x10141c);
    amb.color.set(0xe0e4ff); amb.intensity = nightW ? 0.35 : 0.95; keyFrom(6, 7, 4, 0, 0, -2); key.intensity = nightW ? 0.25 : 1.4; key.color.set(0xffe8c8); rim.color.set(0x6ab0ff); rim.intensity = 0.9; rim.position.set(-4, 5, -6); CFILL.intensity = nightW ? 0 : 7; WALLGL.intensity = nightW ? 0 : 2.5; NLAMP.intensity = nightW ? 9 : 0; SUNSH.visible = !nightW;
    // state of the world at this moment
    const T214 = S0('clock214') + SD('clock214') * 0.45; const frozen = t > T214, offN = t > S0('lineOff') + SD('lineOff') * 0.35 ? (t > S0('third') + SD('third') * 0.4 ? 3 : t > S0('second') + SD('second') * 0.4 ? 2 : 1) : 0, red = name === 'tooLate' ? clamp(p * 1.5) : name === 'hookOp' ? 0 : 0;
    const known = t > S0('clock342') + SD('clock342') * 0.5;
    const off = OHIO_LINES.slice(0, offN);
    VWALL.redraw(['w', frozen, offN, known, red > 0 ? Math.round(red * 8) : 0, frozen ? 0 : Math.round(t * 10)].join(), (c, W, H) => drawGrid(c, W, H, { off: name === 'tooLate' ? off.concat([0, 1, 3, 6, 8]) : off, red, frozen, t, alarmTxt: known ? (name === 'tooLate' ? 'ALARMS: DEAD' : 'ALARMS: DEAD') : 'ALARMS: 0', alarmCol: known ? REDC : '#5aff7a' }));
    DESKS.forEach((d, i) => d.scr.redraw(['d', frozen, offN, frozen ? 0 : Math.round(t * 4)].join(), (c, W, H) => drawGrid(c, W, H, { off, frozen, t })));
    const tcl = name === 'clock214' ? lerp(14 * 60 + 13.2, 14 * 60 + 14.2, clamp(p / 0.45)) : name === 'clock342' ? lerp(15 * 60 + 41.2, 15 * 60 + 42.1, clamp(p / 0.5)) : t < S0('lineOff') ? 14 * 60 + 30 : t < S0('clock342') ? 15 * 60 + 20 : 16 * 60 + 10;
    const flash = (name === 'clock214' && p > 0.45) || (name === 'clock342' && p > 0.5) ? (Math.sin(t * 14) > 0 ? 1 : 0) : 0; CLOCK.face.redraw('c' + Math.floor(tcl) + flash, (c, W, H) => drawClock(c, W, H, tcl, flash));
    const lcdMode = !frozen ? 'run' : known ? 'dead' : 'spin'; APANEL.lcd.redraw('l' + lcdMode + (lcdMode === 'spin' ? Math.round(t * 12) : ''), (c, W, H) => drawAlarmLCD(c, W, H, lcdMode, t)); { const fl = name === 'hookAlarm' ? hit(p, 0.35, 0.12) : 0; APANEL.dome.material.color.setRGB(0.36 + 2.4 * fl * (Math.sin(t * 40) > 0), 0.05 + 0.2 * fl, 0.05); }
    const rackSt = [t > S0('backup') ? 'fail' : 'ok', t > S0('backup') + SD('backup') * 0.5 ? 'fail' : 'ok']; RACKS.forEach((r, i) => r.f.redraw('r' + rackSt[i] + Math.round(t * 6), (c, W, H) => drawRack(c, W, H, rackSt[i], t))); RSHARDS.upd(-1);
    PHONE.led.material.color.setRGB(name === 'call' && Math.sin(t * 16) > 0 ? 3 : 0.3, 0.1, 0.1); PHONE.hs.position.y = 0.09;
    // people
    ENG.g.visible = nightW; OPS.forEach(b => b.g.visible = !nightW);
    if (!nightW) {
      const [op2, op1, op3] = OPS;
      at(op2, ...seat(0)); at(op1, ...seat(1)); at(op3, ...seat(2));
      let p1 = { t, sit: true, expr: 'calm', ...typing(t), look: [0.35, -0.25], turn: 0.3 }, p2 = { t: t + 3, sit: true, expr: 'calm', ...typing(t, 2), look: [0.35, -0.25], turn: 0.3 }, p3 = { t: t + 5, sit: true, expr: 'calm', ...typing(t, 4), look: [0.35, -0.25], turn: 0.3 };
      if (name === 'hookOp' || name === 'normal') { // OP1 leans back with his coffee: everything looks fine
        const sip = name === 'hookOp' ? E('back.out(1.4)', clamp((p - 0.2) / 0.3)) * (1 - E('power2.in', clamp((p - 0.75) / 0.25))) : 0.0;
        p1 = { t, sit: true, expr: 'happy', lean: -0.1, armR: [lerp(-0.6, -1.75, sip), 0.2], elR: lerp(0.9, 1.95, sip), armL: [-0.5, -0.15], elL: 0.6, look: [0.1, 0.05] };
        if (name === 'normal') { const st = antic(clamp((p - 0.1) / 0.5), 0.12); p1 = { t, sit: true, expr: 'happy', lean: lerp(-0.1, -0.22, st), armL: [lerp(-0.5, -2.7, st), -0.5], armR: [lerp(-0.5, -2.7, st), 0.5], elL: lerp(0.6, 2.3, st), elR: lerp(0.6, 2.3, st), look: [0.1, 0.6], nod: -0.15 }; }
        if (name === 'hookOp' && MUG.parent !== op1.hands[1]) op1.hands[1].add(MUG); if (name === 'normal' && MUG.parent !== DESKS[1]) DESKS[1].add(MUG); if (name === 'hookOp') MUG.position.set(0, -0.12, 0.06); MUG.rotation.set(0, 0, 0); }
      else if (MUG.parent !== DESKS[1]) { DESKS[1].add(MUG); MUG.position.set(-0.55, 0.8, 0.0); MUG.rotation.set(0, 0, 0); }
      if (name === 'ctrlWide') { const w = clamp(p / 0.85); at(op3, lerp(5.2, 2.6, E('power1.out', w)), 0, lerp(0.6, -1.0, w), lerp(-1.8, -0.6, w)); p3 = { t, walk: w < 1 ? t * 7.5 : undefined, expr: 'calm', armR: [-0.9, 0.1], elR: 1.3, look: [-0.3, 0] }; }
      if (name === 'silence' || name === 'nobody') { p2 = { t: t + 3, sit: true, expr: name === 'nobody' ? 'happy' : 'calm', talk: name === 'nobody' ? 0.5 : 0, turn: name === 'nobody' ? -0.55 : 0.3, look: name === 'nobody' ? [0.6, 0] : [0.35, -0.25], ...(name === 'nobody' ? { armR: [-1.2, -0.3], elR: 1.2 + 0.2 * Math.sin(t * 6) } : typing(name === 'silence' ? t - (t - S0('silence') - SD('silence') * 0.4) * clamp((p - 0.4) / 0.1) : t, 2)), nod: name === 'silence' ? -0.1 * clamp((p - 0.4) / 0.1) : 0 };
        if (name === 'nobody') { const rl = E('power2.out', clamp(p / 0.4)); at(op2, lerp(-2.6, -1.15, rl), 0, -1.45, 0.55); p1 = { t, sit: true, expr: 'happy', turn: 0.55, look: [-0.6, 0], nod: 0.05 * Math.sin(t * 9), lean: -0.05 + 0.04 * Math.sin(t * 9), armL: [-0.3, -0.2], elL: 0.4, armR: [-0.4, 0.2], elR: 0.4 }; p3 = { t: t + 5, sit: true, expr: 'happy', turn: -0.2, look: [-0.5, 0.1], armR: [-1.65, 0.25], elR: 1.95, armL: [-0.4, -0.1], elL: 0.5 }; } }
      if (name === 'call') { const pick = E('back.out(1.6)', clamp((p - 0.35) / 0.2)); p2 = { t: t + 3, sit: true, expr: pick > 0.5 ? 'focus' : 'calm', armR: [lerp(-0.6, -1.1, pick), -0.25], elR: lerp(0.9, 0.5, pick), armL: [-0.5, -0.1], elL: 0.6, look: pick > 0.5 ? [-0.5, -0.4] : [0.2, -0.2], turn: -0.25, nod: 0.15 };
        BUB1.visible = pick > 0.2; if (BUB1.visible) { BUB1.redraw('b1', (c, W, H) => drawBubble(c, W, H, "WHAT'S GOING ON?", '#f5f5f7', -0.4)); BUB1.position.set(-2.4, 1.85, -1.1); POST.push(() => BUB1.lookAt(camera.position)); BUB1.scale.setScalar(E('back.out(2)', clamp((p - 0.4) / 0.15)) * 0.52 + 0.001); } }
      if (name === 'noClue') { const sh2 = E('back.out(1.8)', clamp((p - 0.15) / 0.25)); p1 = { t, sit: true, expr: 'worry', talk: 1, armL: [lerp(-0.4, -0.9, sh2), lerp(-0.1, -0.9, sh2)], elL: lerp(0.4, 1.6, sh2), armR: [lerp(-0.4, -0.9, sh2), lerp(0.1, 0.9, sh2)], elR: lerp(0.4, 1.6, sh2), tilt: 0.12 * sh2, look: [0, 0.05] };
        BUB2.visible = p > 0.2; if (BUB2.visible) { BUB2.redraw('b2', (c, W, H) => drawBubble(c, W, H, 'WE HAVE NO CLUE.', '#f5f5f7', 1)); BUB2.position.set(0.1, 2.0, -1.3); POST.push(() => BUB2.lookAt(camera.position)); BUB2.scale.setScalar(E('back.out(2)', clamp((p - 0.22) / 0.15)) * 0.72 + 0.001); } }
      if (name === 'clock342') { CFILL.intensity = 7 * (Math.sin(t * 31) > -0.2 ? 1 : 0.15); }
      if (name === 'realize') { const r1 = antic(clamp((p - 0.05) / 0.5), 0.15); CFILL.intensity = 7 * (p < 0.3 && Math.sin(t * 29) < -0.3 ? 0.2 : 1); p1 = { t, sit: r1 < 0.5, expr: 'shock', turn: lerp(0.3, -0.25, r1), look: [lerp(0.2, -0.3, r1), 0.1], lean: lerp(0, 0.15, r1), armL: [lerp(-0.9, -2.4, r1), -0.4], elL: lerp(0.7, 1.9, r1), armR: [lerp(-0.9, -2.4, r1), 0.4], elR: lerp(0.7, 1.9, r1) };
        p2 = { t: t + 3, sit: true, expr: 'worry', turn: 0.6, look: [0.6, 0.1] }; SHK = 0.002 + 0.012 * hit(p, 0.12, 0.25); }
      if (name === 'tooLate') { redL.color.set(0xff2a2a); redL.position.set(0, 3, -2); redL.distance = 14; redL.intensity = 18 * (0.6 + 0.4 * Math.sin(t * 9)); WALLGL.color.set(0xff3b50); amb.intensity = 0.65;
        const rA = o => antic(clamp((p - 0.08 - o) / 0.4), 0.15); { const r = rA(0); p1 = { t, expr: 'shock', armL: [lerp(-0.6, -2.5, r), -0.35], armR: [lerp(-0.6, -2.5, r), 0.35], elL: lerp(0.5, 1.9, r), elR: lerp(0.5, 1.9, r), look: [0, 0.35], nod: lerp(0.15, -0.2, r) }; } { const r = rA(0.06); p2 = { t: t + 3, expr: 'worry', armL: [lerp(-0.6, -2.6, r), -0.5], armR: [lerp(-0.6, -2.6, r), 0.5], elL: lerp(0.5, 2.1, r), elR: lerp(0.5, 2.1, r), look: [0.2, 0.4], nod: lerp(0.15, -0.15, r) }; } { const r = rA(0.12); p3 = { t: t + 5, expr: 'shock', look: [-0.2, 0.4], armR: [lerp(-0.5, -1.6, r), 0.3], elR: lerp(0.4, 1.5, r), nod: lerp(0.15, -0.15, r) }; }
        at(op1, 0.0, 0, -1.9, 0); at(op2, -1.15, 0, -2.3, 0.3); at(op3, 1.15, 0, -2.3, -0.3); SHK = 0.004; } else WALLGL.color.set(0x3dff8a);
      pose(op1, p1); pose(op2, p2); pose(op3, p3);
      if (name === 'tooLate') { L = [0, 2.3, -3]; }
    }
    if (name === 'backup') { warmL.color.set(0xd0e0ff); warmL.position.set(4.6, 2.4, -2.0); warmL.distance = 6; warmL.intensity = 6; const tb = local - SD('backup') * 0.5; if (tb >= 0) { RSHARDS.position.set(6.0, 0, -3.05); RSHARDS.upd(tb, 0.7); redL.color.set(0xffa040); redL.position.set(6.0, 1.6, -2.6); redL.distance = 5; redL.intensity = 16 * hit(p, 0.5, 0.3); SHK = 0.002 + 0.02 * hit(p, 0.5, 0.25); } }
    if (nightW) { at(ENG, -4.6, 0, 2.2 - 0.62, 0.35); pose(ENG, { t, sit: true, expr: 'focus', ...typing(t * 0.8), look: [0.4, -0.25], turn: 0.35, lean: 0.08 }); const wk = 1 + Math.min(7, Math.floor(p * 9));
      NDESK.sc.redraw('s' + Math.round(t * 8), (c, W, H) => { c.fillStyle = '#0a1020'; c.fillRect(0, 0, W, H); for (let i = 0; i < 12; i++) { const y = 18 + i * 20 - ((t * 60) % 20); MONO(c, ['lock(alarm_q);', 'if (busy) {', '  write(evt);', '}', 'unlock(alarm_q);', 'read(evt);', 'while (!done)', '  poll();'][(i + Math.floor(t * 3)) % 8], 14, y, 15, i === 6 ? '#ffb02e' : '#7ab8ff'); } });
      CALS.visible = true; POST.push(() => camCard(CALS, 1.2, -0.6, 0.05, 0.2)); CALS.redraw('wk' + wk, (c, W, H) => { pill(c, 8, 8, W - 16, H - 16, '#f5f2ea', '#07070c'); c.fillStyle = '#e8402e'; rr(c, 8, 8, W - 16, 120, 30); c.fill(); TXT(c, 'WEEK', W / 2, 70, 70, '#ffffff'); TXT(c, String(wk), W / 2, 300, 230, '#111118'); }); CALS.scale.multiplyScalar(1); }
  }

  // ================= FIELD (Ohio) =================
  if (sh.set === 'field') { sky.visible = true; setSky(0x3a7ad8, 0x8ac0f0, 0xfff0d0); scene.fog = FOGF; scene.background = new THREE.Color(0x8ac0f0);
    amb.color.set(0xfff4e0); amb.intensity = 1.0; key.color.set(0xfff0d0); key.intensity = 2.4; keyFrom(40, 60, 30, 0, 0, -20); rim.color.set(0xffd8a0); rim.intensity = 1.0;
    TREES.forEach((tr, i) => tr.sway(t, 1)); POST.push(() => TREES.forEach(tr => { tr.visible = Math.hypot(tr.position.x - camera.position.x, tr.position.z - camera.position.z) > 7; })); BADTREES.forEach(b => b.tree.sway(t, 1.5));
    ARC.upd(t, V3(), V3(), 0); ARC2.upd(t, V3(), V3(), 0); SMOKE.forEach(m => m.visible = false);
    const s0 = BADTREES[0].span; let sag0 = 1.6; if (name === 'sag') sag0 = lerp(1.2, 2.0, E('power2.in', p)); if (name === 'zap' || name === 'second' || name === 'third') sag0 = 2.0; if (name === 'zap') sag0 -= 0.6 * hit(p, 0.1, 0.8) * Math.sin(Math.max(0, local - 0.1 * SH.dur) * 18);
    s0.w.set(s0.a, s0.b, sag0);
    const zapAt = (bt, sag, kk) => { const s = bt.span, top = wireAt(s.a, s.b, sag, 0.5); const tp = bt.tree.position.clone(); tp.y = bt.top - 0.5; const cd = camera.position.clone().sub(tp); cd.y = 0; cd.setLength(1.6); tp.add(cd); ARC.upd(t, top, tp, kk, 5); };
    if (name === 'zap') { const kz = p < 0.12 ? p / 0.12 : Math.max(0, 1 - (p - 0.12) / 0.6) * (0.7 + 0.3 * Math.sin(t * 60)); POST.push(() => zapAt(BADTREES[0], sag0, kz)); SHK = 0.003 + 0.04 * hit(p, 0.1, 0.25);
      SMOKE.forEach((m, i) => { const a = clamp(local - 0.2 - i * 0.06); m.visible = a > 0; const tp = BADTREES[0].tree.position; m.position.set(tp.x + (rnd(i) - 0.5) * 0.8 + a * 0.6, BADTREES[0].top + 0.2 + a * 2.2, tp.z + (rnd(i + 2) - 0.5) * 0.8); m.scale.setScalar(0.15 + a * 0.45); }); }
    for (const [nm, j] of [['second', 1], ['third', 2]]) { const bt = BADTREES[j]; bt.span.w.set(bt.span.a, bt.span.b, nm === name ? lerp(1.9, 2.2, clamp(p / 0.4)) : 1.6); if (name === nm) { const kz = p < 0.4 ? 0 : p < 0.5 ? (p - 0.4) / 0.1 : Math.max(0, 1 - (p - 0.5) / 0.4) * (0.7 + 0.3 * Math.sin(t * 60)); const s = bt.span, top = wireAt(s.a, s.b, 2.2, 0.5), tp = bt.tree.position.clone(); tp.y = bt.top + 0.1; ARC2.upd(t, top, tp, kz, name === 'second' ? 7 : 4); SHK = 0.003 + 0.03 * hit(p, 0.42, 0.25); } }
    // plant: steam puffs; on 'plants' the steam dies and the windows go dark
    const steamK = name === 'plants' ? 1 - E('power2.out', clamp((p - 0.15) / 0.6)) : 1; PWIN.upd(() => name === 'plants' ? (p < 0.25 ? 1 : (Math.sin(t * 40) > 0.5 && p < 0.35 ? 1 : 0)) : 1, t);
    STEAM.forEach(m => { const tw = CTOWERS[m.userData.tw], age = (t * 0.22 + m.userData.i / 9 + m.userData.tw * 0.5) % 1; m.position.set(tw.position.x + Math.sin(age * 5 + m.userData.i) * 2, 36 + age * 28, tw.position.z + Math.cos(age * 4 + m.userData.i) * 2); m.scale.setScalar((5 + age * 8) * steamK * (1 - age * 0.3) + 0.001); });
    if (name === 'plants') { POST.push(() => { HUD.visible = true; camCard(HUD, 1.2, -0.18, 0.55, 0.6); HUD.redraw('pl' + (p > 0.3), (c, W, H) => drawCount(c, W, H, '260+', 'POWER PLANTS OFF', p > 0.3 ? REDC : AMB)); HUD.scale.multiplyScalar(E('back.out(1.8)', clamp(p / 0.2)) + 0.001); }); key.intensity = 1.6; }
  }

  // ================= VOID (inside the software) =================
  if (sh.set === 'void') { scene.background = new THREE.Color(0x030614); amb.color.set(0xb0c8ff); amb.intensity = 0.9; key.intensity = 1.1; key.color.set(0xd0e8ff); keyFrom(2, 6, 5, 0, 1, -2); rim.color.set(0x3de8ff); rim.intensity = 1.6; VBACK.intensity = 10;
    VFLOOR.material.map.offset.y = -t * 0.05; CODECOLS.forEach((m, i) => { m.material.opacity = 0.75; m.position.y = 4.5 + ((t * (0.4 + rnd(i) * 0.5) + rnd(i) * 9) % 2) - 1; });
    const grab = name === 'race' ? clamp((p - 0.1) / 0.45) : 0, clash = name === 'race' && p > 0.55, ct = local - SD('race') * 0.55;
    DATA.visible = name === 'dive' || name === 'race'; DATA.cube.visible = !clash; DATA.halves.forEach(h => { h.visible = clash; if (clash) { const a = clamp(ct * 2); h.position.set(h.s * (0.22 + 0.35 * E('expo.out', a)), 0.1 * Math.sin(t * 40) * (1 - a), 0); h.rotation.set(0.3 * h.s * a, 0.2 * a, 0.4 * h.s * a); } });
    DATA.rotation.y = name === 'dive' ? t * 0.8 : 0; DATA.lab.visible = !clash; DATA.cube.position.x = name === 'race' ? 0.03 * Math.sin(t * 50) * clamp((p - 0.4) / 0.1) : 0;
    BOTA.visible = BOTB.visible = ALAB.visible = BLAB.visible = false; LOOPR.visible = name === 'loop'; CAUSE.visible = name === 'cause';
    if (name === 'race') { const ap = E('power2.inOut', grab); BOTA.visible = BOTB.visible = ALAB.visible = BLAB.visible = true;
      BOTA.position.set(lerp(-2.2, -0.62, ap), 0.55, -2); BOTA.rotation.y = Math.PI / 2 - 0.35; BOTB.position.set(lerp(2.2, 0.62, ap), 0.55, -2); BOTB.rotation.y = -Math.PI / 2 + 0.35;
      const reach = E('back.out(2)', clamp((p - 0.4) / 0.15)), recoil = clash ? E('expo.out', clamp(ct * 3)) : 0;
      BOTA.upd({ aL: -1.4 * reach, aR: -1.4 * reach, sL: 0.1, sR: 0.1, roll: -ap * 6, lean: -0.15 * recoil, eye: clash ? 1.4 : 1, siren: false, turn: 0.3 }); BOTB.upd({ aL: -1.4 * reach, aR: -1.4 * reach, sL: 0.1, sR: 0.1, roll: ap * 6, lean: 0.15 * recoil, eye: clash ? 1.4 : 1, turn: -0.3 });
      BOTA.position.x -= 0.25 * recoil; BOTB.position.x += 0.25 * recoil; ALAB.position.set(BOTA.position.x - 0.15, 1.95, -2); BLAB.position.set(BOTB.position.x + 0.15, 1.95, -2); POST.push(() => { ALAB.lookAt(camera.position); BLAB.lookAt(camera.position); });
      if (clash) { redL.color.set(0xff3b50); redL.position.set(0, 1.4, -1.4); redL.distance = 6; redL.intensity = 30 * hit(p, 0.55, 0.35) + 4; SHK = 0.002 + 0.03 * hit(p, 0.55, 0.25); VBACK.color.set(0xff3b50); } else VBACK.color.set(0x3de8ff); }
    else VBACK.color.set(name === 'loop' ? 0xffb02e : 0x3de8ff);
    if (name === 'loop') { BOTA.visible = true; const a = t * 3.2; BOTA.position.set(14 + Math.cos(a) * 1.82, 0.05, -2 + Math.sin(a) * 1.82); BOTA.rotation.y = -a; BOTA.upd({ roll: t * 14, aL: -0.4 + 0.3 * Math.sin(t * 9), aR: -0.4 - 0.3 * Math.sin(t * 9), tilt: 0.3 * Math.sin(t * 5), eye: 0.6 + 0.4 * Math.abs(Math.sin(t * 2)), siren: false }); LOOPR.ring.rotation.z = 0; LOOPR.lab.scale.setScalar(1 + 0.04 * Math.sin(t * 6)); POST.push(() => LOOPR.lab.lookAt(camera.position)); }
    if (name === 'cause') { CAUSE.tree.sway(t, 2); CAUSE.bug.upd({ roll: 0, aL: -0.2, aR: -0.2, tilt: 0.25 * Math.sin(t * 3), eye: 1, siren: false }); CAUSE.bug.rotation.y = 0.2 * Math.sin(t * 2); pop(CAUSE.l1, (p - 0.08) / 0.15, 1); pop(CAUSE.l2, (p - 0.38) / 0.15, 1); }
    if (name === 'dive') { CODECOLS.forEach(m => m.material.opacity = 0.9); }
  }

  // ================= MAP =================
  if (sh.set === 'map') { scene.background = new THREE.Color(0x02050f); amb.intensity = 1; let q = 0, show = {};
    if (name === 'overload') { q = lerp(0, 0.2, E('power2.in', clamp((p - 0.15) / 0.85))); show.ohio = true; const o = mapW(...OHIO0); C = [o.x + lerp(0.6, 0.1, k), lerp(4.6, 6.6, k), o.z + lerp(3.4, 4.4, k)]; L = [o.x, 0, o.z - 0.3]; SHK = 0.002 + 0.01 * hit(p, 0.15, 0.4); }
    if (name === 'cities' || name === 'cities2') { const tD = WT('detroit'), tC = WT('cleveland'), tT = WT('toronto'), tN = WT('york'); const qq = t < tC ? lerp(0.2, 0.25, clamp((t - tD) / 0.4)) : t < tT ? 0.3 : t < tN ? 0.45 : lerp(0.45, 0.86, clamp((t - tN) / 0.5));
      q = qq; const path = [CITY.DETROIT, CITY.CLEVELAND, CITY.TORONTO, CITY['NEW YORK']], pts = path.map(c => mapW(...c)), seg = t < tC ? 0 : t < tT ? 1 : t < tN ? 2 : 3, segT = [tD, tC, tT, tN, tN + 1.2], u = E('power2.inOut', clamp((t - segT[seg]) / Math.max(0.3, segT[seg + 1] - segT[seg])));
      const A = pts[Math.max(0, seg - 1)], B = pts[seg], f = seg === 0 ? 1 : E('power3.out', clamp((t - segT[seg]) / 0.45)); const tgt = A.clone().lerp(B, f); C = name === 'cities2' ? [tgt.x - 2.4, 0.9, tgt.z + 1.6] : [tgt.x + 0.5, 3.6 + 0.4 * seg, tgt.z + 2.7]; L = [tgt.x, 0, tgt.z - 0.2];
      for (const [n, tw] of [['DETROIT', tD], ['CLEVELAND', tC], ['TORONTO', tT], ['NEW YORK', tN]]) { pop(MLABS[n], (t - tw + 0.05) / 0.25, 1); if (name === 'cities2' && (n === 'DETROIT' || n === 'CLEVELAND')) MLABS[n].visible = false; POST.push(() => MLABS[n].quaternion.copy(camera.quaternion)); } }
    else for (const n in MLABS) MLABS[n].visible = false;
    OHLAB.visible = name === 'overload'; if (OHLAB.visible) { const o = mapW(...OHIO0, 0.5); OHLAB.position.set(o.x - 0.1, 0.5, o.z - 0.75); POST.push(() => OHLAB.quaternion.copy(camera.quaternion)); pop(OHLAB, p / 0.15, 1); }
    drawMap(q, t, show); }

  // ================= SUBWAY =================
  if (sh.set === 'subway') { scene.background = new THREE.Color(0x05060a); const dead = clamp((p - 0.3) / 0.12), fl = p > 0.22 && p < 0.42 ? (Math.sin(t * 47) > 0.1 ? 1 : 0.1) : 1, lk = (1 - dead) * fl;
    amb.intensity = 0.25 + 0.75 * lk; amb.color.set(lk > 0.5 ? 0xe8ecff : 0x4a5aa8); key.intensity = 0.3 + 1.0 * lk; SUBL.intensity = 9 * lk; SUBL2.intensity = 9 * lk; SLIGHTS.forEach(m => m.material.color.setScalar(2.0 * lk + 0.03)); rim.color.set(0x5a7aff); rim.intensity = 1.2;
    SWIN.forEach((m, i) => m.redraw('sw' + Math.floor(t * 12 * (1 - dead)) % 4, (c, W, H) => { c.fillStyle = '#08080c'; c.fillRect(0, 0, W, H); if (dead < 1) { c.fillStyle = 'rgba(255,220,150,0.5)'; c.fillRect(((t * 900 * (1 - dead) + i * 80) % (W + 60)) - 60, H * 0.4, 30, 12); } }));
    const brake = E('power2.out', clamp((p - 0.3) / 0.25)) * (1 - E('power2.in', clamp((p - 0.6) / 0.3)));
    RIDERS.forEach((b, i) => { const xs = [-0.55, 0.5, -0.2, 0.7, -0.75, 0.3, -0.45][i], zs = [1.8, 1.2, -0.6, -1.6, -3.0, -3.8, -5.2][i]; at(b, xs, 0, zs, i % 2 ? -0.5 : 0.5); b.ph.scr.material.color.setScalar(dead > 0.5 ? 2.2 : 1.1);
      pose(b, { t: t + i, expr: dead > 0.5 ? (i % 2 ? 'worry' : 'shock') : 'calm', armR: [-1.15, 0.12], elR: 1.25, armL: i % 3 === 0 ? [-2.7, -0.2] : [-0.3, -0.1], elL: i % 3 === 0 ? 0.3 : 0.4, look: dead > 0.5 ? [(i % 2 ? 1 : -1) * 0.5, 0.4] : [0.1, -0.5], nod: dead > 0.5 ? -0.15 : 0.25, lean: 0.12 * brake }); });
    if (dead > 0.5) { warmL.color.set(0xbfd8ff); warmL.position.set(0.3, 1.3, 0.8); warmL.distance = 4; warmL.intensity = 2.5; } SHK = 0.0015 + 0.004 * (1 - dead) + 0.01 * brake; }

  // ================= ROOM =================
  if (sh.set === 'room') { scene.background = new THREE.Color(0x0c0e2a); amb.color.set(0xd8d8ff); amb.intensity = 0.8; keyFrom(2, 7, 7, 0, 1.5, -1); key.intensity = 1.1; rim.color.set(0x3de8ff); rim.intensity = 1.4; RLAMP.intensity = 6; RLEDL.intensity = 4; BYES.visible = BNO.visible = false;
    SMOKED.led.material.color.setRGB(0.05, 0.12, 0.05);
    at(YOU, 0.1, 0, -0.6, 0.25); const hy = spring(Math.max(0, t - WT('yes') + 0.05), 2.0, 0.45), hn = spring(Math.max(0, t - (WT('yes') + 0.28) + 0.05), 2.0, 0.45), tn = 0.45 * hy - 0.85 * hn;
    const lookUp2 = clamp((p - 0.1) / 0.2) * (1 - clamp((p - 0.55) / 0.15));
    pose(YOU, { t, sit: true, expr: hy > 0.3 ? 'smirk' : lookUp2 > 0.5 ? 'worry' : 'focus', armR: [-1.2, 0.15], elR: 1.35, armL: [-0.5, -0.15], elL: 0.7, look: hy > 0.3 ? [-tn * 1.2, 0.3] : lookUp2 > 0.5 ? [0.2, 0.9] : [0.15, -0.5], nod: lookUp2 > 0.5 ? -0.35 : hy > 0.3 ? 0 : 0.25, turn: -tn });
    YPH.scr.material.color.setScalar(1.6);
    pop(BYES, (t - WT('yes') + 0.05) / 0.2, 1); BYES.position.set(-0.3, 2.25, -0.2); BYES.rotation.z = 0.08; pop(BNO, (t - (WT('yes') + 0.28) + 0.05) / 0.2, 1); BNO.position.set(0.6, 2.25, -0.25); BNO.rotation.z = -0.08; POST.push(() => { BYES.lookAt(camera.position); BNO.lookAt(camera.position); });
    POST.push(() => { HUD.visible = name === 'youQ'; if (HUD.visible) { camCard(HUD, 1.2, 0, 0.42, 0.55); HUD.redraw('al', (c, W, H) => { pill(c, 8, 8, W - 16, H - 16, 'rgba(8,10,22,0.94)', '#f5f5f7'); TXT(c, '7:00', W / 2, H * 0.38, 150, '#f5f5f7'); TXT(c, 'ALARM  · SILENT', W / 2, H * 0.78, 52, REDC); }); HUD.scale.multiplyScalar(E('back.out(1.8)', clamp(p / 0.15)) + 0.001); } }); }

  C[0] += Math.sin(t * 1.7) * 0.008 + Math.sin(t * 37) * SHK; C[1] += Math.sin(t * 2.3 + 1) * 0.008 + Math.cos(t * 41) * SHK;
  camera.position.set(...C); camera.lookAt(L[0] + Math.sin(t * 37) * SHK * 0.5, L[1], L[2]); camera.updateProjectionMatrix();
  POST.forEach(f => f());
  SHOOT(t, S, L, { ...GRADE[sh.set] });
}
window.FILM = { render };
window.FILM_READY = true;
