// ---------- shots ----------
const GRADE = { office: { warm: 0.03, bloom: 0.3 }, lab: { warm: -0.02, bloom: 0.9 }, campus: { bloom: 0.5, aperture: 0 }, void: { bloom: 1.1, sat: 1.2, air: 0 }, clinic: { warm: 0.02 }, study: { warm: 0.05, vignette: 0.6, bloom: 0.8 }, stage: { bloom: 0.9 }, today: { bloom: 1.2, sat: 1.2 }, archive: { warm: 0.05, bloom: 0.22 }, room: { bloom: 0.4, sat: 1.15 } };
const S = {
  hookAsk: { set: 'office', c0: [-0.95, 1.85, 5.2], c1: [-0.75, 1.72, 4.5], l0: [0.4, 1.3, -1.0], l1: [0.4, 1.25, -1.0], fov: 54 },
  hookDoor: { set: 'office', c0: [0.55, 1.5, 1.0], c1: [0.9, 1.42, 0.45], l0: [1.6, 1.3, -2.0], l1: [1.6, 1.25, -2.1], fov: 54 },
  campus: { set: 'campus', c0: [-1.8, 1.0, 7.5], c1: [0.6, 3.0, 4.2], l0: [0, 2.6, -10], l1: [0, 6.5, -16], fov: 58 },
  lab: { set: 'lab', c0: [-0.2, 1.6, 3.6], c1: [0.5, 1.75, 1.3], l0: [0.7, 1.45, -2.2], l1: [1.0, 1.65, -2.4], fov: 54 },
  labTty: { set: 'lab', c0: [0.1, 1.6, 0.8], c1: [0.45, 1.85, -0.2], l0: [1.1, 1.6, -2.4], l1: [1.1, 1.85, -2.4], fov: 54 },
  typeIn: { set: 'office', c0: [-0.2, 1.7, 1.05], c1: [-0.35, 1.6, 0.9], l0: [-0.72, 1.12, 0.05], l1: [-0.72, 1.12, 0.05], fov: 50 },
  typeOut: { set: 'office', c0: [0.0, 1.42, -0.25], c1: [-0.2, 1.5, -0.12], l0: [-1.05, 1.45, 0.25], l1: [-1.05, 1.48, 0.25], fov: 50 },
  menAlike: { set: 'office', c0: [-0.95, 1.5, 3.4], c1: [-0.6, 1.5, 2.9], l0: [-0.3, 1.35, -0.2], l1: [-0.3, 1.35, -0.2], fov: 54 },
  whatWay: { set: 'office', c0: [-0.1, 1.62, -0.18], c1: [-0.3, 1.5, -0.05], l0: [-1.05, 1.42, 0.25], l1: [-1.05, 1.4, 0.25], fov: 46 },
  secret: { set: 'void', c0: [0.3, 2.3, 6.2], c1: [0, 2.55, 2.9], l0: [0, 2.45, 0], l1: [0, 2.55, 0], fov: 54 },
  curtain: { set: 'void', orbit: [2.8, 0.9, 3.75, 2.4, 1.9], l0: [0, 2.2, 0], l1: [0, 1.6, -0.9], fov: 54 },
  keyword: { set: 'void', c0: [0.5, 2.2, 5.2], c1: [0.1, 2.35, 4.5], l0: [0, 2.25, 0.8], l1: [0, 2.35, 0.8], fov: 54 },
  flip: { set: 'void', c0: [-0.4, 2.5, 5.3], c1: [0, 2.65, 4.8], l0: [0, 2.6, 0.8], l1: [0, 2.65, 0.8], fov: 54 },
  iamSad: { set: 'office', c0: [-0.95, 1.65, 1.0], c1: [-0.75, 1.6, 0.9], l0: [-0.68, 1.12, 0.05], l1: [-0.68, 1.12, 0.05], fov: 50 },
  howLong: { set: 'office', c0: [0.02, 1.56, -0.32], c1: [-0.32, 1.5, -0.1], l0: [-1.05, 1.44, 0.25], l1: [-1.05, 1.42, 0.25], fov: 48 },
  watched: { set: 'lab', c0: [-0.9, 1.7, 2.1], c1: [-0.3, 1.65, 1.3], l0: [0.75, 1.45, -2.3], l1: [0.8, 1.45, -2.4], fov: 54 },
  knew: { set: 'office', c0: [-2.1, 1.6, 2.6], c1: [-1.7, 1.6, 2.15], l0: [0, 1.6, -0.2], l1: [0, 1.65, -0.2], fov: 54 },
  fewLines: { set: 'office', c0: [-0.18, 1.7, -0.1], c1: [-0.08, 1.48, -0.2], l0: [-1.05, 1.55, 0.25], l1: [-1.05, 1.42, 0.25], fov: 50 },
  leave: { set: 'office', c0: [-0.3, 1.8, 4.8], c1: [-0.65, 1.7, 4.1], l0: [0.35, 1.45, -1.0], l1: [0.35, 1.4, -1.0], fov: 54 },
  doctors: { set: 'clinic', c0: [0.4, 1.3, 4.4], c1: [0, 1.9, 5.8], l0: [0, 1.75, -1], l1: [0, 2.35, -1.5], fov: 54 },
  hundreds: { set: 'clinic', c0: [2.6, 1.6, 5.2], c1: [0, 3.4, 7.0], l0: [0, 1.2, -1.5], l1: [0, 2.6, -1.8], fov: 58 },
  horror: { set: 'study', c0: [0.35, 1.4, 2.3], c1: [0.08, 1.32, 1.75], l0: [0, 1.22, -0.6], l1: [0, 1.2, -0.6], fov: 60 },
  quote: { set: 'study', c0: [0.3, 1.2, 2.8], c1: [0, 2.5, 4.1], l0: [0, 1.1, -0.6], l1: [0, 3.25, -2.1], fov: 54 },
  normal: { set: 'clinic', c0: [-1.3, 2.1, 2.3], c1: [-0.45, 2.0, 1.9], l0: [-0.7, 1.35, -2.3], l1: [-0.4, 1.35, -2.3], fov: 54 },
  warn: { set: 'stage', c0: [-0.5, 1.8, 5.6], c1: [0.3, 1.95, 3.7], l0: [0.15, 1.9, -0.6], l1: [0.3, 1.95, -0.6], fov: 54 },
  years: { set: 'stage', c0: [1.9, 1.6, 3.6], c1: [-1.2, 1.85, 3.7], l0: [0.5, 2.1, -0.7], l1: [0.5, 2.2, -0.7], fov: 54 },
  today: { set: 'today', c0: [0, 4.6, 7.2], c1: [0.3, 2.3, 4.6], l0: [0, 1.4, -3], l1: [0, 1.7, -2.2], fov: 58 },
  billion: { set: 'today', c0: [0, 2.4, 4.0], c1: [0, 3.1, 5.4], l0: [0, 3.4, -2], l1: [0, 3.8, -2.6], fov: 54 },
  archive: { set: 'archive', c0: [0.7, 1.9, 2.2], c1: [0.2, 1.7, 1.55], l0: [0, 1.15, 0], l1: [0, 1.3, 0], fov: 54 },
  runs: { set: 'archive', c0: [0.55, 1.35, 1.9], c1: [0.1, 1.3, 1.35], l0: [0, 1.2, -0.1], l1: [0, 1.25, -0.1], fov: 54 },
  youType: { set: 'room', c0: [0.85, 1.6, 3.9], c1: [0.45, 1.7, 3.25], l0: [0.2, 1.75, -0.3], l1: [0.2, 1.8, -0.3], fov: 54 },
  endLoop: { set: 'office', c0: [-0.6, 1.65, 3.9], c1: [-0.95, 1.85, 5.2], l0: [0.4, 1.25, -1.0], l1: [0.4, 1.3, -1.0], fov: 54 },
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
const P_HIST = [{ who: 'u', s: 'Men are all alike.' }, { who: 'e', s: 'IN WHAT WAY?' }];
const P_COVER = [{ who: 'u', s: 'Men are all alike.' }, { who: 'e', s: 'IN WHAT WAY?' }, { who: 'x', s: '' }, { who: 'e', s: 'PLEASE GO ON.' }, { who: 'x', s: '' }, { who: 'e', s: 'TELL ME MORE.' }];
const HELLO = [{ who: 'u', s: 'Hello.' }, { who: 'e', s: 'HOW DO YOU DO. PLEASE TELL ME YOUR PROBLEM.' }];
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

function render(t) {
  const { name, p, local } = shotAt(t); const sh = S[name];
  for (const k in SETS) SETS[k].visible = k === sh.set;
  sky.visible = stars.visible = false; scene.fog = null; redL.intensity = 0; warmL.intensity = 0;
  amb.color.set(0xe4e2ff); amb.intensity = 1.0; key.color.set(0xfff4e4); key.intensity = 2.0; keyFrom(3, 8, 8, 0, 1.5, 0); rim.intensity = 1.2; rim.color.set(0x9fc8ff); rim.position.set(-5, 6, -6);
  const k = ease(p) * 0.85 + p * 0.15;
  if (sh.orbit) { const [a0, a1, r0, r1, y] = sh.orbit; const a = lerp(a0, a1 + Math.PI * 0.0, k); camera.position.set(Math.sin(lerp(0.6, 2.75, k)) * lerp(r0, r1, k), lerp(y + 0.3, y, k), Math.cos(lerp(0.6, 2.75, k)) * lerp(r0, r1, k) - 0.4 * k); }
  else camera.position.set(...lerp3(sh.c0, sh.c1, k));
  camera.fov = lerp(sh.fov, sh.fov1 ?? sh.fov, k);
  const L = lerp3(sh.l0, sh.l1, k);
  { const d = { hookAsk: 0.03, endLoop: 0.12, leave: 0.04, menAlike: 0.1, doctors: 0.16, hundreds: 0.1, normal: 0.1, warn: 0.14, years: 0.14, today: 0.12, youType: 0.1, hookDoor: 0.12, watched: 0.12, horror: 0.1 }[name] ?? 0; camera.position.lerp(new THREE.Vector3(...L), d); }

  // ================= OFFICE =================
  if (sh.set === 'office') {
    const ins = ['typeIn', 'typeOut', 'whatWay', 'iamSad', 'howLong', 'fewLines'].includes(name);
    scene.background = new THREE.Color(0x101828); amb.color.set(0xd8dcff); amb.intensity = 0.85; keyFrom(-3, 7, 6, 0, 1, -0.5); key.intensity = 1.6; key.color.set(0xffe8d0); rim.color.set(0x6ad8ff); rim.intensity = 1.4; rim.position.set(3, 5, -5);
    lampL.intensity = 6; hallL.intensity = 0;
    OHAND[0].rotation.z = -t * 0.8; OHAND[1].rotation.z = -t * 0.07 - 1.2;
    // paper content
    let lines = P_COVER, q = 1;
    if (name === 'typeIn') { lines = [HELLO[0]]; q = clamp(p * 1.3); }
    else if (name === 'typeOut') { lines = HELLO; q = clamp((p - 0.08) * 1.25); }
    else if (name === 'menAlike') { lines = [HELLO[1], P_HIST[0]]; q = clamp(p * 1.25); }
    else if (name === 'whatWay') { lines = [HELLO[1], ...P_HIST]; q = clamp((p - 0.1) * 1.6); }
    else if (name === 'iamSad') { lines = [...P_HIST, { who: 'u', s: 'I am sad.' }]; q = clamp(p * 1.4); }
    else if (name === 'howLong') { lines = [...P_HIST, { who: 'u', s: 'I am sad.' }, { who: 'e', s: 'HOW LONG HAVE YOU BEEN SAD?' }]; q = clamp((p - 0.08) * 1.35); }
    else if (name === 'fewLines') { const n = Math.min(6, 1 + Math.floor(p * 6.5)); lines = [{ who: 'e', s: 'IN WHAT WAY?' }, { who: 'x', s: '' }, { who: 'e', s: 'PLEASE GO ON.' }, { who: 'x', s: '' }, { who: 'e', s: 'I SEE.' }, { who: 'x', s: '' }, { who: 'e', s: 'TELL ME MORE.' }].slice(0, n + 1); q = clamp((p * 6.5 % 1) * 1.5); }
    drawPaper(TTY, lines, q);
    const printing = (lines[lines.length - 1].who === 'e' && q > 0 && q < 1);
    TTY.head.position.x = printing ? -0.25 + 0.5 * ((q * 9) % 1) : 0; TTY.head.position.y = 0.42 + (printing ? 0.01 * Math.sin(t * 60) : 0);
    // secretary
    const secOn = !ins; SEC.g.visible = secOn;
    if (secOn) { at(SEC, 0, 0, -0.45, -0.75);
      let o = { t, expr: 'calm', ...typing(t), turn: 0.15, nod: 0.12 };
      if (name === 'hookAsk' || name === 'endLoop') o = { t, expr: 'focus', armL: [-1.25, -0.12], armR: [-0.5, 0.25], turn: lerp(0.2, 0.85, ease(p * 2)), nod: -0.05, talk: name === 'hookAsk' && local > 1.45 ? chat(t, 1) : 0 };
      if (name === 'leave') o = { t, expr: 'focus', armL: [-1.25, -0.12], armR: [-0.5 + 0.2 * Math.sin(t * 3), 0.3], turn: 0.85, nod: -0.05, talk: p < 0.55 ? chat(t, 1) : 0 };
      if (name === 'menAlike') o = { t, expr: 'focus', ...typing(t), turn: 0.35, nod: 0.15 };
      if (name === 'knew') o = { t, expr: 'happy', armL: [-1.25, -0.12], armR: [-1.0, 0.15], turn: -0.25 + 0.1 * Math.sin(t * 2), nod: -0.05, sway: 0.03 * Math.sin(t * 3) };
      o.sit = true; if (o.armL && o.armL[0] === -1.25) { o.armL = [-0.6, 0.05]; o.elL = 1.05; } pose(SEC, o); }
    // the professor
    const jwOn = ['hookAsk', 'hookDoor', 'leave', 'endLoop'].includes(name); JW.g.visible = jwOn;
    let dOpen = 0;
    if (name === 'hookAsk' || name === 'endLoop') { at(JW, 1.6, 0, -1.0, -0.45); pose(JW, { t, expr: name === 'hookAsk' && local > 1.6 ? 'shock' : 'shock', armL: [-0.3, -0.25], armR: [-0.6, 0.3], nod: -0.04 }); }
    if (name === 'leave') { const w = clamp((p - 0.55) / 0.45); at(JW, lerp(1.6, 1.55, w), 0, lerp(-1.0, -1.9, w), -0.45); pose(JW, { t, expr: p > 0.3 ? 'shock' : 'calm', walk: w > 0 ? t * 9 : null, armL: [-0.3, -0.25], armR: p > 0.3 ? [-1.2, 0.2] : [-0.2, 0.2] }); dOpen = 1.25 * clamp((p - 0.4) / 0.2); }
    if (name === 'hookDoor') { const w = clamp(p / 0.6); at(JW, 1.42, 0, lerp(-1.4, -2.75, ease(w)), -0.1); pose(JW, { t, expr: 'shock', walk: w < 1 ? -t * 9 : null, armL: [-0.7, -0.2], elL: 1.1, armR: [-0.75, -0.12], elR: 1.3, sweat: true }); dOpen = 1.25 * (1 - ease(clamp((p - 0.62) / 0.3))); hallL.intensity = 3 * (dOpen / 1.25); JW.g.visible = p < 0.86; }
    DPIV.rotation.y = dOpen;
    for (const k2 in OBUB) OBUB[k2].visible = false;
    if (name === 'hookAsk') { pop(OBUB.leave, (local - 1.45) / 0.18, 0.95); OBUB.leave.position.set(-0.15, 2.6, -0.1); OBUB.leave.rotation.y = -0.15; }
    if (name === 'leave') { pop(OBUB.leave, (p - 0.04) / 0.1, 0.9); OBUB.leave.position.set(0.3, 2.6, -0.1); OBUB.leave.rotation.y = -0.15; }
    if (name === 'knew') { pop(OBUB.knew, (p - 0.2) / 0.12, 0.9); OBUB.knew.position.set(-0.2, 2.35, 0.1); OBUB.knew.rotation.y = -0.6; }
    // typing hand insert
    UHAND.visible = name === 'typeIn' || name === 'iamSad';
    if (UHAND.visible) { const hit = Math.max(0, Math.sin(t * 16)); UHAND.position.set(-0.56 + 0.04 * Math.sin(t * 3.1), 1.2 - 0.05 * hit, 0.07 + 0.05 * Math.sin(t * 2.3)); UHAND.rotation.set(0.15, 0, -0.95); UHAND.idx.rotation.x = 0.3 + 0.4 * hit; }
  }

  // ================= CAMPUS =================
  if (sh.set === 'campus') { scene.background = new THREE.Color(0x0e1236); sky.visible = stars.visible = true; setSky(0x050820, 0x1a1e5a, 0x4a3a7a); amb.color.set(0xb8c4ff); amb.intensity = 0.9; keyFrom(-6, 10, 6, 0, 2, -10); key.intensity = 1.1; key.color.set(0xb8c8ff); rim.intensity = 0.8; campL.intensity = 20;
    SNOW.forEach((m, i) => { const y = 7 - ((t * 0.7 + rnd(i) * 7) % 7); m.position.set(rnd(i * 3) * 10 - 5 + 0.3 * Math.sin(t + i), y, 6 - rnd(i * 7) * 14); m.lookAt(camera.position); });
    WALKERS.forEach((b, i) => { const x = ((t * 0.7 + i * 2.7) % 9) - 4.5; at(b, i % 2 ? -x : x, 0, -3.5 - i * 1.6, i % 2 ? -1.2 : 1.2, 0.95); pose(b, { t: t + i, walk: t * 8 + i, expr: 'calm' }); });
    at(CJW, lerp(-1.2, 0.4, p), 0, lerp(1.7, 0.5, p), 0.9); pose(CJW, { t, walk: t * 8, expr: 'happy', nod: -0.05 }); }

  // ================= LAB =================
  if (sh.set === 'lab') { scene.background = new THREE.Color(0x10141f); amb.color.set(0xc8d4ff); amb.intensity = 0.85; keyFrom(3, 7, 5, 0.5, 1, -2); key.intensity = 1.5; rim.color.set(0xffb060); rim.intensity = 1.2; labL.intensity = 5;
    REELS.forEach((r, i) => { r.rotation.z = t * (2 + (i % 3)) * (i % 2 ? 1 : -1); });
    CABS.forEach((g, i) => { if (g.leds) g.leds.forEach((m, j) => m.material.color.set(Math.sin(t * 9 + j * 1.7 + i) > 0.2 ? 0xffb030 : 0x3a2a10)); });
    drawPaper(LTTY, P_COVER.slice(0, 2), 1); LTTY.sheet.visible = false;
    at(LJW, 1.24, 0, -2.59, -0.4); pose(LJW, { t, expr: name !== 'watched' ? 'happy' : 'focus', ...typing(t, 1), nod: 0.15, turn: 0.1 * Math.sin(t * 1.3) });
    LSEC.g.visible = name === 'watched'; if (name === 'watched') { at(LSEC, -0.25, 0, -2.5, 0.6); pose(LSEC, { t, expr: 'calm', armL: [-1.1, -0.2], armR: [-0.2, 0.2], turn: 0.4, nod: 0.08 + 0.05 * Math.sin(t * 2.5) }); }
    pop(ELIZAL, name === 'labTty' ? (p - 0.25) / 0.12 : 0, 0.8); ELIZAL.position.set(1.0, 2.2, -2.2); ELIZAL.rotation.y = -0.25;
    CAL.visible = name === 'watched'; CAL.position.set(1.4, 3.0, -5.9); drawCal(MONTHS[Math.min(11, Math.floor(p * 13))]); }

  // ================= VOID =================
  if (sh.set === 'void') { scene.background = new THREE.Color(0x0c0828); amb.color.set(0xc8c0ff); amb.intensity = 0.9; keyFrom(2, 8, 6, 0, 1.5, 0); key.intensity = 1.4; rim.color.set(0xff5ad8); rim.intensity = 1.6; voidL.intensity = 4;
    VSTARS.forEach((m, i) => { m.position.set(Math.sin(i * 2.4) * (4 + rnd(i) * 6), ((t * (0.6 + rnd(i)) + rnd(i * 5) * 8) % 8) - 1, Math.cos(i * 2.4) * (4 + rnd(i) * 6)); m.lookAt(camera.position.x, m.position.y, camera.position.z); });
    const mk = name === 'secret' || name === 'curtain'; MASK.visible = mk; STICK.visible = MACH.visible = RULE.visible = name === 'curtain'; NOTH.visible = false;
    MASK.position.y = 2.55 + 0.05 * Math.sin(t * 2); MASK.rotation.z = 0.04 * Math.sin(t * 1.3); FACE.draw(name === 'curtain' && p > 0.55 ? 'blank' : 'happy', t);
    GEARS.forEach((g, i) => g.rotation.z = t * 2 * (i % 2 ? -1 : 1) / g.r * 0.2); MACH.crank.rotation.x = t * 6;
    RULE.position.set(0, 1.35, -1.43); if (name === 'curtain') { pop(NOTH, (p - 0.6) / 0.12, 0.85); NOTH.position.set(0.1, 2.75, -1.5); NOTH.rotation.y = Math.PI - 0.3; }
    [...TW_IN, ...TW_OUT].forEach(m => m.visible = false); SPOT.visible = CLAW.visible = false;
    if (name === 'keyword') { const X = [-0.78, -0.18, 0.62]; TW_IN.forEach((m, i) => { m.visible = true; m.scale.setScalar(0.85); m.position.set(X[i], 2.15 + 0.03 * Math.sin(t * 3 + i), 0.8); });
      SPOT.visible = p > 0.15; SPOT.position.set(0.62, 3.6, 0.8); const g = clamp((p - 0.35) / 0.25), up = clamp((p - 0.62) / 0.3);
      CLAW.visible = true; CLAW.position.set(0.62, lerp(4.4, 2.55, ease(g)) + up * 0.6, 0.8); TW_IN[2].position.y += up * 0.6; TW_IN[2].scale.setScalar(0.85 + 0.15 * up); }
    if (name === 'flip') { const rows = [[0, 1], [2, 3], [4, 5, 6]], Y = [3.35, 2.7, 2.05];
      rows.forEach((r, ri) => { const ws = r.map(i => TW_OUT[i].W * 0.82), tot = ws.reduce((a, b) => a + b, 0) + 0.08 * (r.length - 1); let x = -tot / 2;
        r.forEach((i, j) => { const m = TW_OUT[i]; const tx = x + ws[j] / 2; x += ws[j] + 0.08; const d = clamp((p - 0.05 - i * 0.07) / 0.22); const sx = i === 5 ? 0.62 : (rnd(i) - 0.5) * 6, sy = i === 5 ? 2.75 : 5.5 + rnd(i * 3) * 2;
          m.visible = d > 0 || i === 5; m.scale.setScalar(0.82); m.position.set(lerp(sx, tx, ease(d)), lerp(sy, Y[ri], ease(d)), 0.8); m.rotation.z = (1 - ease(d)) * (rnd(i) - 0.5) * 2; }); });
      CLAW.visible = p < 0.5; CLAW.position.set(0.62, 3.15 + p * 2, 0.8); }
  }

  // ================= CLINIC =================
  if (sh.set === 'clinic') { scene.background = new THREE.Color(0x1c3a44); amb.color.set(0xfff4e8); amb.intensity = 1.05; keyFrom(-3, 8, 7, 0, 1.5, -1); key.intensity = 1.8; rim.color.set(0x7ae8ff); rim.intensity = 1.0;
    JOURNAL.visible = false; CLKH[0].rotation.z = -t * (name === 'hundreds' ? 9 : 1.5); CLKH[1].rotation.z = -t * (name === 'hundreds' ? 0.75 : 0.12);
    const docOn = name !== 'normal'; DOCS.forEach((b, i) => { b.g.visible = docOn; if (!docOn) return; const xs = [-0.78, 0, 0.78];
      if (name === 'doctors') { at(b, xs[i], 0, i === 1 ? 0.3 : 0.05, (1 - i) * 0.25); pose(b, { t: t + i, expr: 'happy', talk: chat(t, i), nod: 0.08 * Math.sin(t * 5 + i), armR: i === 1 ? [-2.6 + 0.3 * Math.sin(t * 6), 0.3] : [-0.9, 0.2], armL: [-1.0, -0.2] }); }
      else { at(b, 2.1 + i * 0.55, 0, 1.0 - i * 0.3, -0.5, 0.95); pose(b, { t: t + i, expr: 'happy', nod: 0.06 * Math.sin(t * 4 + i), armL: [-1.0, -0.2], armR: [-0.3, 0.2] }); } });
    BOOTHS.forEach((g, i) => { g.rotation.y = Math.PI; g.children.forEach(c => { if (c.isGroup && c.children.length > 20) {} }); });
    QUEUE.forEach((b, i) => { b.g.visible = false; });
    if (name === 'hundreds' || name === 'doctors') QUEUE.forEach((b, i) => { if (i < 5) { at(b, -2.4 + i * 1.2, -0.25, -2.45, 0, 0.9); pose(b, { t: t + i, expr: 'happy', ...typing(t, i), nod: 0.12 }); return; }
      if (name === 'doctors') return; const s = ((t * 0.9 + (i - 5) * 0.75) % 6.75); at(b, 3.8 - s, 0, 0.6 + 0.15 * Math.sin(i), -Math.PI / 2 + 0.75, 0.9); pose(b, { t: t + i, walk: t * 9 + i, expr: 'calm' }); });
    if (name === 'normal') QUEUE.forEach((b, i) => { if (i >= 5) return; at(b, -2.4 + i * 1.2, 0.12, -2.45, 0, 0.95); pose(b, { t: t + i, expr: 'happy', ...typing(t, i), nod: 0.12, sway: 0.04 * Math.sin(t * 3 + i) }); });
    HEARTS.forEach((m, i) => { m.visible = name === 'normal' || (name === 'hundreds' && i % 2 === 0); const q = (t * 0.5 + rnd(i)) % 1; m.position.set(-2.4 + (i % 5) * 1.2 + 0.3 * Math.sin(t * 2 + i), 2.0 + q * 1.4, -2.2); m.scale.setScalar(0.7 + q * 0.6); m.material.opacity = 1 - q; m.material.transparent = true; });
  }

  // ================= STUDY =================
  if (sh.set === 'study') { scene.background = new THREE.Color(0x140c1c); amb.color.set(0xd0c0ff); amb.intensity = 0.75; keyFrom(3, 6, 6, 0, 1, -0.6); key.intensity = 1.2; key.color.set(0xffd8b0); rim.color.set(0xff4a6a); rim.intensity = 1.6; studyL.intensity = 7;
    SDESK.position.set(0, 0, -0.2); NORMALS.forEach(b => b.g.visible = false);
    at(SJW, 0, -0.12, -0.75, 0); const hr = name === 'horror';
    pose(SJW, hr ? { t, expr: 'shock', armL: [-1.9, -0.5], armR: [-1.9, 0.5], sweat: true, lean: -0.08, sway: 0.02 * Math.sin(t * 20) } : { t, expr: 'worry', armL: [-1.0, -0.15], armR: [-1.15 + 0.15 * Math.sin(t * 9), 0.1 + 0.05 * Math.sin(t * 5)], nod: 0.2 });
    BOOK.position.set(0.55, 0.95, -0.25); BOOK.rotation.set(-0.5, -0.3, 0); BOOK.visible = name === 'quote'; QUOTE.visible = name === 'quote'; }

  // ================= STAGE =================
  if (sh.set === 'stage') { scene.background = new THREE.Color(0x0e0812); amb.color.set(0xd0c0ff); amb.intensity = 0.7; keyFrom(2, 8, 6, 0.5, 1, 0); key.intensity = 1.0; rim.color.set(0xffc060); rim.intensity = 1.4; spotS.intensity = 60;
    const old = name === 'years' && p > 0.5; PJW.g.visible = !old; PJWO.g.visible = old; const B = old ? PJWO : PJW;
    at(B, 0.06, 0.4, -0.35, 0.05); pose(B, { t, expr: name === 'warn' ? 'worry' : 'focus', talk: chat(t, 3), armR: [-2.4 + 0.25 * Math.sin(t * 4), 0.35], armL: [-1.1, -0.2], turn: 0.25 * Math.sin(t * 1.2), nod: 0.04 * Math.sin(t * 4) });
    AUD.forEach((b, i) => { const r = Math.floor(i / 6), c = i % 6; at(b, -1.9 + c * 0.8 + r * 0.4, -0.55, 2.0 + r * 1.0, Math.PI, 0.9); const d = camera.position.distanceTo(b.g.position); b.g.visible = d > 2.4; pose(b, { t: t + i, expr: 'calm', nod: 0.05 * Math.sin(t * 2 + i) }); });
    WARN.visible = name === 'warn'; if (WARN.visible) { pop(WARN, (p - 0.15) / 0.12, 0.9); WARN.position.set(-0.32, 3.05, -1.6); }
    YEAR.visible = name === 'years'; const YRS = ['1976', '1988', '1996', '2008']; drawYear(YRS[Math.min(3, Math.floor(p * 4.2))]); YEAR.position.set(0.12, 3.15, -1.6); YEAR.scale.setScalar(0.8 + 0.03 * Math.sin(t * 20 * (p % 0.25 < 0.04 ? 1 : 0))); }

  // ================= TODAY =================
  if (sh.set === 'today') { scene.background = new THREE.Color(0x0c0e24); sky.visible = stars.visible = true; setSky(0x050820, 0x1a1450, 0x5a2a6a); amb.color.set(0xc8d0ff); amb.intensity = 0.95; keyFrom(3, 8, 7, 0, 1.5, -2); key.intensity = 1.4; rim.color.set(0x3de8ff); rim.intensity = 1.6;
    CROWD.forEach((b, i) => { const r = Math.floor(i / 4), c = i % 4; at(b, -1.65 + c * 1.1 + (r % 2) * 0.45, 0, -0.6 - r * 1.2, (c - 1.5) * -0.12, 0.92); b.g.visible = camera.position.distanceTo(b.g.position) > 2.3; pose(b, { t: t + i, expr: i % 3 ? 'happy' : 'calm', armR: [-1.3, 0.1], armL: [-0.3, -0.2], nod: 0.25, sway: 0.03 * Math.sin(t * 2 + i) }); b.ph.scr.material.color.setHSL(0.52, 1, 0.55 + 0.15 * Math.sin(t * 5 + i)); });
    CHATB.forEach((m, i) => { const r = Math.floor(i / 4), c = i % 4; const on = name === 'today' ? (p * 1.3 - i * 0.06) / 0.12 : 1; m.visible = on > 0 && (name === 'today' || r > 0); pop(m, on, 0.9); m.position.set(-1.65 + c * 1.1 + (r % 2) * 0.45, 2.35 + 0.05 * Math.sin(t * 3 + i), -0.6 - r * 1.2); if (name === 'billion' && r === 0) m.visible = false; });
    TBOARD.visible = name === 'billion'; if (name === 'billion') { const q = clamp(p / 0.7); const n = 900e6 * (1 - Math.pow(1 - q, 3)); drawCB('ONE AI CHATBOT', q < 1 ? fmt(n) : 'NEARLY 1 BILLION', 'PEOPLE\nEVERY WEEK', LIME); } }

  // ================= ARCHIVE =================
  if (sh.set === 'archive') { scene.background = new THREE.Color(0x141824); amb.color.set(0xe0e4ff); amb.intensity = 0.9; keyFrom(2, 7, 5, 0, 1, 0); key.intensity = 1.4; rim.color.set(0xffd080); rim.intensity = 1.2; archL.intensity = 5;
    const run = name === 'runs'; ABOX.visible = !run; LAPT.visible = run; LAPT.position.set(0, 0.76, 0.0);
    const lift = clamp((p - 0.08) / 0.3); LID.position.set(0, 0.36 + 0.25 * ease(lift), -0.22 - 0.1 * lift); LID.rotation.x = -1.2 * ease(lift);
    AHAND.forEach((h, i) => { const s = i ? 1 : -1; h.visible = !run && p < 0.5; h.position.set(s * 0.33, 1.25 + 0.25 * ease(lift), 0.0); h.rotation.set(0, 0, s * 0.5); });
    PRINT.visible = !run && p > 0.3; const pr = clamp((p - 0.35) / 0.4); PRINT.position.set(0, 0.25 + 0.55 * ease(pr), 0.05); PRINT.rotation.set(-0.15, 0.1 * Math.sin(t * 2), 0); GLOW.visible = !run && lift > 0.3; GLOW.material.opacity = 0.35 + 0.15 * Math.sin(t * 6);
    FOUND.visible = false; RAGAIN.visible = false;
    if (!run) { pop(FOUND, (p - 0.62) / 0.12, 0.85); FOUND.position.set(0, 2.15, -0.1); }
    else { drawTerm(clamp(p / 0.6)); pop(RAGAIN, (p - 0.6) / 0.12, 0.5); RAGAIN.position.set(0, 1.62, -0.3); } }

  // ================= ROOM =================
  if (sh.set === 'room') { scene.background = new THREE.Color(0x14123a); amb.color.set(0xd0c8ff); amb.intensity = 0.95; keyFrom(3, 7, 7, 0, 1.5, -1); key.intensity = 1.3; rim.color.set(0x3de8ff); rim.intensity = 1.4; roomWarm.intensity = 6; youL.position.set(0.2, 1.3, 0.6); youL.intensity = 1.1;
    FAIRY.forEach((m, i) => m.material.color.setHSL(0.1, 1, 0.55 + 0.25 * Math.sin(t * 4 + i * 1.3)));
    at(YOU, 0.2, 0.09, -0.12, 0); const q = p > 0.62; pose(YOU, { t, sit: true, expr: q ? 'worry' : 'calm', armR: [-1.35, -0.25], armL: [-1.1, 0.1], nod: 0.18, turn: q ? 0.25 * Math.sin(t * 2.6) : 0, sweat: q });
    YPH.scr.material.color.setHSL(0.52, 1, 0.6);
    pop(RBUB.ai, (p - 0.08) / 0.12, 0.9); RBUB.ai.position.set(0.2, 2.95, -0.2); RBUB.ai.visible = RBUB.ai.visible && !q;
    pop(RBUB.yes, (p - 0.66) / 0.1, 0.85); RBUB.yes.position.set(-0.3, 2.85, -0.1); RBUB.yes.rotation.z = 0.08; pop(RBUB.no, (p - 0.76) / 0.1, 0.85); RBUB.no.position.set(0.7, 2.85, -0.1); RBUB.no.rotation.z = -0.08; }

  const big = (['horror', 'hookDoor'].includes(name) && p > 0.1 && p < 0.7) ? 0.01 : 0.003;
  camera.position.x += Math.sin(t * 1.7) * 0.01 + Math.sin(t * 37) * big; camera.position.y += Math.sin(t * 2.3 + 1) * 0.01 + Math.cos(t * 41) * big;
  camera.lookAt(L[0] + Math.sin(t * 37) * big * 0.5, L[1], L[2]); camera.updateProjectionMatrix();
  SHOOT(t, S, L, { ...GRADE[sh.set], insert: ['typeIn', 'typeOut', 'whatWay', 'iamSad', 'howLong', 'fewLines', 'runs'].includes(name) });
}
window.FILM = { render };
window.FILM_READY = true;
