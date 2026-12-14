// ---------- shots ----------
const HX = 12;
const S = {
  hookMap:    { set: 'net', c0: [0.3, 5.6, 12.6], c1: [0, 5.8, 10.6], l0: [0.1, 5.8, 0], l1: [0.1, 5.8, 0], fov: 50 },
  hookFreeze: { set: 'net', c0: [1.2, 4.6, 3.0], c1: [0.5, 4.3, 2.2], l0: [0.1, 4.4, -0.4], l1: [0.1, 4.3, -0.4], fov: 46 },
  campus:     { set: 'campus', c0: [2.6, 1.5, 9.0], c1: [1.0, 3.6, 6.4], l0: [0, 3.0, -14], l1: [0, 5.2, -14], fov: 50 },
  dorm:       { set: 'dorm', c0: [-0.1, 2.0, 4.0], c1: [-0.4, 1.85, 3.3], l0: [-1.5, 1.15, 0], l1: [-1.55, 1.15, 0], fov: 50 },
  typing:     { set: 'dorm', c0: [-1.15, 1.3, 0.75], c1: [-1.25, 1.27, 0.58], l0: [-1.92, 1.2, 0], l1: [-1.92, 1.2, 0], fov: 44 },
  wormBorn:   { set: 'net', c0: [HX + 0.9, 1.3, 4.4], c1: [HX + 0.7, 1.15, 3.4], l0: [HX + 0.6, 0.8, 1.0], l1: [HX + 0.6, 0.85, 1.0], fov: 46 },
  mitRoom:    { set: 'machine', c0: [0.2, 1.8, 1.0], c1: [0, 1.5, -7.6], l0: [0, 1.2, -11.5], l1: [0, 1.2, -11.5], fov: 50 },
  launch:     { set: 'machine', c0: [0.7, 1.4, -9.4], c1: [0.3, 1.3, -9.8], l0: [0, 1.15, -11.3], l1: [0, 1.15, -11.3], fov: 46 },
  knock:      { set: 'net', c0: [HX + 1.1, 1.35, 5.6], c1: [HX + 0.9, 1.3, 4.9], l0: [HX + 0.8, 1.05, 0], l1: [HX + 0.8, 1.05, 0], fov: 50 },
  rule:       { set: 'net', c0: [HX, 1.6, 5.0], c1: [HX, 1.55, 4.4], l0: [HX, 1.45, 0.9], l1: [HX, 1.45, 0.9], fov: 48 },
  coin:       { set: 'net', c0: [HX - 0.4, 1.5, 4.6], c1: [HX, 1.5, 4.1], l0: [HX, 1.45, 0.9], l1: [HX, 1.45, 0.9], fov: 48 },
  copies:     { set: 'net', c0: [HX + 0.4, 1.9, 5.2], c1: [HX - 0.2, 2.4, 4.2], l0: [HX, 1.7, -0.4], l1: [HX, 1.9, -0.4], fov: 50 },
  mapSpread:  { set: 'net', c0: [-0.6, 3.2, 8.0], c1: [0.4, 7.2, 9.6], l0: [0.1, 4.6, 0], l1: [0.1, 6.4, 0], fov: 50 },
  labSlow:    { set: 'machine', c0: [1.0, 1.7, -8.4], c1: [0.8, 1.6, -9.0], l0: [0.4, 1.3, -11.4], l1: [0.4, 1.3, -11.4], fov: 46 },
  frozen:     { set: 'machine', c0: [-1.0, 1.5, -9.0], c1: [-0.6, 1.45, -9.6], l0: [0.3, 1.3, -11.4], l1: [0.3, 1.3, -11.4], fov: 46 },
  labPanic:   { set: 'machine', c0: [0.4, 1.9, 1.0], c1: [-0.2, 1.7, 0.2], l0: [0, 1.3, -8], l1: [0, 1.3, -8], fov: 52 },
  cable:      { set: 'machine', c0: [2.25, 1.75, -13.3], c1: [2.5, 1.6, -13.55], l0: [3.85, 1.3, -14.4], l1: [3.85, 1.3, -14.4], fov: 46 },
  unplug:     { set: 'machine', c0: [0.6, 1.8, -12.9], c1: [1.0, 1.7, -13.2], l0: [3.9, 1.55, -14.5], l1: [3.9, 1.55, -14.5], fov: 48 },
  morrisPanic:{ set: 'dorm', c0: [0.9, 1.85, 3.7], c1: [0.6, 1.75, 3.1], l0: [-0.7, 1.3, 0.2], l1: [-0.7, 1.35, 0.2], fov: 48 },
  sendFix:    { set: 'dorm', c0: [-0.7, 1.5, 1.25], c1: [-0.85, 1.45, 1.0], l0: [-1.92, 1.2, 0], l1: [-1.92, 1.2, 0], fov: 44 },
  jam:        { set: 'net', c0: [0.4, 3.6, 7.0], c1: [0, 4.4, 5.8], l0: [0, 4.2, 0], l1: [0, 4.8, 0], fov: 50 },
  stuck:      { set: 'net', c0: [0.9, 5.3, 3.4], c1: [0.4, 5.15, 2.7], l0: [0, 5.0, 0.8], l1: [0, 5.0, 0.8], fov: 46 },
  counter:    { set: 'net', c0: [0.2, 6.0, 7.6], c1: [0, 6.0, 6.6], l0: [0, 6.0, 1.6], l1: [0, 6.0, 1.6], fov: 46 },
  mapFull:    { set: 'net', c0: [0.6, 1.0, 5.0], c1: [0, 6.2, 13.0], l0: [0.1, 4.0, 0], l1: [0.1, 5.8, 0], fov: 50 },
  court:      { set: 'court', c0: [2.6, 2.4, 1.9], c1: [2.0, 2.3, 1.1], l0: [-0.1, 1.9, -3.5], l1: [-0.1, 1.9, -3.5], fov: 50 },
  gavel:      { set: 'court', c0: [2.5, 2.4, -0.9], c1: [2.2, 2.3, -1.3], l0: [0.4, 2.0, -3.6], l1: [0.4, 2.0, -3.6], fov: 48 },
  sentence:   { set: 'court', c0: [0.2, 2.3, -2.2], c1: [0.0, 2.15, -1.8], l0: [-0.5, 2.0, 1.3], l1: [-0.5, 2.05, 1.3], fov: 52 },
  probation:  { set: 'court', c0: [-1.8, 0.9, -1.2], c1: [-1.2, 1.0, -1.6], l0: [-0.5, 1.9, 1.3], l1: [-0.5, 2.0, 1.3], fov: 52 },
  service:    { set: 'campus', c0: [42.4, 1.8, 6.2], c1: [41.4, 1.6, 5.0], l0: [40, 1.0, 1.5], l1: [40, 1.0, 1.5], fov: 48 },
  mitToday:   { set: 'campus', c0: [83, 1.4, 12], c1: [80.6, 3.0, 8.5], l0: [80, 6.5, -14], l1: [80, 8.0, -14], fov: 50 },
  professor:  { set: 'lecture', c0: [2.6, 2.0, 2.6], c1: [2.0, 1.9, 1.8], l0: [-0.6, 1.5, -1.8], l1: [-0.6, 1.5, -1.8], fov: 50 },
  question:   { set: 'lecture', c0: [0, 2.05, 4.8], c1: [0, 2.0, 4.1], l0: [0, 2.0, -1.8], l1: [0, 2.0, -1.8], fov: 54 },
  endLoop:    { set: 'net', c0: [0.4, 5.5, 13.4], c1: [0.3, 5.6, 12.6], l0: [0.1, 5.8, 0], l1: [0.1, 5.8, 0], fov: 50 },
};
function shotAt(t) {
  const sh = window.SHOTS; let cur = sh[sh.length - 1], idx = sh.length - 1;
  if (t < sh[0].start) return { name: sh[0].shot, p: 0, local: 0, s: sh[0], idx: 0 };
  for (let i = 0; i < sh.length; i++) { const s = sh[i]; if (t >= s.start && t < s.start + s.dur) { cur = s; idx = i; break; } }
  return { name: cur.shot, p: clamp((t - cur.start) / cur.dur), local: t - cur.start, s: cur, idx };
}
const tStart = n => { const s = window.SHOTS.find(x => x.shot === n); return s ? s.start : 0; };
const tDur = n => { const s = window.SHOTS.find(x => x.shot === n); return s ? s.dur : 1; };
const hideAll = arr => arr.forEach(b => b.g.visible = false);

function render(t) {
  const { name, p, local } = shotAt(t);
  const sh = S[name] || S.hookMap;
  for (const k in SETS) SETS[k].visible = k === sh.set;
  const pulse = 0.5 + 0.5 * Math.sin(t * 9);
  sky.visible = stars.visible = false; scene.fog = null; scene.background = new THREE.Color(0x000000); redL.intensity = 0; warmL.intensity = 0;
  amb.color.set(0xffffff); amb.intensity = 0.85; key.color.set(0xffffff); key.intensity = 1.5; key.position.set(4, 10, 8);
  const k = ease(p);

  // ================= NETWORK =================
  if (sh.set === 'net') {
    scene.background = new THREE.Color(0x0b0820);
    amb.color.set(0xc0c8ff); amb.intensity = 0.75; key.color.set(0xfff0e0); key.intensity = 1.4; key.position.set(3, 9, 9);
    // infection radius
    let R = 0, RR = -1;
    if (['hookMap', 'hookFreeze', 'endLoop', 'mapFull', 'counter', 'jam', 'stuck'].includes(name)) { R = 99; RR = 99; }
    if (name === 'hookMap') { R = 99; RR = lerp(4.5, 99, ease(p * 1.6)); }
    if (name === 'mapSpread') { R = lerp(0.5, 9, ease(p)); RR = R - 3; }
    NODES.forEach((n, i) => { const st = n.d < RR ? 'red' : n.d < R ? 'inf' : 'ok'; if (st !== n.st) { n.sc.material = NODEM[st]; n.st = st; }
      const on = st !== 'ok'; n.w.g.visible = on; n.w2.g.visible = st === 'red';
      if (on) { wiggle(n.w, t + i, 1.2, 0); wiggle(n.w2, t * 1.3 + i * 2, 1.2, 0); n.w.g.rotation.y = 0.5 + Math.sin(t * 2 + i) * 0.8; }
      n.g.position.x = n.x + (st === 'red' ? Math.sin(t * 40 + i) * 0.01 : 0); });
    LINKS.material.color.set(R > 50 ? 0xff3b30 : 0x3a5aa8);
    NETGLOW.intensity = R > 1 ? (R > 50 ? 2.2 : 1.4) * (0.7 + 0.3 * pulse) : 0; NETGLOW.color.set(RR > 50 ? 0xff4a2a : 0x7dff3a);
    if (RR > 50) { redL.color.set(0xff2a2a); redL.position.set(0, 7, 4); redL.distance = 20; redL.intensity = 1.2 * (0.7 + 0.3 * pulse); }
    TRAV.forEach((tr, i) => { const show = R > 1 && !['counter', 'stuck'].includes(name); tr.w.g.visible = show; if (!show) return;
      const A = NODES[tr.a], B = NODES[tr.b]; const u = (t * 0.25 * tr.s + rnd(i)) % 1; tr.w.g.position.set(lerp(A.x, B.x, u), lerp(A.y, B.y, u) - 0.25, 0.45);
      tr.w.g.rotation.set(0, 0, 0); tr.w.g.lookAt(B.x, B.y - 0.25, 0.45 + 0.0001); wiggle(tr.w, t * 1.5 + i, 1, 0); });
    CNTB.visible = name === 'counter'; if (name === 'counter') drawCounter(lerp(0, 6000, ease(p * 1.25)));
    // jam + envelope
    const jamOn = name === 'jam' || name === 'stuck'; ENVM.visible = jamOn;
    JAM.forEach((j, i) => { j.w.g.visible = jamOn; if (!jamOn) return; const a = t * (0.6 + rnd(i) * 0.6) + i;
      j.w.g.position.set(j.x + Math.sin(a) * 0.4, j.y + Math.cos(a * 0.8) * 0.3, 0.6 + j.z * 0.4 + 0.5); j.w.g.rotation.set(0, a * 0.7, Math.sin(a) * 0.4); wiggle(j.w, t + i, 1.4, 0); });
    if (name === 'jam') { ENVM.position.set(lerp(-1.6, -0.1, ease(p)), lerp(2.4, 4.7, ease(p * 1.1)), 0.9); ENVM.rotation.set(0, 0, Math.sin(t * 6) * 0.15); }
    if (name === 'stuck') { ENVM.position.set(Math.sin(t * 30) * 0.03 * (p > 0.3 ? 1 : 0), 5.0, 0.8); ENVM.rotation.set(0, 0, Math.sin(t * 25) * 0.06); }
    // hero corner
    const heroShot = ['wormBorn', 'knock', 'rule', 'coin', 'copies'].includes(name);
    HERO.visible = true;
    EGG.visible = name === 'wormBorn' && p < 0.42; EGG.position.set(0.6, 0.56, 1.0); EGG.rotation.z = name === 'wormBorn' ? Math.sin(t * 30) * 0.12 * clamp((p - 0.1) / 0.3) : 0;
    SHELLS.forEach((s, i) => { s.visible = name === 'wormBorn' && p >= 0.42; if (!s.visible) return; const kk = (p - 0.42) / 0.58; const a = i / 6 * Math.PI * 2;
      s.position.set(0.6 + Math.cos(a) * kk * 1.2, Math.max(0.08, 0.6 + kk * 1.4 - kk * kk * 2.6), 1.0 + Math.sin(a) * kk * 0.8); s.rotation.set(kk * 6 + i, kk * 4, i); });
    HBUB.visible = name === 'knock' && p > 0.5; if (HBUB.visible) { const s = Math.min(1, (p - 0.5) / 0.12); HBUB.scale.setScalar(0.3 + 0.7 * s + Math.sin(t * 8) * 0.02); HBUB.position.set(0.55, 2.45, 0.3); }
    RULEB.visible = name === 'rule' || name === 'coin'; RULEB.position.set(0, 1.6, 0.9); RULEB.scale.setScalar(0.85);
    if (name === 'rule') drawRule(1 + Math.floor(local * 9) % 6, false);
    if (name === 'coin') { const land = p > 0.42; drawRule(land ? 7 : 1 + Math.floor(local * (12 - p * 18)) % 6, land); RULEB.scale.setScalar(0.85 * (land ? 1 + Math.max(0, 0.12 - (p - 0.42) * 0.6) : 1)); }
    HSCR.material = name === 'copies' && p > 0.55 ? NODEM.red : (name === 'knock' || name === 'copies') ? NODEM.inf : NODEM.ok;
    BIGW.g.visible = heroShot;
    if (name === 'wormBorn') { const kk = ease((p - 0.4) / 0.3); BIGW.g.position.set(0.6, -0.5 + kk * 0.5, 1.0); BIGW.g.rotation.set(0, Math.sin(t * 2) * 0.4, 0); BIGW.g.scale.setScalar(Math.max(0.01, kk)); wiggle(BIGW, t, 1, kk * 1.5); }
    else BIGW.g.scale.setScalar(1);
    if (name === 'knock') { const kn = p > 0.18 && p < 0.55 ? Math.max(0, Math.sin(local * 14)) : 0; BIGW.g.position.set(lerp(2.4, 1.2, ease(p / 0.2)), 0, 0.3); BIGW.g.rotation.set(0, -Math.PI / 2, 0); wiggle(BIGW, t, p < 0.2 ? 1 : 0.3, 0.6 + kn * 0.9); }
    if (name === 'rule') { BIGW.g.position.set(1.25, 0, 1.6); BIGW.g.rotation.set(0, -0.9, 0); wiggle(BIGW, t, 0.4, 1.0 + Math.sin(t * 3) * 0.2); }
    if (name === 'coin') { const land = p > 0.42; BIGW.g.position.set(1.25, 0, 1.6); BIGW.g.rotation.set(0, land ? -0.3 : -0.9, 0); wiggle(BIGW, t * (land ? 2 : 1), land ? 1.6 : 0.4, land ? 1.6 + Math.abs(Math.sin(t * 10)) * 0.4 : 1.0); }
    if (name === 'copies') { BIGW.g.position.set(-0.3, 1.97, -0.3); BIGW.g.rotation.set(0, 0.4, 0); wiggle(BIGW, t, 1, 0.8); }
    PILE.forEach((w, i) => { w.g.visible = name === 'copies'; if (!w.g.visible) return; const d = i / PILE.length * 0.75; const kk = ease((p - d) / 0.18);
      const a = rnd(i) * Math.PI * 2, rad = 0.2 + rnd(i + 4) * 0.65; const tx = Math.cos(a) * rad, ty = 1.97 + Math.floor(i / 6) * 0.22, tz = -0.6 + Math.sin(a) * rad * 0.6;
      w.g.position.set(tx, lerp(ty + 4, ty, kk), tz); w.g.rotation.set(0, a + t * 0.5, 0); wiggle(w, t + i, 1.3, 0.4); w.g.scale.setScalar(kk > 0 ? 1 : 0.001); });
    if (name === 'copies' && p > 0.55) { redL.color.set(0xff2a2a); redL.position.set(HX, 3, 2); redL.distance = 8; redL.intensity = 2.2 * (0.6 + 0.4 * pulse); }
  }

  // ================= DORM =================
  if (sh.set === 'dorm') {
    scene.background = new THREE.Color(0x05060c);
    amb.color.set(0x9aa8d8); amb.intensity = 0.55; key.color.set(0xb8c8ff); key.intensity = 0.7; key.position.set(2, 6, 6);
    const mode = name === 'dorm' ? 'code' : name === 'typing' ? 'code' : name === 'morrisPanic' ? 'frozen' : 'msg';
    drawScreen(mode, name === 'dorm' ? 0.25 + p * 0.15 : name === 'typing' ? 0.4 + p * 0.6 : name === 'sendFix' ? ease(p) : p, t);
    SCRGLOW.color.set(mode === 'frozen' ? 0xff3b30 : 0x5dff7a); SCRGLOW.intensity = 1.6;
    DWORM.g.visible = false; FRIEND.g.visible = name === 'sendFix';
    DENV.visible = name === 'sendFix' && p > 0.55;
    if (DENV.visible) { const kk = (p - 0.55) / 0.45; DENV.position.set(-1.85 + kk * 0.5, 1.2 + kk * 0.45, kk * 0.15); DENV.rotation.set(0, Math.PI / 2 - kk * 0.6, Math.sin(t * 8) * 0.2); }
    if (name === 'morrisPanic') { const kk = ease(p / 0.3); RTM.g.position.set(lerp(-0.95, -0.55, kk), lerp(-0.32, 0, kk), lerp(0, 0.35, kk)); RTM.g.rotation.y = lerp(-Math.PI / 2, 0.55, kk);
      pose(RTM, { t, expr: 'shock', armL: [-2.75 * kk, -0.6], armR: [-2.75 * kk, 0.6], sweat: true, sway: Math.sin(t * 5) * 0.05 * kk, nod: -0.1 }); }
    else if (name === 'sendFix') { RTM.g.position.set(-0.2, 0, 0.9); RTM.g.rotation.y = -1.1; pose(RTM, { t, expr: 'worry', armR: [-1.5, 0.2], armL: [-0.2, -0.2], sweat: true, talk: 0.5 + 0.5 * Math.sin(t * 12) });
      FRIEND.g.position.set(-0.95, -0.32, 0); FRIEND.g.rotation.y = -Math.PI / 2; pose(FRIEND, { t, expr: 'focus', armL: [-1.1 + Math.sin(t * 22) * 0.15, -0.1], armR: [-1.1 + Math.cos(t * 25) * 0.15, 0.1], lean: 0.12 }); }
    else { RTM.g.position.set(-0.95, -0.32, 0); RTM.g.rotation.y = -1.05;
      const fast = name === 'typing' ? 1 : 0.6; pose(RTM, { t, expr: name === 'typing' && p > 0.6 ? 'happy' : 'focus', armL: [-1.1 + Math.sin(t * 22 * fast) * 0.15, -0.1], armR: [-1.1 + Math.cos(t * 25 * fast) * 0.15, 0.1], lean: 0.1, nod: Math.sin(t * 1.3) * 0.05, turn: name === 'typing' && p > 0.6 ? 0.5 : 0 }); }
  }

  // ================= CAMPUS =================
  if (sh.set === 'campus') {
    const day = name !== 'campus';
    sky.visible = true; stars.visible = !day;
    if (day) { setSky(0x2a6ad0, 0x7ab4ec, 0xf8e8c8); scene.fog = new THREE.Fog(0xe0e8f0, 60, 300); amb.color.set(0xffffff); amb.intensity = 0.95; key.color.set(0xfff0d8); key.intensity = 1.7; key.position.set(15, 25, 20); }
    else { setSky(0x02040e, 0x0a1430, 0x2a3a6a); scene.fog = new THREE.Fog(0x1a2448, 20, 90); amb.color.set(0x8090c8); amb.intensity = 0.6; key.color.set(0xa8b8ff); key.intensity = 0.8; key.position.set(-6, 12, 8);
      warmL.color.set(0xffc070); warmL.position.set(1.6, 2.6, 2); warmL.distance = 10; warmL.intensity = 2.2; }
    SNOWG.material.color.set(day ? 0x6aa84a : 0xdfe8f4); PATHM.material.color.set(day ? 0xb8b0a0 : 0x8a8a96);
    TREES.forEach(tr => tr.s.visible = !day); SNOW.visible = !day; WINLIT.forEach(w => w.material.color.set(day ? 0x9ab8d8 : 0xffd27a));
    if (!day) { const a = SNOW.geometry.attributes.position; for (let i = 0; i < a.count; i++) a.setY(i, 14 - ((rnd(i + 1) * 14 + t * (0.8 + rnd(i) * 0.6)) % 14)); a.needsUpdate = true; }
    CWALK.g.visible = name === 'campus' || name === 'service'; VEST.visible = name === 'service'; BROOM.visible = name === 'service';
    if (name === 'campus') { CWALK.g.position.set(0.2, 0, lerp(-1.5, 1.0, p)); CWALK.g.rotation.y = 0; pose(CWALK, { t, expr: 'calm', walk: t * 9, armL: [-0.2, -0.25], armR: [-0.2, 0.25], turn: Math.sin(t * 1.2) * 0.2 }); }
    if (name === 'service') { CWALK.g.position.set(40, 0, 1.6); CWALK.g.rotation.y = 0.5; const sw = Math.sin(t * 5); pose(CWALK, { t, expr: 'sad', armL: [-0.9, -0.1], armR: [-0.9, 0.1], lean: 0.2, turn: -0.2, sway: sw * 0.05 });
      BROOM.position.set(40.1 + sw * 0.35, 0.15, 2.3); BROOM.rotation.set(0.45, 0, sw * 0.35); }
    LEAVES.forEach((m, i) => { m.visible = name === 'service'; if (!m.visible) return; const a = rnd(i) * 6.28; const fly = Math.max(0, Math.sin(t * 5 + i)) * 0.15; m.position.set(40 + Math.cos(a) * (0.6 + rnd(i + 3) * 1.6), 0.02 + fly, 2.2 + Math.sin(a) * 1.2); });
    STUDS.forEach((b, i) => { b.g.visible = name === 'mitToday'; if (!b.g.visible) return; const dir = i % 2 ? 1 : -1; const z = ((t * 1.1 * (0.8 + rnd(i) * 0.4) + i * 3) % 16) - 10;
      b.g.position.set(80 + (i % 3 - 1) * 0.6, 0, dir > 0 ? z : -z - 4); b.g.rotation.y = dir > 0 ? 0 : Math.PI; pose(b, { t, expr: 'happy', walk: t * 9 + i, blinkOff: i, talk: i % 3 === 0 ? 0.5 + 0.5 * Math.sin(t * 10) : 0 }); });
  }

  // ================= MACHINE ROOM =================
  if (sh.set === 'machine') {
    scene.background = new THREE.Color(0x070b10);
    amb.color.set(0xb8d8ff); amb.intensity = 0.7; key.color.set(0xe8f4ff); key.intensity = 1.2; key.position.set(-3, 9, 4);
    warmL.color.set(0xffc080); warmL.position.set(0, 3, -7); warmL.distance = 12; warmL.intensity = 1.3;
    const bad = ['frozen', 'labPanic', 'cable', 'unplug'].includes(name);
    const slow = name === 'labSlow' ? 0.3 : bad ? 0 : 1;
    CABS.forEach((c, i) => { c.reels.forEach((r, j) => r.rotation.z = t * 3 * slow * (j ? -1 : 1) + i); c.lt.forEach((m, j) => m.material.color.set(bad ? (Math.floor(t * 4 + j) % 2 ? 0xff3b30 : 0x3a0a0a) : (rnd(j + i * 8 + Math.floor(t * 4 * (slow + 0.1))) > 0.5 ? 0xffd23d : 0x4a3a10))); });
    drawScreen(name === 'mitRoom' || name === 'launch' ? 'worm' : name === 'labSlow' ? 'slow' : 'frozen', name === 'labSlow' ? p : 0.5 + p * 0.5, t);
    MSCRL.color.set(['mitRoom', 'launch', 'labSlow'].includes(name) ? 0x5dff7a : 0xff3b30);
    const alarm = name === 'labPanic' || name === 'unplug' || name === 'cable';
    ALARML.intensity = alarm ? 3 * (0.5 + 0.5 * Math.sin(t * 10)) : 0; BEACON.rotation.y = t * 6;
    if (alarm) { ALARML.position.set(Math.sin(t * 6) * 2, 4.2, name === 'labPanic' ? -6 : -13); }
    MWORM.g.visible = name === 'launch' || name === 'mitRoom';
    if (name === 'launch') { const kk = ease(clamp((p - 0.15) / 0.55)); MWORM.g.position.set(0, 1.0 - 0.0 * kk, lerp(-11.6, -10.9, kk)); MWORM.g.rotation.set(0, Math.sin(t * 3) * 0.5, 0); MWORM.g.scale.setScalar(0.2 + 0.8 * kk); wiggle(MWORM, t * 1.5, 1.2, 0.6 + kk * 0.8); }
    if (name === 'mitRoom') { MWORM.g.visible = false; }
    // admins
    ADMINS.forEach((b, i) => { b.g.visible = false; });
    if (name === 'labSlow' || name === 'frozen') { const b = ADMINS[0]; b.g.visible = true; b.g.position.set(1.05, 0, -10.9); b.g.rotation.y = -0.9;
      if (name === 'labSlow') pose(b, { t, expr: 'worry', armL: [-0.3, -0.2], armR: [-1.2 + Math.max(0, Math.sin(t * 6)) * 0.3, 0.3], turn: Math.sin(t * 1.5) * 0.2, nod: 0.05 });
      else { const hit = Math.max(0, Math.sin(local * 9)); pose(b, { t, expr: 'angry', armL: [-0.4, -0.2], armR: [-1.4 - hit * 0.8, 0.5], lean: 0.1 + hit * 0.08, sweat: true, talk: 0.6 + 0.4 * Math.sin(t * 13) }); } }
    if (name === 'labPanic') ADMINS.forEach((b, i) => { b.g.visible = true; const z = lerp(-11 + i * 0.8, -4.0 - i * 0.9, ease(p * 1.05)); b.g.position.set((i - 1) * 1.0, 0, z); b.g.rotation.y = (i - 1) * 0.15;
      pose(b, { t, expr: i === 1 ? 'shock' : 'worry', walk: t * 16 + i * 2, sweat: true, armL: i === 1 ? [-2.7, -0.5] : null, armR: i === 1 ? [-2.7, 0.5] : null, blinkOff: i }); });
    // panel / plug
    const pulled = name === 'unplug' ? ease(clamp((p - 0.25) / 0.2)) : 0;
    PLUG.position.set(0.3, 1.3, pulled * 0.9); PLUG.rotation.x = pulled * 0.4;
    PLEDS.forEach((m, j) => m.material.color.set(pulled > 0.5 ? 0x1a1a1a : (Math.floor(t * 8 + j * 3) % 3 ? 0x7dff3a : 0x1a4a10)));
    SPARKS.forEach((s, j) => { const sp = name === 'unplug' ? (p - 0.3) / 0.35 : -1; s.visible = sp > 0 && sp < 1; if (s.visible) { const a = rnd(j) * 6.28, v = 0.8 + rnd(j + 2);
      s.position.set(0.3 + Math.cos(a) * sp * v, 1.3 + Math.sin(a) * sp * v * 0.8 - sp * sp * 0.6, 0.3 + rnd(j + 5) * sp); } });
    HAND.visible = SLEEVE.visible = name === 'cable';
    if (name === 'cable') { const kk = ease(p / 0.7); const shake = p > 0.7 ? Math.sin(t * 40) * 0.01 : 0; HAND.position.set(0.3 + shake, 1.3, lerp(1.2, 0.42, kk)); SLEEVE.position.set(0.3, 1.25, lerp(1.2, 0.42, kk) + 0.55); }
    if (name === 'unplug') { const b = ADMINS[1]; b.g.visible = false; const back = pulled; b.g.position.set(4.1 - 1.0 - back * 0.6, 0, -14.4); b.g.rotation.y = Math.PI / 2 + 0.25 + back * 0.8;
      pose(b, { t, expr: pulled > 0.5 ? 'shock' : 'angry', armL: [-1.5 + back * 0.4, -0.15], armR: [-1.5 + back * 0.4, 0.15], lean: lerp(0.15, -0.3, back), sweat: true }); }
  }

  // ================= COURT =================
  if (sh.set === 'court') {
    scene.background = new THREE.Color(0x0a0604);
    amb.color.set(0xffe0c0); amb.intensity = 0.6; key.color.set(0xffe8c8); key.intensity = 1.3; key.position.set(3, 9, 6);
    warmL.color.set(0xffc070); warmL.position.set(0, 3.2, 0.5); warmL.distance = 9; warmL.intensity = 1.6;
    JUDGE.g.position.set(0, 0.9, -4.0); JUDGE.g.rotation.y = 0;
    const hit = name === 'gavel' ? (p > 0.35 && p < 0.5 ? 1 - Math.abs(p - 0.42) / 0.08 : 0) : 0;
    const raise = name === 'gavel' ? (p < 0.35 ? ease(p / 0.35) : p < 0.42 ? 1 - ease((p - 0.35) / 0.07) : 0) : (name === 'court' ? 0.2 : 0);
    pose(JUDGE, { t, expr: 'angry', armR: [-1.0 - raise * 1.6, 0.35], armL: [-0.3, -0.2], talk: name === 'court' ? 0.4 + 0.4 * Math.sin(t * 9) : 0, nod: -0.05 });
    DEF.g.position.set(-0.55, 0, 1.3); DEF.g.rotation.y = Math.PI;
    const relief = name === 'sentence' ? ease((p - 0.35) / 0.3) : name === 'probation' ? 1 : 0;
    pose(DEF, { t, expr: relief > 0.5 ? 'sad' : 'worry', armL: [-0.2, -0.12], armR: [-0.2, 0.12], nod: name === 'gavel' ? 0.15 : 0.05 - relief * 0.1, sweat: name !== 'probation', bob: hit * -0.03 });
    LAWYER.g.position.set(0.55, 0, 1.4); LAWYER.g.rotation.y = Math.PI - 0.2; pose(LAWYER, { t, expr: 'calm', armL: [-0.3, -0.2], armR: [-0.3, 0.2], turn: -0.3 });
    AUD.forEach((b, i) => { b.g.position.set(-2.0 + (i % 3) * 2.0, 0.2, 3.3 + Math.floor(i / 3) * 1.6); b.g.rotation.y = Math.PI; pose(b, { t, expr: hit > 0 ? 'shock' : 'calm', blinkOff: i, turn: Math.sin(t + i) * 0.2 }); });
    const vis = { court: [], gavel: [0], sentence: [1], probation: [2, 3] }[name] || [];
    VERD.forEach((v, i) => { v.visible = vis.includes(i); v.rotation.set(0, Math.PI, 0); });
    if (name === 'gavel') { const v = VERD[0]; const s = ease((p - 0.42) / 0.1); v.visible = p > 0.42; v.position.set(0.6, 2.75, -2.9); v.rotation.y = 0; v.scale.setScalar(0.5 + 0.5 * s); }
    if (name === 'sentence') { const v = VERD[1]; const s = ease((p - 0.2) / 0.15); v.position.set(-0.5, 2.75, 1.25); v.scale.setScalar(Math.max(0.01, s) * (1 + Math.sin(t * 6) * 0.015)); }
    if (name === 'probation') { VERD[2].position.set(-0.5, 3.05, 1.1); VERD[3].position.set(-0.5, 2.1, 1.0); VERD[2].scale.setScalar(Math.max(0.01, ease(p / 0.15))); VERD[3].scale.setScalar(Math.max(0.01, ease((p - 0.35) / 0.15))); VERD[2].rotation.x = -0.3; VERD[3].rotation.x = -0.3; }
  }

  // ================= LECTURE =================
  if (sh.set === 'lecture') {
    scene.background = new THREE.Color(0x06060a);
    amb.color.set(0xe0e8ff); amb.intensity = name === 'question' ? 0.35 : 0.75; key.color.set(0xfff0e0); key.intensity = name === 'question' ? 0.4 : 1.4; key.position.set(4, 9, 7);
    SPOT.intensity = name === 'question' ? 60 : 0;
    PROF.g.position.set(name === 'question' ? 0 : -0.6, 0, -1.8); PROF.g.rotation.y = name === 'question' ? 0 : 0.35;
    if (name === 'professor') { const pt = Math.sin(t * 1.6) > 0; pose(PROF, { t, expr: 'happy', armL: pt ? [-2.2, -0.9] : [-0.4, -0.2], armR: [-1.0 + Math.sin(t * 3) * 0.2, 0.3], talk: 0.5 + 0.5 * Math.sin(t * 11), turn: pt ? -0.5 : 0.2 }); }
    else pose(PROF, { t, expr: 'calm', armL: [-0.3 - 0.4 * Math.max(0, Math.sin(t * 2)), -0.5], armR: [-0.3 - 0.4 * Math.max(0, Math.sin(t * 2 + 1)), 0.5], nod: 0.05, turn: Math.sin(t * 1.2) * 0.2 });
    PUPILS.forEach((b, i) => { b.g.visible = name !== 'question'; const r = Math.floor(i / 4); b.g.position.set(-2.4 + (i % 4) * 1.15, 0.4 + r * 0.45 - 0.35, 2.4 + r * 1.2); b.g.rotation.y = Math.PI + 0.25;
      pose(b, { t, expr: i % 3 ? 'happy' : 'focus', blinkOff: i, nod: Math.sin(t * 2 + i) * 0.05, armR: i % 4 === 1 && Math.sin(t * 0.8) > 0.5 ? [-2.9, 0.3] : [-0.3, 0.2] }); });
    const q = name === 'question'; YESB.visible = NOB.visible = QB.visible = q;
    if (q) { QB.position.set(0, 3.45, -1.6); YESB.position.set(-1.0, 2.45, -1.3); NOB.position.set(1.0, 2.45, -1.3); const a = Math.floor(t * 2.5) % 2;
      YESB.scale.setScalar(0.72 * (a ? 1.08 : 0.95)); NOB.scale.setScalar(0.72 * (a ? 0.95 : 1.08)); QB.scale.setScalar(Math.max(0.01, ease(p / 0.15)) * 0.85); }
  }

  // ----- camera -----
  camera.position.set(...lerp3(sh.c0, sh.c1, k)); camera.lookAt(...lerp3(sh.l0, sh.l1, k));
  const shakeAmt = ['hookMap', 'coin', 'unplug', 'gavel', 'copies'].includes(name) && p > 0.35 && p < 0.6 ? 0.025 : (['labPanic', 'hookFreeze', 'frozen'].includes(name) ? 0.008 : 0.003);
  camera.position.x += Math.sin(t * 1.7) * 0.01 + Math.sin(t * 37) * shakeAmt; camera.position.y += Math.sin(t * 2.3 + 1) * 0.01 + Math.cos(t * 41) * shakeAmt;
  camera.fov = sh.fov ?? 46; camera.updateProjectionMatrix();
  renderer.render(scene, camera);
}
window.FILM = { render };
Promise.all([document.fonts.load('700 40px "Space Grotesk"'), document.fonts.load('600 30px Inter'), document.fonts.load('500 20px "JetBrains Mono"')]).then(() => {
  scrKey = ''; cntKey = -1; ruleKey = ''; drawScreen('code', 1, 0); drawCounter(6000); drawRule(7, true); window.FILM_READY = true; });
