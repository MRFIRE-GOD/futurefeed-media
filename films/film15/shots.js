// ---------- shots ----------
const GRADE = { space: { bloom: 1.0, sat: 1.15, contrast: 1.08, air: 0 }, pad: { warm: 0.05, bloom: 1.1, sat: 1.1 }, denver: { warm: 0.06, bloom: 0.35 }, pasadena: { warm: -0.03, bloom: 0.8, sat: 1.1 }, void: { bloom: 0.9, sat: 1.2, air: 0 }, press: { warm: 0.02, bloom: 0.6 }, room: { bloom: 0.5, sat: 1.15, warm: 0.03 } };
const S = {
  hookBurn: { set: 'space', c0: [1.5, 0.9, 5.4], c1: [-0.3, 0.55, 4.0], l0: [0.2, 0.9, 0], l1: [-0.3, 0.75, 0], fov: 54 },
  hookCraft: { set: 'space', c0: [-1.2, 2.2, 2.6], c1: [-0.7, 0.3, 3.2], l0: [0.3, 0.9, 0], l1: [0.4, 0.4, 0], fov: 46 },
  hookTiny: { set: 'space', c0: [0.35, -0.12, 1.3], c1: [0.18, -0.2, 0.85], l0: [0.12, -0.24, 0.41], l1: [0.12, -0.25, 0.41], fov: 46, look: { insert: 1 } },
  launch: { set: 'pad', c0: [7.5, 1.2, 19], c1: [5.2, 1.4, 16.5], l0: [0, 9, 0], l1: [0, 9.5, 0], fov: 62 },
  liftoff: { set: 'pad', c0: [3.5, 1.2, 20], c1: [4.5, 3.0, 22], l0: [0, 10, 0], l1: [0, 21, 0], fov: 58 },
  cruise: { set: 'space', ease: 'drift', c0: [3.4, 1.6, 5.2], c1: [1.2, 2.2, 6.4], l0: [0.3, 0.6, 0], l1: [0.1, 0.9, 0], fov: 54 },
  denver: { set: 'denver', c0: [1.9, 1.75, 3.2], c1: [1.3, 1.5, 2.2], l0: [-0.15, 1.2, -0.4], l1: [-0.1, 1.15, -0.45], fov: 54 },
  pasadena: { set: 'pasadena', c0: [0.25, 2.1, -0.7], c1: [0.05, 1.6, -0.15], l0: [-1.0, 1.7, 0.7], l1: [-1.05, 1.4, 0.9], fov: 56 },
  thrust: { set: 'space', antic: 0.08, c0: [1.4, -1.0, 2.6], c1: [1.9, -0.1, 2.8], l0: [0.3, 0.1, 0], l1: [0.3, 0.2, 0], fov: 54 },
  printLb: { set: 'denver', c0: [1.15, 1.42, 0.65], c1: [0.98, 1.34, 0.4], l0: [0.7, 1.12, -0.38], l1: [0.7, 1.07, -0.4], fov: 50, look: { insert: 1 } },
  lbStamp: { set: 'denver', c0: [0.75, 1.75, 0.75], c1: [0.72, 1.55, 0.5], l0: [0.7, 0.85, -0.25], l1: [0.7, 0.85, -0.3], fov: 50, look: { insert: 1 } },
  butCal: { set: 'pasadena', c0: [0.9, 1.5, 0.3], c1: [0.4, 1.45, 0.0], l0: [-1.0, 1.35, 0.7], l1: [-1.0, 1.3, 0.8], fov: 54 },
  newton: { set: 'pasadena', c0: [-1.3, 1.2, 1.05], c1: [-1.4, 1.14, 0.85], l0: [-1.43, 1.1, 0.0], l1: [-1.43, 1.1, 0.0], fov: 50, look: { insert: 1 } },
  scale: { set: 'void', c0: [-1.5, 2.0, 8.4], c1: [-0.4, 2.6, 7.8], l0: [0, 2.2, 0], l1: [0, 2.3, 0], fov: 60 },
  scaleTip: { set: 'void', antic: 0.08, c0: [1.6, 1.4, 6.4], c1: [1.0, 1.9, 5.7], l0: [-0.1, 2.4, 0], l1: [0.0, 2.8, 0], fov: 58 },
  drift: { set: 'space', ease: 'drift', c0: [-1.0, 1.2, 8.5], c1: [-6.5, 0.4, 8.5], l0: [-0.5, 0.3, 0], l1: [-6.8, -0.3, 0], fov: 56 },
  nobody: { set: 'pasadena', c0: [2.6, 2.3, 4.2], c1: [1.6, 2.7, 3.4], l0: [0, 2.2, -1.5], l1: [0, 2.8, -2.4], fov: 56 },
  uneasy: { set: 'pasadena', c0: [0.6, 1.55, -0.1], c1: [0.25, 1.5, 0.05], l0: [-1.1, 1.4, 0.95], l1: [-1.1, 1.38, 0.95], fov: 48 },
  meeting: { set: 'denver', c0: [4.1, 2.1, 4.0], c1: [3.6, 2.2, 3.6], l0: [2.6, 1.4, 0.2], l1: [2.7, 1.45, 0.3], fov: 60 },
  arrive: { set: 'space', c0: [0.8, 2.2, 6.0], c1: [1.6, 1.4, 5.2], l0: [0, 0.6, -1], l1: [0, 0.0, -2.5], fov: 54 },
  fire: { set: 'space', antic: 0.08, c0: [3.2, 0.2, 2.6], c1: [2.6, -0.5, 3.6], l0: [0, -0.4, 0], l1: [0, -0.8, 0], fov: 54 },
  plan226: { set: 'space', c0: [3, 4, 104], c1: [0, 2, 92], l0: [0, -3, 0], l1: [0, -3, 0], fov: 54 },
  real57: { set: 'space', antic: 0.08, c0: [6, 22, 74], c1: [2, 2, 62], l0: [0, -6, 0], l1: [2, -1, 0], fov: 54 },
  behind: { set: 'space', look: { warm: -0.12, sat: 0.95 }, c0: [-4, 10, 100], c1: [-1, 8, 88], l0: [0, -1, 0], l1: [3, -2, 0], fov: 50 },
  silent: { set: 'pasadena', ease: 'drift', c0: [0.0, 1.7, 4.6], c1: [0.0, 1.9, 3.4], l0: [0, 2.0, -1.0], l1: [0, 2.3, -2.0], fov: 56 },
  burnUp: { set: 'space', c0: [-3.2, 0.5, 2.6], c1: [-2.3, 0.2, 3.4], l0: [0, 0.7, 0], l1: [0.4, 0.6, 0], fov: 56 },
  skip: { set: 'space', c0: [-1, 2.6, 14], c1: [3, 3.2, 16], l0: [-3, 2.8, 0], l1: [5, 4.5, 0], fov: 54 },
  nasaSays: { set: 'press', c0: [0.6, 1.65, 2.7], c1: [0.25, 1.72, 2.05], l0: [0, 1.7, -0.9], l1: [0, 1.75, -0.9], fov: 54 },
  checks: { set: 'press', c0: [0.25, 1.75, 2.3], c1: [0.1, 1.62, 1.98], l0: [0, 1.55, 0], l1: [0, 1.5, 0], fov: 52, look: { insert: 1 } },
  youScale: { set: 'room', c0: [1.4, 1.0, 4.6], c1: [0.9, 1.3, 3.8], l0: [-0.1, 0.95, 0.5], l1: [0.3, 1.3, 0.3], fov: 56 },
  youPick: { set: 'room', c0: [0.05, 1.7, 3.9], c1: [0.4, 1.75, 3.5], l0: [0.3, 1.95, 0.3], l1: [0.3, 2.0, 0.3], fov: 54 },
  endLoop: { set: 'space', ease: 'drift', c0: [-0.6, 0.4, 3.4], c1: [1.5, 0.9, 5.4], l0: [-0.3, 0.75, 0], l1: [0.2, 0.9, 0], fov: 54 },
};
function shotAt(t) {
  const sh = window.SHOTS; let cur = sh[sh.length - 1];
  if (t < sh[0].start) return { name: sh[0].shot, p: 0, local: 0, s: sh[0] };
  for (const s of sh) if (t >= s.start && t < s.start + s.dur) { cur = s; break; }
  return { name: cur.shot, p: clamp((t - cur.start) / cur.dur), local: t - cur.start, s: cur };
}
const pop = popIn;
const chat = (t, i) => clamp(0.5 + 0.5 * Math.sin(t * 13 + i * 2) + 0.3 * Math.sin(t * 7.3 + i));
const keyFrom = (x, y, z, tx, ty, tz) => { key.position.set(x, y, z); key.target.position.set(tx, ty, tz); key.target.updateMatrixWorld(); };
const at = (b, x, y, z, ry = 0, s = 1) => { b.g.position.set(x, y, z); b.g.rotation.y = ry; b.g.scale.setScalar(s); b.g.visible = true; };
const typing = (t, k = 0) => ({ armL: [-0.62 + 0.05 * Math.sin(t * 17 + k), 0.04], armR: [-0.62 + 0.05 * Math.sin(t * 19 + 1 + k), -0.04], elL: 1.02 + 0.12 * Math.sin(t * 17 + k), elR: 1.02 + 0.12 * Math.sin(t * 19 + 1 + k) });
let SHK = 0; // camera shake amount for this frame

function craftCommon(t, o = {}) { // reset everything on the craft, then switch on what the shot wants
  CRAFT.visible = true; CRAFT.position.set(0, 0, 0); CRAFT.rotation.set(0, 0, 0); CRAFT.R.rotation.set(0, 0, 0); CRAFT.scale.setScalar(1); CRAFT.wing.rotation.set(0, 0, 0);
  CRAFT.main.upd(t, 0); CRAFT.thr.forEach(f => f.upd(t, 0)); CRAFT.plasma.upd(t, 0); CRAFT.shield.material.opacity = 0; CRAFT.tag.visible = true;
  SPACEDUST.forEach(m => m.visible = false); }
function burning(t, p, k = 1) { // re-entry: plasma trail to +x, hot shield, pieces breaking off
  CRAFT.plasma.upd(t, k, 5.5, 0.55, 1.3); CRAFT.plasma.position.set(0.3, 0.1, 0); CRAFT.shield.material.opacity = 0.22 * k + 0.06 * Math.sin(t * 40); CRAFT.shield.scale.set(1.15, 1, 1); CRAFT.shield.position.x = -0.15;
  CRAFT.R.rotation.set(0.15 * Math.sin(t * 9), 0.3 + 0.1 * Math.sin(t * 5), 0.25 + 0.06 * Math.sin(t * 13));
  SPACEDUST.forEach((m, i) => { const q = ((t * (0.8 + rnd(i) * 0.6) + rnd(i + 3)) % 1); m.visible = k > 0.4; m.position.set(0.4 + q * 5 * (0.6 + rnd(i + 1)), (rnd(i + 5) - 0.5) * 1.4 * q + 0.1, (rnd(i + 8) - 0.5) * 1.2 * q); m.rotation.set(t * 7 + i, t * 5, i); m.scale.setScalar(1 + rnd(i) * 2); }); }

function render(t) {
  const { name, p, local } = shotAt(t); const sh = S[name];
  for (const k in SETS) SETS[k].visible = k === sh.set;
  sky.visible = stars.visible = false; scene.fog = null; redL.intensity = 0; warmL.intensity = 0; SHK = 0.003;
  amb.color.set(0xe4e2ff); amb.intensity = 1.0; key.color.set(0xfff4e4); key.intensity = 2.0; keyFrom(3, 8, 8, 0, 1.5, 0); rim.intensity = 1.2; rim.color.set(0x9fc8ff); rim.position.set(-5, 6, -6);
  const k = sh.ease === 'drift' ? E('sine.inOut', p) : antic(p, sh.antic ?? 0.035);
  camera.position.set(...lerp3(sh.c0, sh.c1, k)); camera.fov = lerp(sh.fov, sh.fov1 ?? sh.fov, k);
  const L = lerp3(sh.l0, sh.l1, k);

  // ================= SPACE =================
  if (sh.set === 'space') {
    scene.background = new THREE.Color(0x020208); sky.visible = stars.visible = true; setSky(0x010104, 0x04040c, 0x060612);
    amb.color.set(0x8a90c8); amb.intensity = 0.55; key.color.set(0xfff0dc); key.intensity = 2.8; keyFrom(6, 4, 7, 0, 0, 0); rim.color.set(0xff9a6a); rim.intensity = 1.6; rim.position.set(-4, -3, -5);
    craftCommon(t); MARS.visible = true; MARS.position.set(10, -14, -70); MARS.rotation.y = t * 0.01; MARS.atmo.material.uniforms.k.value = 1.2; EARTH.visible = false; SUNL.visible = false;
    ORB.visible = false; DOT.visible = false; L226.visible = L57.visible = false; DRIFTP.visible = DRIFTR.visible = false; MONTH.visible = false; RINGS.forEach(r => r.visible = false); SIGNAL.visible = false; QMARK.visible = false;
    const hot = name === 'hookBurn' || name === 'burnUp' || name === 'endLoop';
    if (hot) { MARS.position.set(0, -31.6, -8); MARS.rotation.set(0.2, t * 0.05, 0); MARS.atmo.material.uniforms.k.value = 2.2; amb.color.set(0xffb890); amb.intensity = 0.8; key.color.set(0xffc080); rim.color.set(0xff6a2a); rim.intensity = 2.4; redL.color.set(0xff6a2a); redL.position.set(0.6, 0.3, 1.2); redL.intensity = 6; redL.distance = 6;
      const kk = name === 'endLoop' ? 1 - 0.4 * p : name === 'burnUp' ? 0.6 + 0.4 * p : 1; burning(t, p, kk); CRAFT.position.set(-0.6 * p, 0.6, 0); SHK = 0.02 * kk;
      if (name === 'burnUp') { CRAFT.rotation.y = -0.5; SPACEDUST.forEach(m => m.visible = p > 0.35); } }
    if (name === 'hookTiny') { MARS.position.set(-12, -18, -75); }
    if (name === 'hookCraft') { MARS.position.set(-12, -18, -75); SUNL.visible = true; SUNL.position.set(30, 18, -60); SUNL.scale.setScalar(14); CRAFT.R.rotation.set(0.12, -0.9 + 1.1 * antic(clamp(p / 0.6), 0.15), 0.06); CRAFT.position.y = 0.4 + 0.05 * Math.sin(t * 1.5); }
    if (name === 'cruise') { MARS.position.set(-40, 6, -260); EARTH.visible = true; EARTH.position.set(22, -4, 40); EARTH.scale.setScalar(2.2); SUNL.visible = true; SUNL.position.set(-60, 30, -120); SUNL.scale.setScalar(26);
      CRAFT.position.set(-0.6 * p, 0.5, -0.5 * p); CRAFT.R.rotation.set(0.1, 0.5 - 0.6 * p, 0.08 * Math.sin(t)); CRAFT.wing.rotation.x = -1.4 * (1 - E('back.out(1.4)', clamp(p / 0.6))); CRAFT.main.upd(t, 0); }
    if (name === 'thrust') { MARS.position.set(-20, -10, -120); const fires = [0.08, 0.32, 0.56, 0.78]; let kick = 0;
      CRAFT.thr.forEach((f, i) => { const a = clamp((p - fires[i]) / 0.13); const on = a > 0 && a < 1 ? Math.min(1, Math.sin(a * Math.PI) * 1.6) : 0; f.upd(t, on, 1.6, 0.18, 0.7); kick += hit(p * 2.4, fires[i] * 2.4, 0.25) * (a > 0 ? 1 : 0); });
      CRAFT.R.rotation.set(0.25 - 0.06 * kick, -0.5 + 0.3 * p, 0.05 * kick); CRAFT.position.y = 0.03 * kick; CRAFT.position.x = 0.06 * kick; SHK = 0.004 + 0.01 * kick; }
    if (name === 'drift') { MARS.position.set(-34, -26, -40); DRIFTP.visible = DRIFTR.visible = true; DRIFTP.position.set(0.5, 0.35, 0); DRIFTR.position.set(0.5, 0.35, 0);
      const x = lerp(0, -7.5, E('sine.inOut', p)); CRAFT.position.set(x, 0.35 - 0.012 * x * x, 0); CRAFT.scale.setScalar(0.7); CRAFT.R.rotation.set(0.1, 1.2, 0.05 + 0.02 * x); MONTH.visible = true; drawMonth(Math.min(9, 1 + Math.floor(p * 9.4))); MONTH.position.set(CRAFT.position.x + 0.2, 2.35, 0.5); MONTH.lookAt(camera.position); }
    if (name === 'arrive') { MARS.position.set(0, -26, -46); MARS.rotation.y = 0.8 + t * 0.01; const q = antic(p, 0.06); CRAFT.position.set(0, lerp(1.6, 0.2, q), lerp(1.0, -2.5, q)); CRAFT.R.rotation.set(-0.5, 0.4, 0.1); SUNL.visible = true; SUNL.position.set(40, 30, -90); SUNL.scale.setScalar(16); }
    if (name === 'fire') { MARS.position.set(-6, -24, -40); const ig = clamp((p - 0.12) / 0.1); CRAFT.R.rotation.set(0.2, 0.6, 0.15); CRAFT.main.upd(t, ig * (0.85 + 0.15 * Math.sin(t * 50)), 2.6, 0.18, 0.7); SHK = 0.003 + 0.012 * ig; CRAFT.position.x = -0.05 * ig * p; }
    if (name === 'plan226' || name === 'real57' || name === 'behind' || name === 'skip') {
      MARS.position.set(0, -30, 0); MARS.rotation.set(1.2, 1.9 + t * 0.02, 0); ORB.visible = true; ORB.position.copy(MARS.position); ORB.rotation.set(0, 0, 0); CRAFT.visible = false; amb.intensity = 0.7; keyFrom(10, 14, 12, 0, 0, 0); key.intensity = 2.4;
      PLAN.visible = name !== 'skip'; REAL.visible = name !== 'plan226' && name !== 'skip'; DOT.visible = true;
      if (name === 'plan226') { const a = lerp(2.05, 1.0, E('sine.inOut', p)); DOT.position.set(Math.cos(a) * RP, Math.sin(a) * RP - 30, 1); DOT.scale.setScalar(4); DOT.material.color.set(0xffffff).multiplyScalar(2); pop(L226, (p - 0.12) / 0.14, 4.5); L226.position.set(-9, 19, 3); }
      if (name === 'real57') { const a = lerp(2.0, 1.15, E('sine.inOut', p)); DOT.position.set(Math.cos(a) * RR, Math.sin(a) * RR - 30, 1); DOT.scale.setScalar(4); DOT.material.color.set(0xff6a5a).multiplyScalar(2); L226.visible = true; L226.position.set(-9, 19, 3); L226.scale.setScalar(4.5);
        pop(L57, (p - 0.2) / 0.14, 4.2); L57.position.set(8, 10, 3); REAL.children.forEach(m => m.material.color.setRGB(2, 0.35 + 0.25 * Math.sin(t * 14), 0.4)); SHK = 0.004; }
      if (name === 'behind') { ORB.rotation.set(0.15, -1.0, 0); const a = lerp(1.6, 0.6, p); const v = V3(Math.cos(a) * RR, Math.sin(a) * RR, 0).applyEuler(ORB.rotation).add(MARS.position); DOT.position.copy(v); DOT.scale.setScalar(2.2);
        const hidden = p > 0.55; RINGS.forEach((r, i) => { const q = ((t * 0.9 + i / 5) % 1); r.visible = !hidden || q < 0; r.position.lerpVectors(v, camera.position, q * 0.35); r.lookAt(camera.position); r.scale.setScalar(1.5 + q * 9); r.material.opacity = (1 - q); });
        SIGNAL.visible = true; drawSignal(hidden ? 0 : 5 - Math.floor(p * 6), hidden); SIGNAL.scale.setScalar(9); SIGNAL.position.set(L[0], L[1] + 26, 10); SIGNAL.lookAt(camera.position); }
      if (name === 'skip') { CRAFT.visible = true; CRAFT.scale.setScalar(0.35); CRAFT.R.rotation.z = 2.5 * E('expo.out', p); CRAFT.plasma.upd(t, 1 - p, 1.5, 0.2, 0.5); const q = E('power2.out', p); DOT.position.set(lerp(-6, 7, p), lerp(3.4, 1.0, clamp(p * 2)) + Math.max(0, p - 0.5) * 9, 0); DOT.material.color.set(0xff8a3a).multiplyScalar(2); DOT.scale.setScalar(1 + p);
        pop(QMARK, (p - 0.55) / 0.15, 1.5); QMARK.position.set(DOT.position.x - 0.4, DOT.position.y + 2.2, 0.5); QMARK.lookAt(camera.position); CRAFT.position.copy(DOT.position); DOT.visible = false; }
    }
    if (name === 'behind') { MARS.atmo.material.uniforms.k.value = 1.6; }
  }

  // ================= LAUNCH PAD =================
  if (sh.set === 'pad') { scene.background = new THREE.Color(0x1a1438); sky.visible = stars.visible = true; setSky(0x0a0c2e, 0x3a2a6a, 0xff8a5a); amb.color.set(0xb8b0ff); amb.intensity = 0.85; keyFrom(-8, 10, 10, 0, 6, 0); key.intensity = 1.2; key.color.set(0xd8d0ff); rim.color.set(0xff9a5a); rim.intensity = 1.6; rim.position.set(6, 4, -10);
    const ig = name === 'launch' ? clamp((p - 0.62) / 0.12) : 1, up = name === 'liftoff' ? 26 * E('power2.in', p) : 0; ROCKET.position.y = up;
    RFLAME.upd(t, ig * (0.85 + 0.15 * Math.sin(t * 40)), 8 + up * 0.2, 0.8, 3.2); padL.intensity = 40 * ig; SHK = 0.004 + 0.02 * ig;
    SMOKE.forEach((m, i) => { const q = ((t * 0.35 + rnd(i)) % 1), a = rnd(i + 4) * 6.28, r = (2 + q * 9) * ig; m.visible = ig > 0; m.position.set(Math.cos(a) * r, 0.8 + q * 2.5 + rnd(i) * 1.5, Math.sin(a) * r * 0.7); m.scale.setScalar((1.2 + q * 3) * ig); });
    WATCH.forEach((b, i) => { at(b, -5.5 + i * 1.9 + (i % 2) * 0.4, 0, 9.6 + (i % 3) * 0.7, Math.PI + (i - 3) * 0.08); b.g.visible = camera.position.distanceTo(b.g.position) > 3.5; pose(b, { t: t + i, expr: ig > 0 ? 'shock' : 'happy', nod: -0.35 - 0.15 * ig, armR: i % 3 === 0 && ig > 0 ? [-2.5, 0.3] : [-0.3, 0.15], armL: i % 3 === 1 && ig > 0 ? [-2.4, -0.3] : [-0.3, -0.15] }); }); }

  // ================= DENVER =================
  if (sh.set === 'denver') { scene.background = new THREE.Color(0x2a1e14); amb.color.set(0xfff0e0); amb.intensity = 1.05; keyFrom(-1, 6, 3, 0, 1, -1); key.intensity = 1.8; key.color.set(0xfff4e0); rim.color.set(0x7ad8ff); rim.intensity = 1.0; denL.intensity = 5;
    const ins = name === 'printLb' || name === 'lbStamp';
    drawLbScreen(name === 'denver' ? clamp(p * 1.4) : 1, false); drawPaperLb();
    PAPER.position.y = 0.22 + (name === 'printLb' ? 0.25 * E('power2.out', clamp(p / 0.6)) : name === 'denver' ? 0.12 * p : 0.25); PAPER.rotation.x = -0.35;
    if (name === 'lbStamp') { PAPER.position.y = 0.22; }
    // the stamp slams on a paper lying on the desk in lbStamp
    STAMPER.visible = name === 'lbStamp'; LBSTAMP.visible = false;
    if (name === 'lbStamp') { const PL = V3(0.5, 0.79, -0.05); PAPER.position.set(0, 0.012, 0.32); PAPER.rotation.x = -Math.PI / 2; const d = 1 - E('power3.in', clamp(p / 0.32)), up = clamp((p - 0.42) / 0.25);
      STAMPER.position.set(0.5, 0.79 + 0.6 * d + 0.35 * E('power2.out', up), 0.27); LBSTAMP.visible = p > 0.32; LBSTAMP.rotation.set(-Math.PI / 2, 0, 0.12); LBSTAMP.position.set(0.5, 0.80, 0.3); LBSTAMP.scale.setScalar(1 + 0.25 * hit(p, 0.32, 0.25)); SHK = 0.012 * hit(p, 0.32, 0.25); }
    else PAPER.position.x = 0;
    const meet = name === 'meeting';
    ENG.g.visible = !ins || name === 'printLb';
    if (!meet) { at(ENG, -0.25, 0, 0.06, Math.PI - 0.55); pose(ENG, name === 'printLb' ? { t, sit: true, expr: 'happy', armL: [-0.6, 0.05], armR: [-1.0, -0.1], elR: 0.7, turn: 0.45, nod: 0.1 } : { t, sit: true, expr: 'happy', ...typing(t), turn: -0.25 + 0.3 * E('back.out(2)', clamp((p - 0.55) / 0.2)), nod: 0.1, look: p > 0.6 ? [0.4, 0.1] : null }); }
    else { at(ENG, 2.0, 0, 1.25, 2.6); pose(ENG, { t, expr: 'worry', talk: chat(t, 2), armR: [-1.6 + 0.3 * Math.sin(t * 5), 0.3], armL: [-0.4, -0.2], turn: -0.2 }); }
    MEET.forEach((b, i) => { b.g.visible = meet; if (!meet) return; b.g.visible = true; const a = [-0.9, 0.5, 1.7][i]; at(b, 2.7 + Math.sin(a) * 1.35, 0, 0.6 + Math.cos(a) * 1.35, a + Math.PI + (i === 1 ? 0.6 : 0)); pose(b, { t: t + i, expr: i === 1 || p > 0.6 ? 'worry' : 'focus', armL: [-0.5, -0.2], armR: p > 0.6 ? [-0.4 - 0.9 * E('back.out(2)', clamp((p - 0.6) / 0.15)), 0.5] : i === 2 ? [-1.1, 0.2] : [-0.4, 0.2], look: p > 0.6 ? [0.4, 0.3] : null, nod: 0.06 * Math.sin(t * 3 + i), turn: i === 1 ? -0.4 : 0.3 * Math.sin(t + i) }); b.g.visible = camera.position.distanceTo(b.g.position.clone().setY(1.4)) > 2.0; });
    NEVER.visible = false; if (meet) { pop(NEVER, (p - 0.6) / 0.12, 1); NEVER.position.set(2.7, 2.25, -2.45); NEVER.rotation.z = 0.12; SHK = 0.003 + 0.012 * hit(p, 0.6, 0.2); }
  }

  // ================= PASADENA =================
  if (sh.set === 'pasadena') { scene.background = new THREE.Color(0x0a0e1c); amb.color.set(0xd4d8ec); amb.intensity = 0.9; keyFrom(3, 7, 5, -0.5, 1, 0); key.intensity = 1.5; key.color.set(0xe8f0ff); rim.color.set(0xffa060); rim.intensity = 1.5; rim.position.set(-6, 4, -2); pasL.intensity = 4; wallL.intensity = 6;
    const lost = name === 'silent';
    drawWall(name === 'nobody' ? p : name === 'uneasy' ? 1 : name === 'pasadena' ? 0 : 0.2, lost, name === 'nobody' ? 0.4 + 0.6 * p : 1);
    CONS.forEach((c, i) => { drawWave(c.s2, i, t, lost); if (i) drawWave(c.s, i + 3, t, lost); });
    if (name === 'newton' || name === 'butCal') drawNewton(name === 'newton' ? p : 0); else drawWave(NAVS, 7, t, lost);
    if (lost) { pasL.intensity = 2; wallL.color.set(0xff3b50); wallL.intensity = 7; } else wallL.color.set(0x3de8ff);
    at(NAV, -1.1, 0, 0.95, Math.PI - 0.75); NAV.g.visible = name !== 'newton';
    let o = { t, sit: true, expr: 'happy', ...typing(t, 2), nod: 0.1, turn: 0.15 };
    if (name === 'butCal') { const u = E('back.out(2)', clamp((p - 0.55) / 0.2)); o = { t, sit: true, expr: p > 0.6 ? 'happy' : 'focus', armL: [-0.6 - 0.45 * u, 0.05 + 0.15 * u], armR: [-0.62 - 0.45 * u, -0.04 - 0.15 * u], elL: 1.0 - 0.3 * u, elR: 1.0 - 0.3 * u, nod: 0.05, turn: 0.25 - 0.2 * p, look: [-0.7 + 0.5 * p, 0.3 - 0.4 * p] }; }
    if (name === 'uneasy') o = { t, sit: true, expr: 'worry', armR: [-2.5, 0.55], elR: 1.9, armL: [-0.6, 0.05], elL: 1.0, nod: -0.05, turn: 0.35 + 0.12 * Math.sin(t * 2), tilt: 0.12, look: [-0.6, 0.2] };
    if (name === 'silent') o = { t, sit: true, expr: 'shock', armL: [-0.4, 0.05], armR: [-0.4, -0.05], nod: -0.2, turn: 0.6 };
    pose(NAV, o);
    QBUB.visible = false; if (name === 'uneasy') { pop(QBUB, (p - 0.25) / 0.12, 0.45); QBUB.position.set(-0.75, 1.68, 0.7); QBUB.lookAt(camera.position); }
    CREW.forEach((b, i) => { const P = [[-2.6, -0.45, Math.PI - 0.3], [0.0, -0.55, Math.PI], [2.6, -0.45, Math.PI + 0.3], [1.1, 0.95, Math.PI + 0.6]][i]; at(b, P[0], 0, P[1], P[2]); b.g.visible = camera.position.distanceTo(b.g.position) > 1.6;
      pose(b, lost ? { t: t + i, expr: 'shock', armL: [-0.3, -0.1], armR: i === 3 ? [-1.6, 0.4] : [-0.3, 0.1], nod: -0.25, turn: 0.2 * (i - 1.5) } : { t: t + i, expr: i === 3 ? 'happy' : 'calm', ...typing(t, i), nod: 0.12, turn: 0.1 * Math.sin(t + i), talk: 0 }); });
    CUP.visible = name === 'nobody'; CUP.position.set(1.15, 0.8, 0.2);
    PACKET.visible = name === 'butCal'; if (PACKET.visible) { const q = E('power2.inOut', clamp(p / 0.8)); PACKET.position.set(lerp(-3.6, -1.38, q), lerp(2.6, 1.15, q) + 0.25 * Math.sin(q * Math.PI), lerp(-0.6, -0.05, q)); PACKET.lookAt(camera.position); PACKET.scale.setScalar(lerp(1, 0.3, q * q)); PACKET.visible = q < 0.98; }
  }

  // ================= VOID: the scale =================
  if (sh.set === 'void') { scene.background = new THREE.Color(0x140a2e); amb.color.set(0xd0c8ff); amb.intensity = 1.0; keyFrom(3, 8, 6, 0, 1.5, 0); key.intensity = 1.7; rim.color.set(0xC6FF3D); rim.intensity = 1.5; voidL.intensity = 4;
    VSTARS.forEach((m, i) => { m.position.set(Math.sin(i * 2.4) * (5 + rnd(i) * 6), ((t * (0.4 + rnd(i) * 0.5) + rnd(i * 5) * 8) % 8) - 0.5, Math.cos(i * 2.4) * (5 + rnd(i) * 6) - 3); m.lookAt(camera.position); });
    let ang = name === 'scale' ? 0.04 * Math.sin(t * 2.2) : -0.42 * (1 - Math.exp(-p * 9) * Math.cos(p * 22)) * clamp(p / 0.04);
    BEAM.rotation.z = -ang; SCALE.updateMatrixWorld(true); PANS.forEach(P => { const w = V3(); P.hang.getWorldPosition(w); P.p.position.set(w.x, w.y - 1.25 - 0.1, w.z); });
    LBL_LB.position.set(PANS[0].p.position.x + 0.35, PANS[0].p.position.y + 1.25, 0.7); LBL_N.position.set(PANS[1].p.position.x - 0.45, PANS[1].p.position.y + 0.8, 0.7); LBL_LB.lookAt(camera.position); LBL_N.lookAt(camera.position); LBL_LB.visible = LBL_N.visible = name === 'scale';
    X445.visible = false; if (name === 'scaleTip') { pop(X445, (p - 0.3) / 0.14, 1); X445.position.set(0.0, 4.6, -0.3); SHK = 0.003 + 0.02 * hit(p, 0.02, 0.2); }
    at(SBEAN, 1.25, 0, 1.9, -0.4); pose(SBEAN, name === 'scale' ? { t, expr: 'focus', armR: [-1.4, 0.4], armL: [-0.3, -0.1], turn: -0.3, look: [-0.6, 0.3] } : { t, expr: 'shock', armL: [-1.9, -0.5], armR: [-1.9, 0.5], lean: -0.06, squash: 0.06 * hit(p, 0.02, 0.3) });
  }

  // ================= PRESS =================
  if (sh.set === 'press') { scene.background = new THREE.Color(0x10142a); amb.color.set(0xe0e4ff); amb.intensity = 0.9; keyFrom(2, 7, 6, 0, 1.4, -0.6); key.intensity = 1.6; rim.color.set(0xffd080); rim.intensity = 1.3; pressL.intensity = 30;
    at(SPK, 0, 0, -1.0, 0); pose(SPK, { t, expr: 'worry', talk: name === 'nasaSays' ? chat(t, 4) : 0, armR: [-1.1 + 0.25 * Math.sin(t * 3), 0.25], elR: 0.9, armL: [-0.9, -0.15], nod: 0.05 * Math.sin(t * 4), turn: 0.15 * Math.sin(t * 1.1) });
    REPS.forEach((b, i) => { at(b, -1.9 + i * 0.76 + (i > 2 ? 0.4 : -0.4), 0, 1.6 + (i % 2) * 0.5, Math.PI); b.g.visible = camera.position.distanceTo(b.g.position) > 1.4 && Math.abs(b.g.position.x - camera.position.x) > 0.6; pose(b, { t: t + i, expr: 'focus', armR: i % 2 ? [-1.5, 0.2] : [-0.4, 0.1], nod: -0.1 }); });
    FLASH.forEach((m, i) => { const q = (t * 1.3 + rnd(i) * 3) % 1.7; m.material.opacity = q < 0.12 ? 1 - q / 0.12 : 0; m.position.set(-1.6 + i * 1.1, 2.0 + (i % 2) * 0.3, 1.8); });
    CLIP.visible = name === 'checks'; if (CLIP.visible) { CLIP.position.set(0, 1.5, 0); CLIP.rotation.set(-0.08, 0.04 * Math.sin(t), 0.02); drawClip(p); pop(NOBODY, (p - 0.58) / 0.1, 1); NOBODY.rotation.z = 0.14; SHK = 0.003 + 0.012 * hit(p, 0.58, 0.2); }
  }

  // ================= ROOM =================
  if (sh.set === 'room') { scene.background = new THREE.Color(0x14123a); amb.color.set(0xe0d8ff); amb.intensity = 1.0; keyFrom(3, 7, 7, 0, 1.5, -1); key.intensity = 1.5; rim.color.set(0x3de8ff); rim.intensity = 1.4; roomL.intensity = 6;
    FAIRY.forEach((m, i) => m.material.color.setHSL(0.1, 1, 0.55 + 0.25 * Math.sin(t * 4 + i * 1.3)));
    const kgOn = name === 'youScale' ? Math.floor(local * 2.5) % 2 : 1; BDISP.draw('b' + kgOn, (c, W, H) => { c.fillStyle = '#0a1a14'; c.fillRect(0, 0, W, H); c.font = '700 70px "JetBrains Mono"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#C6FF3D'; c.fillText(kgOn ? '68 kg' : '150 lb', W / 2, H / 2 + 4); });
    if (name === 'youScale') { const st = E('power2.inOut', clamp(p / 0.55)); at(YOU, lerp(-0.9, 0.3, st), lerp(0, 0.06, clamp((p - 0.45) / 0.1)), lerp(0.9, 0.3, st), lerp(1.2, 0.2, st)); pose(YOU, { t, walk: st < 1 ? t * 8.5 : null, expr: p > 0.6 ? 'focus' : 'calm', nod: p > 0.6 ? 0.45 : 0.05, armL: [-0.3, -0.15], armR: [-0.3, 0.15] }); }
    else { at(YOU, 0.3, 0.06, 0.3, name === 'endLoop' ? 0 : 0.15); pose(YOU, { t, expr: name === 'youPick' && p > 0.55 ? 'smirk' : 'happy', armL: [-1.25 + 0.15 * Math.sin(t * 3), -0.35], elL: 0.9, armR: [-1.25 + 0.15 * Math.sin(t * 3 + 1), 0.35], elR: 0.9, turn: 0.3 * Math.sin(t * 2.2), nod: -0.05 }); }
    BMET.visible = BIMP.visible = false;
    if (name === 'youPick') { pop(BMET, (p - 0.1) / 0.15, 0.95); BMET.position.set(0.05, 2.95, 0.5); BMET.rotation.z = 0.06; pop(BIMP, (p - 0.32) / 0.15, 0.95); BIMP.position.set(0.6, 2.5, 0.55); BIMP.rotation.z = -0.06; }
  }

  camera.position.x += Math.sin(t * 1.7) * 0.01 + Math.sin(t * 37) * SHK; camera.position.y += Math.sin(t * 2.3 + 1) * 0.01 + Math.cos(t * 41) * SHK;
  camera.lookAt(L[0] + Math.sin(t * 37) * SHK * 0.5, L[1], L[2]); camera.updateProjectionMatrix();
  SHOOT(t, S, L, { ...GRADE[sh.set] });
}
window.FILM = { render };
window.FILM_READY = true;
