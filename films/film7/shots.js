// ---------- extra props created here ----------
const OBOX = makeBox(OFF); OBOX.g.position.set(0.15, 0.89, 0.15); OBOX.g.scale.setScalar(0.85);
const OSLICE = SLICE.clone(); OFF.add(OSLICE);
const VCOIN = coin(0.16, VAULT);

// ---------- shots ----------
const SX = 20, FX = 9, SC = 18, PH = 12;
const S = {
  hookBoxes:  { set: 'vault', c0: [0, 2.05, 3.5], c1: [0, 1.9, 2.75], l0: [0, 1.75, -1], l1: [0, 1.55, -1], fov: 50 },
  hookCoins:  { set: 'vault', c0: [1.8, 1.2, 1.4], c1: [0.9, 3.4, 0.6], l0: [0, 2.2, -5], l1: [0, 3.9, -5], fov: 52 },
  florida:    { set: 'street', c0: [4, 13, 19], c1: [1.8, 3.2, 11.5], l0: [0, 7, -2], l1: [0, 2.2, 0], fov: 50 },
  house:      { set: 'street', c0: [4.4, 1.9, 9.5], c1: [3.0, 1.75, 6.6], l0: [1.4, 1.7, 0], l1: [1.4, 1.65, 0], fov: 48 },
  office:     { set: 'office', c0: [1.0, 1.95, 4.4], c1: [0.4, 1.75, 3.3], l0: [0, 1.4, -0.6], l1: [0, 1.4, -0.6], fov: 50 },
  gpu:        { set: 'office', c0: [1.0, 0.85, 2.45], c1: [1.17, 0.66, 1.9], l0: [1.51, 0.6, 0.99], l1: [1.51, 0.58, 0.99], fov: 46 },
  coinTiny:   { set: 'forum', c0: [-FX + 0.6, 2.6, 6.3], c1: [-FX, 2.6, 5.4], l0: [-FX, 2.6, 0], l1: [-FX, 2.65, 0], fov: 54 },
  shopNo:     { set: 'office', c0: [SX + 1.1, 1.8, 3.6], c1: [SX + 0.5, 1.7, 2.95], l0: [SX + 0.2, 1.35, -0.3], l1: [SX + 0.2, 1.35, -0.3], fov: 52 },
  typing:     { set: 'office', c0: [0.5, 1.55, 2.2], c1: [0.35, 1.5, 1.85], l0: [0, 1.45, -0.9], l1: [0, 1.48, -0.9], fov: 56 },
  post:       { set: 'forum', c0: [0.5, 2.1, 6.4], c1: [0, 2.05, 5.5], l0: [0, 2.05, 0], l1: [0, 2.0, 0], fov: 54 },
  day1:       { set: 'office', c0: [1.2, 2.35, 0.6], c1: [0.6, 2.0, 3.4], l0: [1.4, 2.35, -3], l1: [-0.15, 1.45, -0.9], fov: 52 },
  day2:       { set: 'office', c0: [-1.3, 2.2, 0.4], c1: [-0.9, 1.8, 2.4], l0: [1.4, 2.35, -3], l1: [0, 1.3, -0.9], fov: 52 },
  day3:       { set: 'office', c0: [0.5, 1.7, 2.4], c1: [0.4, 1.85, 3.9], l0: [0.4, 1.7, -1.5], l1: [0.5, 1.8, -1.5], fov: 52 },
  tooLow:     { set: 'forum', c0: [FX - 0.5, 2.1, 6.4], c1: [FX, 2.05, 5.5], l0: [FX, 2.05, 0], l1: [FX, 2.0, 0], fov: 54 },
  sad:        { set: 'office', c0: [-0.55, 1.6, 1.85], c1: [-0.42, 1.52, 1.5], l0: [0, 1.4, -0.95], l1: [0, 1.38, -0.95], fov: 56 },
  teen:       { set: 'teen', c0: [1.5, 1.7, 2.8], c1: [0.9, 1.55, 2.1], l0: [-0.4, 1.25, -1.3], l1: [-0.4, 1.25, -1.3], fov: 52 },
  order:      { set: 'teen', c0: [PH + 0.35, 1.5, 3.0], c1: [PH + 0.05, 1.4, 2.45], l0: [PH, 1.3, 0], l1: [PH, 1.3, 0], fov: 52 },
  drive:      { set: 'street', c0: [5.5, 0.9, 10.2], c1: [3.5, 1.1, 9.6], l0: [-4, 0.9, 5.5], l1: [0, 1.0, 5.2], fov: 50 },
  door:       { set: 'street', c0: [5.6, 1.95, 1.3], c1: [4.7, 1.8, 0.9], l0: [0.1, 1.2, 0.75], l1: [0.1, 1.2, 0.65], fov: 54 },
  swap:       { set: 'forum', c0: [SC + 0.6, 2.6, 6.6], c1: [SC, 2.6, 5.7], l0: [SC, 2.55, 0], l1: [SC, 2.6, 0], fov: 54 },
  scaleTip:   { set: 'forum', c0: [SC + 0.6, 3.7, 3.8], c1: [SC + 0.2, 3.8, 3.2], l0: [SC, 3.7, 0], l1: [SC, 3.75, 0], fov: 52 },
  eat:        { set: 'office', c0: [1.0, 1.75, 2.7], c1: [0.55, 1.62, 2.15], l0: [0, 1.35, -0.5], l1: [0, 1.4, -0.6], fov: 54 },
  chartLow:   { set: 'chart', fov: 52 }, chart1: { set: 'chart', fov: 52 }, chart1000: { set: 'chart', fov: 52 }, chartRise: { set: 'chart', fov: 56 }, chartPeak: { set: 'chart', fov: 56 },
  vaultReveal:{ set: 'vault', c0: [0.5, 3.8, 3.0], c1: [0, 4.3, 1.9], l0: [0, 4.4, -2.6], l1: [0, 4.6, -2.6], fov: 52 },
  boxesClose: { set: 'vault', c0: [0.9, 2.3, 1.7], c1: [0.2, 2.05, 1.15], l0: [0, 1.15, 0], l1: [0, 1.15, 0], fov: 50 },
  road1:      { set: 'road', c0: [-2.2, 1.5, 7.2], c1: [1.6, 1.8, 6.6], l0: [-0.4, 1.0, 0], l1: [0.4, 1.1, 0], fov: 50 },
  road2:      { set: 'road', c0: [4.6, 1.8, 2.0], c1: [3.6, 1.7, 1.0], l0: [0, 1.15, 0], l1: [0, 1.2, 0], fov: 50 },
  laszloNow:  { set: 'vault', c0: [2.9, 1.9, 4.4], c1: [2.3, 1.75, 3.5], l0: [1.3, 1.45, 0.8], l1: [1.3, 1.45, 0.8], fov: 50 },
  shrug:      { set: 'vault', c0: [0.6, 1.6, 4.7], c1: [0.9, 1.6, 4.1], l0: [1.4, 1.45, 0.9], l1: [1.4, 1.45, 0.9], fov: 52 },
  question:   { set: 'vault', c0: [0, 2.0, 5.4], c1: [0, 1.95, 4.7], l0: [0, 1.6, 0], l1: [0, 1.6, 0], fov: 54 },
  endLoop:    { set: 'vault', c0: [0, 2.35, 4.6], c1: [0, 2.05, 3.5], l0: [0, 1.85, -1], l1: [0, 1.75, -1], fov: 50 },
};
function shotAt(t) {
  const sh = window.SHOTS; let cur = sh[sh.length - 1], idx = sh.length - 1;
  if (t < sh[0].start) return { name: sh[0].shot, p: 0, local: 0, s: sh[0], idx: 0 };
  for (let i = 0; i < sh.length; i++) { const s = sh[i]; if (t >= s.start && t < s.start + s.dur) { cur = s; idx = i; break; } }
  return { name: cur.shot, p: clamp((t - cur.start) / cur.dur), local: t - cur.start, s: cur, idx };
}
const tStart = n => { const s = window.SHOTS.find(x => x.shot === n); return s ? s.start : 0; };
const tDur = n => { const s = window.SHOTS.find(x => x.shot === n); return s ? s.dur : 1; };
const showOnly = (arr, keep) => arr.forEach(b => b.g.visible = keep.includes(b));

function render(t) {
  const { name, p, local } = shotAt(t);
  const sh = S[name] || S.hookBoxes;
  for (const k in SETS) SETS[k].visible = k === sh.set;
  const pulse = 0.5 + 0.5 * Math.sin(t * 9);
  sky.visible = stars.visible = false; scene.fog = null; scene.background = new THREE.Color(0x000000); redL.intensity = 0; warmL.intensity = 0;
  amb.color.set(0xffffff); amb.intensity = 0.85; key.color.set(0xffffff); key.intensity = 1.5; key.position.set(4, 10, 8);
  const k = ease(p);
  let cpos = lerp3(sh.c0 || [0, 0, 5], sh.c1 || [0, 0, 5], k), clook = lerp3(sh.l0 || [0, 0, 0], sh.l1 || [0, 0, 0], k);

  // ================= VAULT =================
  if (sh.set === 'vault') {
    scene.background = new THREE.Color(0x120e1e);
    amb.color.set(0xd8c8ff); amb.intensity = 0.7; key.color.set(0xfff0d8); key.intensity = 1.3; key.position.set(3, 9, 9);
    GOLDL.intensity = 2.6 + 0.6 * Math.sin(t * 3);
    const hook = ['hookBoxes', 'hookCoins', 'endLoop'].includes(name);
    // lids: open on the hook (cover frame shows open pizzas)
    const open = name === 'boxesClose' ? lerp(-0.6, -2.3, ease(p * 1.5)) : -2.35;
    VB1.hinge.rotation.x = open; VB2.hinge.rotation.x = open + 0.1;
    VB1.pz.rotation.y = t * 0.05; steamAnim(VSTEAM, t);
    // coin rain
    RAIN.forEach((r, i) => { const on = ['hookBoxes', 'hookCoins', 'endLoop'].includes(name) && !(name === 'hookBoxes' && t < 0.05); r.c.visible = on; if (!on) return;
      const u = (t * r.s * 0.45 + r.ph) % 1; r.c.position.set(r.x, 7.5 - u * 7.5, r.z); r.c.rotation.set(t * 3 * r.s + i, t * 2 + i, 0); });
    // price board
    if (name === 'vaultReveal') drawPrice(1262100000 * Math.pow(ease(p / 0.75), 2.2)); else drawPrice(1262100000);
    PRICEB.visible = !['question', 'hookBoxes', 'endLoop'].includes(name);
    // Laszlo
    const las = ['laszloNow', 'shrug', 'question'].includes(name); VLAS.g.visible = las; SLICE.visible = las; VCOIN.visible = name === 'question';
    KEEPB.visible = EATB.visible = name === 'question';
    if (name === 'laszloNow') { VLAS.g.position.set(1.4, 0, 0.9); VLAS.g.rotation.y = -0.35;
      const bite = Math.max(0, Math.sin(t * 3.2)); pose(VLAS, { t, expr: 'happy', armR: [-1.7 - bite * 0.5, 0.25], armL: [-0.2, -0.3], talk: 0.5 + 0.5 * Math.sin(t * 10), nod: 0.05 * Math.sin(t * 3) });
      SLICE.position.copy(VLAS.g.position).add(V3(0.38, 1.55 + bite * 0.12, 0.45)); SLICE.rotation.set(-0.3, -0.35, 2.7); }
    if (name === 'shrug') { VLAS.g.position.set(1.4, 0, 0.9); VLAS.g.rotation.y = -0.15; const s = ease(p * 3) * (p < 0.8 ? 1 : 1 - ease((p - 0.8) * 5));
      pose(VLAS, { t, expr: 'happy', armL: [-0.2 - s * 0.9, -0.2 - s * 1.2], armR: [-0.2 - s * 0.9, 0.2 + s * 1.2], bob: s * 0.06, turn: -0.1 + 0.1 * Math.sin(t * 2), talk: 0.4 });
      SLICE.position.copy(VLAS.g.position).add(V3(0.65 + s * 0.45, 1.0 + s * 0.6, 0.25)); SLICE.rotation.set(-0.2, 0, 2.9 - s * 0.6); }
    if (name === 'question') { VLAS.g.position.set(0, 0, 1.5); VLAS.g.rotation.y = 0; const sw = Math.sin(t * 2.4);
      pose(VLAS, { t, expr: sw > 0 ? 'happy' : 'focus', armL: [-1.3 - Math.max(0, -sw) * 0.5, -0.45], armR: [-1.3 - Math.max(0, sw) * 0.5, 0.45], turn: sw * 0.35, talk: 0.3 });
      VCOIN.position.set(-0.72, 1.55 + Math.max(0, -sw) * 0.35, 1.85); VCOIN.rotation.set(Math.PI / 2, 0, t * 2);
      SLICE.position.set(0.72, 1.35 + Math.max(0, sw) * 0.35, 1.85); SLICE.rotation.set(0, 0, 0.0);
      const a = Math.floor(t * 2.5) % 2; KEEPB.position.set(-0.62, 2.85, 0.4); EATB.position.set(0.62, 2.85, 0.4);
      KEEPB.scale.setScalar(0.58 * (a ? 1.08 : 0.95) * Math.max(0.01, ease(p / 0.12))); EATB.scale.setScalar(0.58 * (a ? 0.95 : 1.08) * Math.max(0.01, ease((p - 0.05) / 0.12))); }
  }

  // ================= STREET =================
  if (sh.set === 'street') {
    sky.visible = true; setSky(0x2a2a6a, 0xe0706a, 0xffc070); stars.visible = true; stars.material.opacity = 0.4;
    amb.color.set(0xffd8c0); amb.intensity = 0.75; key.color.set(0xffb888); key.intensity = 1.5; key.position.set(-8, 6, 8);
    scene.fog = new THREE.Fog(0xe08a70, 30, 120);
    PALMS.forEach((pt, i) => pt.rotation.z = Math.sin(t * 1.3 + i) * 0.05);
    HOME.wins.forEach(w => w.material.color.set(0xffd27a));
    // background traffic + pedestrians (kept > 2 m from the lens)
    CARS2.forEach((c, i) => { const on = ['florida', 'house'].includes(name); c.g.visible = on; const x = ((t * 6 + i * 25) % 60) - 30; c.g.position.set(i ? -x : x, 0, i ? 7.2 : 4.9); c.g.rotation.y = i ? Math.PI : 0; c.wheels.forEach(w => w.rotation.y = t * 10); });
    PEDS.forEach((b, i) => { const on = ['florida', 'house'].includes(name); b.g.visible = on; const x = -10 + ((t * 1.1 + i * 7) % 20); b.g.position.set(i === 1 ? -x + 4 : x - 3, 0, 2.7 + (i - 1) * 0.35); b.g.rotation.y = i === 1 ? -Math.PI / 2 : Math.PI / 2;
      pose(b, { t, walk: t * 7 + i, expr: 'happy', blinkOff: i }); });
    // delivery
    const drv = name === 'drive', dr = name === 'door';
    CAR.g.visible = drv || dr; DRIVER.g.visible = dr; DBOX1.g.visible = DBOX2.g.visible = dr; SLAS.g.visible = dr;
    if (drv) { const x = lerp(-16, -1.2, ease(Math.min(1, p * 1.15))); CAR.g.position.set(x, 0, 5.2); CAR.g.rotation.y = 0; CAR.wheels.forEach(w => w.rotation.y = x * 3); }
    if (dr) { CAR.g.position.set(-1.2, 0, 5.2); const wp = ease(p / 0.45); DRIVER.g.position.set(lerp(0.35, 0.3, wp), 0, lerp(4.0, 1.6, wp)); DRIVER.g.rotation.y = Math.PI;
      pose(DRIVER, { t, walk: wp < 1 ? t * 9 : null, expr: 'happy', armL: [-1.35, -0.15], armR: [-1.35, 0.15], talk: p > 0.55 ? 0.5 + 0.5 * Math.sin(t * 11) : 0 });
      [DBOX1, DBOX2].forEach((b, i) => { b.g.position.copy(DRIVER.g.position).add(V3(0, 1.0 + i * 0.12 + DRIVER.torso.position.y, -0.62)); b.g.rotation.y = 0.05 * i; b.hinge.rotation.x = 0; b.g.scale.setScalar(0.8); });
      const op = ease((p - 0.25) / 0.25); DOORH.rotation.y = -op * 1.7; DOORLIGHT.intensity = op * 2.5;
      SLAS.g.position.set(0, 0, lerp(-0.8, 0.05, ease((p - 0.4) / 0.25))); SLAS.g.rotation.y = 0.15; SLAS.g.visible = p > 0.3;
      pose(SLAS, { t, expr: p > 0.55 ? 'happy' : 'shock', armL: p > 0.6 ? [-2.6, -0.5] : [-0.3, -0.2], armR: p > 0.6 ? [-2.6, 0.5] : [-0.3, 0.2], bob: p > 0.6 ? Math.abs(Math.sin(t * 8)) * 0.08 : 0, talk: p > 0.6 ? 0.8 : 0 }); }
    else DOORH.rotation.y = 0, DOORLIGHT.intensity = name === 'house' ? 1.2 : 0.6;
  }

  // ================= OFFICE + SHOP =================
  if (sh.set === 'office') {
    scene.background = new THREE.Color(0x0a0a14);
    amb.color.set(0xb8c0ff); amb.intensity = 0.6; key.color.set(0xffe8d0); key.intensity = 1.1; key.position.set(3, 8, 9);
    // monitor content
    { const c = MSCR.x; c.fillStyle = '#10141f'; c.fillRect(0, 0, 512, 352); c.fillStyle = '#1e2a44'; c.fillRect(0, 0, 512, 50); c.fillStyle = '#9ab8ff'; c.font = '700 26px Space Grotesk, sans-serif'; c.fillText('BITCOIN FORUM', 20, 34);
      c.fillStyle = '#c8d0e0'; for (let i = 0; i < 6; i++) c.fillRect(20, 80 + i * 42, 140 + rnd(i + Math.floor(t * 2)) * 300, 14); MSCR.t.needsUpdate = true; }
    OBOX.g.visible = OSLICE.visible = name === 'eat';
    // Laszlo at the desk (faces the camera)
    OLAS.g.position.set(0, 0.12, -0.95); OLAS.g.rotation.y = 0; OLAS.g.visible = true;
    const typingArms = [-1.15 + 0.12 * Math.sin(t * 24), -0.25], typingArmsR = [-1.15 + 0.12 * Math.sin(t * 24 + 2), 0.25];
    if (['office', 'typing'].includes(name)) pose(OLAS, { t, expr: 'focus', armL: typingArms, armR: typingArmsR, turn: -0.35 + 0.05 * Math.sin(t * 3), nod: 0.05 });
    if (name === 'gpu') pose(OLAS, { t, expr: 'happy', turn: 0.4 });
    if (name === 'day1') pose(OLAS, { t, expr: 'calm', turn: -0.15, armL: [-1.0, -0.2], armR: [-1.0 + 0.15 * Math.abs(Math.sin(t * 10)), 0.2], nod: 0.05 });
    if (name === 'day2') { pose(OLAS, { t, expr: 'sad', lean: 0.45, nod: 0.4, armL: [-1.3, -0.6], armR: [-1.3, 0.6] }); }
    if (name === 'day3') pose(OLAS, { t, expr: 'worry', turn: Math.sin(t * 1.5) * 0.4, armL: [-1.25, 0.6], armR: [-1.25, -0.6], sweat: true });
    if (name === 'sad') pose(OLAS, { t, expr: 'sad', turn: -0.3, nod: 0.15 + 0.05 * Math.sin(t * 2), armL: [-1.1, -0.2], armR: [-1.1 + 0.1 * Math.sin(t * 20), 0.2], talk: 0.3 + 0.3 * Math.sin(t * 9) });
    if (name === 'eat') { const bite = Math.max(0, Math.sin(t * 3.4));
      pose(OLAS, { t, expr: 'happy', armR: [-1.75 - bite * 0.45, 0.3], armL: [-2.5, -0.6], bob: Math.abs(Math.sin(t * 5)) * 0.04, talk: bite });
      OSLICE.position.set(0.42, 1.68 + bite * 0.1, -0.5); OSLICE.rotation.set(-0.5, 0, 2.75); OBOX.hinge.rotation.x = -1.85; }
    // calendar
    const day = { day1: 19, day2: 20, day3: 21 }[name];
    if (day) { drawCal(day); const fl = ease(local / 0.45); CALP.visible = fl < 1; CALP.rotation.x = -fl * 2.6; } else { CALP.visible = false; drawCal(['sad', 'eat'].includes(name) ? (name === 'eat' ? 22 : 21) : 18); }
    // GPU: fans, glow, mined coins pop out
    GPUFANS.forEach((f, i) => f.rotation.z = t * (name === 'gpu' ? 30 : 12) * (i ? 1 : -1));
    GPUGLOW.intensity = name === 'gpu' ? 1.8 + 0.6 * pulse : 0.5; GPULED.material.color.setHSL((t * 0.3) % 1, 0.9, 0.6);
    MINED.forEach((c, i) => { const on = name === 'gpu'; c.visible = on; if (!on) return; const u = (local * 0.7 + i / MINED.length) % 1;
      c.position.set(-0.05 + Math.sin(i * 2.1) * 0.15 * u, 0.55 + u * 0.75, 0.55 + u * 0.35); c.rotation.set(Math.PI / 2, t * 4 + i, 0); c.scale.setScalar(Math.min(1, u * 4)); });
    SCRGLOW.intensity = ['typing', 'sad'].includes(name) ? 1.8 : 1.1; SCRGLOW.color.set(name === 'sad' ? 0x6a8aff : 0x7ab8ff);
    // shop
    if (name === 'shopNo') { CASHIER.g.position.set(-0.1, 0.05, -0.85); CASHIER.g.rotation.y = 0;
      const sh2 = p > 0.35; pose(CASHIER, { t, expr: sh2 ? 'angry' : 'calm', turn: sh2 ? Math.sin(t * 12) * 0.45 : 0, armL: sh2 ? [-1.5, 0.9] : [-0.2, -0.2], armR: sh2 ? [-1.5, -0.9] : [-0.2, 0.2], talk: sh2 ? 0.6 : 0 });
      const push = ease(p / 0.35), back = ease((p - 0.55) / 0.3);
      SHOPCOIN.position.set(0.6 - push * 0.4 + back * 0.4, 1.09, 0.55 - push * 0.2 + back * 0.2); SHOPCOIN.rotation.set(0, t, 0);
      SHOPHAND.position.set(0.85 - push * 0.4 + back * 0.4, 1.12, 0.65 - push * 0.2 + back * 0.2);
      SIGN.scale.setScalar(Math.max(0.01, ease((p - 0.35) / 0.12)) * (1 + 0.04 * Math.sin(t * 10))); }
  }

  // ================= FORUM =================
  if (sh.set === 'forum') {
    scene.background = new THREE.Color(0x070b18); scene.fog = new THREE.Fog(0x070b18, 8, 30);
    amb.color.set(0xd0d8ff); amb.intensity = 0.8; key.intensity = 1.5; key.position.set(2, 8, 9);
    FPART.forEach((f, i) => { f.c.position.set(f.x + (name === 'post' || name === 'tooLow' ? (name === 'post' ? 0 : FX) : name === 'coinTiny' ? -FX : SC), f.y + Math.sin(t + i) * 0.3, f.z); f.c.rotation.set(t + i, t * 0.7 + i, 0); });
    if (name === 'post') drawPost(POSTT, Math.min(1, p * 1.25 + 0.05), t);
    if (name === 'tooLow') drawPost(REPT, Math.min(1, p * 1.35 + 0.05), t);
    POSTB.rotation.y = name === 'post' ? Math.sin(t * 0.8) * 0.05 : 0; REPB.rotation.y = name === 'tooLow' ? Math.sin(t * 0.8) * 0.05 : 0;
    if (name === 'coinTiny') { BIGC.rotation.set(Math.PI / 2, 0, 0); BIGC.rotation.y = 0; BIGC.rotateOnWorldAxis(V3(0, 1, 0), Math.sin(t * 1.5) * 0.5); BIGC.position.y = 3.2 + Math.sin(t * 2) * 0.08;
      TAG.rotation.z = Math.sin(t * 3) * 0.08; LESS1.scale.setScalar(Math.max(0.01, ease((p - 0.45) / 0.12))); }
    if (['swap', 'scaleTip'].includes(name)) { const s = name === 'swap' ? p : 1;
      const tilt = name === 'swap' ? 0.35 * Math.exp(-s * 4) * Math.cos(s * 16) + (s < 0.12 ? -0.3 : 0) : 0.01 * Math.sin(t * 2);
      BEAM.rotation.z = tilt; PANS.forEach(({ h }) => h.rotation.z = -tilt);
      PANCOINS.visible = name === 'scaleTip' || p > 0.08; L41.scale.setScalar(Math.max(0.01, ease(((name === 'swap' ? p : 1) - 0.45) / 0.12)));
      PB1.hinge.rotation.x = PB2.hinge.rotation.x = 0; }
  }

  // ================= TEEN ROOM =================
  if (sh.set === 'teen') {
    scene.background = new THREE.Color(0xe8a070);
    amb.color.set(0xfff0e0); amb.intensity = 0.95; key.color.set(0xfff0d0); key.intensity = 1.4; key.position.set(4, 9, 8);
    TBOY.g.position.set(-0.4, 0.27, -1.3); TBOY.g.rotation.y = 0.25;
    const look = p > 0.35;
    pose(TBOY, { t, expr: look ? 'happy' : 'focus', armR: [-1.4, 0.35], armL: look ? [-2.4, -0.5] : [-0.3, -0.2], nod: 0.2, talk: look ? 0.5 + 0.5 * Math.sin(t * 9) : 0, bob: look ? Math.abs(Math.sin(t * 6)) * 0.04 : 0 });
    PHONE.position.set(-0.4 + 0.42, 0.27 + 1.12, -1.3 + 0.5); PHONE.rotation.set(-0.5, 0.25, 0);
    PHS.material.color.set(Math.floor(t * 4) % 2 ? 0x7ab8ff : 0x9ad0ff);
    if (name === 'order') { drawOrder(p); BIGPH.rotation.set(-0.05, Math.sin(t) * 0.06, 0.03);
      const tap = p > 0.5 && p < 0.62; THUMB.position.set(lerp(0.6, 0.02, ease(p / 0.45)), lerp(-1.1, -0.76, ease(p / 0.45)), tap ? 0.1 : 0.22); }
  }

  // ================= CHART =================
  if (sh.set === 'chart') {
    sky.visible = true; setSky(0x050512, 0x14143a, 0x3a1a5a); stars.visible = true; stars.material.opacity = 1;
    amb.color.set(0xc8c8ff); amb.intensity = 0.8; key.intensity = 1.4; key.position.set(4, 40, 10);
    const Y = { chartLow: [0.4, 2.6], chart1: [2.6, 7.4], chart1000: [7.4, 15.4], chartRise: [15.4, 25.8], chartPeak: [25.8, 27.6] }[name];
    const ry = lerp(Y[0], Y[1], name === 'chartPeak' ? ease(p * 2) : name === 'chartRise' ? Math.pow(p, 1.4) : ease(p));
    ROCKET.position.set(0, ry, 0.3); ROCKET.rotation.y = t * 1.2; RC.rotation.set(Math.PI / 2, 0, Math.sin(t * 2) * 0.2);
    FLAME.forEach((f, i) => { f.scale.set(1, 0.8 + 0.4 * Math.abs(Math.sin(t * 30 + i)), 1); });
    TRAIL.forEach((c, i) => { const u = ((t * 1.5 + i / TRAIL.length) % 1); c.position.set(Math.sin(i * 2.3) * u * 1.2, ry - 1.4 - u * 4, 0.3 + Math.cos(i * 1.7) * u * 1.2); c.rotation.set(t * 3 + i, i, 0); c.scale.setScalar(1 - u); });
    LVL.forEach((L, i) => { const hit = ry >= L.y - 0.2; L.ring.material.color.set(hit ? 0xC6FF3D : 0x3a3a5a); L.lb.scale.setScalar(hit ? 1 + 0.06 * Math.max(0, 1 - (ry - L.y) * 0.5) : 0.85); });
    // camera follows the coin; boards alternate sides, so look toward the active board
    const side = { chartLow: 1, chart1: -1, chart1000: 1, chartRise: 0, chartPeak: -1 }[name];
    if (name === 'chartLow') { cpos = [lerp(3.2, 2.2, k), lerp(0.5, 1.6, k), lerp(7.6, 6.8, k)]; clook = [0.7, ry + 0.4, 0]; }
    if (name === 'chart1') { cpos = [lerp(-3.4, -2.2, k), ry + 0.2, lerp(7.2, 7.6, k)]; clook = [-0.7, ry + 0.1, 0]; }
    if (name === 'chart1000') { cpos = [lerp(2.0, 3.4, k), ry - 1.2, 7.6]; clook = [0.7, ry + 0.3, 0]; }
    if (name === 'chartRise') { cpos = [lerp(2.5, 1.0, k), ry - 4.5 + k * 2.5, lerp(5.5, 7.0, k)]; clook = [0, ry + 0.5, 0]; }
    if (name === 'chartPeak') { const a = lerp(0.5, -0.6, k); cpos = [Math.sin(a) * 8.2, 28.2, Math.cos(a) * 8.2]; clook = [-0.55, 27.6, 0]; }
    FIRE.forEach((F, i) => { const t0 = tStart('chartPeak') + 0.25 + i * 0.55; const u = (t - t0) / 1.3; F.g.visible = name === 'chartPeak' && u > 0 && u < 1;
      F.g.position.set([-2.5, 2.4, -1.2, 1.6][i], 30.5 + [0, 1.2, 2.4, -0.2][i], -3 - i); F.parts.forEach((s, j) => { const a = j / F.parts.length * Math.PI * 2, b = (j % 3) * 0.6 - 0.6; s.position.set(Math.cos(a) * u * 2.2, Math.sin(a) * u * 2.2 + b * u - u * u * 0.8, b * u); s.scale.setScalar(Math.max(0.01, 1 - u)); }); });
  }

  // ================= ROAD =================
  if (sh.set === 'road') {
    sky.visible = true; setSky(0x3a7ad0, 0x8ac8f0, 0xffd8a0); scene.fog = new THREE.Fog(0xf0d0a0, 60, 260);
    amb.color.set(0xfff0e0); amb.intensity = 0.95; key.color.set(0xfff0d0); key.intensity = 1.5; key.position.set(10, 12, 8);
    const sp = 14; ROADT.t.offset.y = (t * sp / 400 * 30) % 1;
    MESAS.forEach((M, i) => { let x = ((M.x - t * sp * 0.25) % 320 + 320) % 320 - 160; M.m.position.set(x, M.h / 2, M.z); });
    CACTI.forEach((C, i) => { let x = ((C.x - t * sp) % 240 + 240) % 240 - 120; C.g.position.set(x, 0, C.z); });
    RCAR.position.y = Math.abs(Math.sin(t * 7)) * 0.03; RWHEELS.forEach(w => w.rotation.y = -t * 25);
    RBOY.g.position.set(0.0, 0.35, 0.4); RBOY.g.rotation.y = Math.PI / 2 - 0.3 * (name === 'road2' ? 1 : 0); RBOY.g.scale.setScalar(0.75);
    RGF.g.position.set(-0.05, 0.35, -0.42); RGF.g.rotation.y = Math.PI / 2 + 0.2 * (name === 'road2' ? 1 : 0); RGF.g.scale.setScalar(0.75);
    const cheer = name === 'road2' || p > 0.5;
    pose(RBOY, { t, expr: 'happy', armL: [-1.2, -0.1], armR: cheer ? [-2.8, 0.5 + 0.2 * Math.sin(t * 8)] : [-1.2, 0.1], talk: 0.5 + 0.5 * Math.sin(t * 8) });
    pose(RGF, { t, expr: 'happy', armL: cheer ? [-2.9, -0.5 - 0.2 * Math.sin(t * 7)] : [-0.3, -0.2], armR: cheer ? [-2.9, 0.5] : [-0.3, 0.2], turn: Math.sin(t * 2) * 0.3, blinkOff: 1.3 });
    GFHAIR.rotation.x = -0.35 + Math.sin(t * 9) * 0.08;
    DUST.forEach((d, i) => { const u = (t * 1.2 + i / DUST.length) % 1; d.position.set(-1.8 - u * 6, 0.3 + u * 0.6, (rnd(i) - 0.5) * 1.6); d.scale.setScalar(0.5 + u * 2); d.material.opacity = 0.35 * (1 - u); });
  }

  // ----- camera -----
  camera.position.set(...cpos); camera.lookAt(...clook);
  const shakeAmt = ['hookBoxes', 'chartRise', 'vaultReveal'].includes(name) && p > 0.2 && p < 0.5 ? 0.02 : (['chartPeak', 'shopNo', 'road1', 'road2'].includes(name) ? 0.008 : 0.003);
  camera.position.x += Math.sin(t * 1.7) * 0.01 + Math.sin(t * 37) * shakeAmt; camera.position.y += Math.sin(t * 2.3 + 1) * 0.01 + Math.cos(t * 41) * shakeAmt;
  camera.fov = sh.fov ?? 46; camera.updateProjectionMatrix();
  renderer.render(scene, camera);
}
window.FILM = { render };
Promise.all([document.fonts.load('700 40px "Space Grotesk"'), document.fonts.load('600 30px Inter'), document.fonts.load('500 20px "JetBrains Mono"')]).then(() => {
  priceKey = ''; calKey = -1; ordKey = ''; POSTT.key = ''; REPT.key = '';
  drawPrice(1262100000); drawCal(18); drawOrder(0); drawPost(POSTT, 1, 0); drawPost(REPT, 1, 0);
  // labels/coins were drawn before the fonts loaded: redraw coin face
  { const c = COINF.x; c.fillStyle = '#f5b316'; c.beginPath(); c.arc(128, 128, 128, 0, 7); c.fill(); c.fillStyle = '#ffd25a'; c.beginPath(); c.arc(128, 128, 104, 0, 7); c.fill();
    c.lineWidth = 8; c.strokeStyle = '#b97c08'; c.beginPath(); c.arc(128, 128, 104, 0, 7); c.stroke(); c.fillStyle = '#b97c08'; c.fillRect(104, 40, 12, 176); c.fillRect(140, 40, 12, 176);
    c.font = '700 170px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff3c4'; c.lineWidth = 10; c.strokeStyle = '#b97c08'; c.strokeText('B', 134, 136); c.fillText('B', 134, 136); COINF.t.needsUpdate = true; }
  window.FILM_READY = true; });
