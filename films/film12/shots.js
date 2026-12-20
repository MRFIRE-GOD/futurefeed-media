// ---------- shots ----------
const S = {
  hookStand: { set: 'hall', c0: [0.05, 1.45, 3.9], c1: [-0.8, 1.5, 4.3], l0: [-0.5, 1.55, 0], l1: [-1.6, 1.45, 0.9], fov: 54 },
  hookStone:   { set: 'hall', c0: [0.02, 1.08, 0.38], c1: [0.08, 1.02, 0.27], l0: [0.22, 0.93, -0.25], l1: [0.21, 0.92, -0.25], fov: 50 },
  seoulStreet: { set: 'street', c0: [0, 6.2, 3.5], c1: [0.7, 1.9, 3.0], l0: [0, 4.6, -6], l1: [0, 3.1, -6], fov: 58 },
  hallWide:    { set: 'hall', c0: [0.6, 4.4, 7.4], c1: [0.2, 2.5, 5.2], l0: [0, 1.7, -1.2], l1: [0, 1.35, -0.4], fov: 54 },
  cosmos:      { set: 'cosmos', c0: [0.7, 0.45, 1.9], c1: [0, 2.5, 4.6], l0: [0.35, 0.25, 0.2], l1: [0, 2.45, -1.2], fov: 56 },
  predict:     { set: 'press', c0: [0.6, 1.5, 3.3], c1: [0.4, 1.45, 2.7], l0: [0.25, 1.45, -1.1], l1: [0.25, 1.45, -1.1], fov: 54 },
  game1: { set: 'hall', c0: [-0.15, 1.65, 3.5], c1: [-0.35, 1.5, 3.0], l0: [-0.95, 1.15, 0], l1: [-0.95, 1.1, 0], fov: 54 },
  move37:      { set: 'hall', c0: [0.22, 2.2, 0.85], c1: [0.26, 1.55, 0.32], l0: [0.2, 0.88, -0.25], l1: [0.2, 0.88, -0.25], fov: 52 },
  commentary:  { set: 'studio', c0: [0.3, 1.8, 3.7], c1: [0.1, 1.85, 3.1], l0: [0, 1.75, -1.2], l1: [0, 1.75, -1.2], fov: 56 },
  walkout:     { set: 'corridor', c0: [0.25, 1.55, -1.2], c1: [0.15, 1.5, -0.4], l0: [0, 1.3, -6], l1: [0, 1.3, -6], fov: 50 },
  emptyChair:  { set: 'hall', c0: [0.65, 1.3, 1.65], c1: [0.35, 1.2, 1.35], l0: [-0.9, 0.95, 0.1], l1: [-0.9, 0.92, 0.1], fov: 54 },
  oddsMind:    { set: 'mind', c0: [1.0, 2.1, 2.4], c1: [-0.7, 1.95, 2.25], l0: [0, 1.9, 0], l1: [0, 1.9, 0], fov: 50 },
  oddsBoard: { set: 'mind', c0: [0.15, 2.0, 3.9], c1: [-0.1, 2.0, 3.5], l0: [0, 2.2, 0], l1: [0, 2.2, 0], fov: 60 },
  loss2: { set: 'hall', c0: [0.1, 2.1, 5.0], c1: [0, 1.85, 4.4], l0: [0, 1.15, 0], l1: [0, 1.15, 0], fov: 54 },
  loss3: { set: 'street', c0: [0.4, 1.75, -5.3], c1: [0.2, 1.7, -4.8], l0: [0.1, 1.55, -1.5], l1: [0.1, 1.55, -1.5], fov: 56 },
  score03: { set: 'hall', c0: [-0.15, 1.6, 3.5], c1: [-0.3, 1.7, 3.1], l0: [-1.4, 1.55, -0.4], l1: [-1.4, 1.6, -0.4], fov: 58 },
  think: { set: 'hall', c0: [0.35, 1.4, 3.0], c1: [0.0, 1.3, 2.65], l0: [-0.98, 1.1, 0.05], l1: [-0.98, 1.1, 0.05], fov: 50 },
  move78: { set: 'hall', c0: [0.32, 1.16, 0.52], c1: [0.25, 1.09, 0.42], l0: [0, 0.9, -0.05], l1: [0, 0.9, -0.05], fov: 50 },
  meter: { set: 'mind', c0: [-0.2, 2.0, 3.9], c1: [0.1, 2.0, 3.5], l0: [0, 2.2, 0], l1: [0, 2.2, 0], fov: 60 },
  aiGlitch: { set: 'mind', c0: [0.0, 2.0, 4.0], c1: [0.1, 2.0, 3.5], l0: [0, 2.2, 0], l1: [0, 2.2, 0], fov: 60 },
  winStand: { set: 'hall', c0: [-0.3, 1.75, 4.1], c1: [-0.5, 1.6, 3.5], l0: [-0.9, 1.4, 0], l1: [-0.95, 1.4, 0], fov: 54 },
  pressWin:    { set: 'press', c0: [-0.6, 1.1, 2.5], c1: [-0.3, 1.15, 2.2], l0: [0.05, 1.45, -1.2], l1: [0.05, 1.45, -1.2], fov: 54 },
  final41: { set: 'street', c0: [1.0, 2.0, 0.8], c1: [0.6, 2.3, 0.2], l0: [0, 3.9, -6], l1: [0, 4.1, -6], fov: 54 },
  retire:      { set: 'press', c0: [0, 1.65, 3.6], c1: [0, 1.5, 2.7], l0: [0, 1.25, -1.2], l1: [0, 1.25, -1.2], fov: 54 },
  quote: { set: 'press', c0: [0.4, 1.8, 1.55], c1: [0.3, 1.75, 1.3], l0: [0.0, 1.55, -1.3], l1: [0.0, 1.55, -1.3], fov: 56 },
  emptyBoard:  { set: 'hall', c0: [0.0, 2.7, 2.3], c1: [0.0, 1.85, 1.35], l0: [0, 0.88, -0.1], l1: [0, 0.88, -0.1], fov: 54 },
  question: { set: 'mind', c0: [0.0, 1.8, 4.3], c1: [0.0, 1.6, 3.8], l0: [0, 1.15, 0], l1: [0, 1.15, 0], fov: 60 },
  endLoop: { set: 'hall', c0: [-0.5, 1.55, 3.3], c1: [0.05, 1.45, 3.9], l0: [-0.8, 1.6, 0], l1: [-0.5, 1.55, 0], fov: 54 },
};
function shotAt(t) {
  const sh = window.SHOTS; let cur = sh[sh.length - 1], idx = sh.length - 1;
  if (t < sh[0].start) return { name: sh[0].shot, p: 0, local: 0, s: sh[0], idx: 0 };
  for (let i = 0; i < sh.length; i++) { const s = sh[i]; if (t >= s.start && t < s.start + s.dur) { cur = s; idx = i; break; } }
  return { name: cur.shot, p: clamp((t - cur.start) / cur.dur), local: t - cur.start, s: cur, idx };
}
const camV = new THREE.Vector3();
// a hand that carries a stone down onto point `at`; theta tilts the arm (sleeve points to -sin θ, cos θ)
function placeHand(H, at, theta, p, pDown, held = true) {
  const ox = 0.245 * Math.sin(theta), oy = -0.245 * Math.cos(theta);
  const tx = (at[0] - 9) * CELL, tz = (at[1] - 9) * CELL, ty = BTOP + 0.012;
  const away = p < pDown ? 1 - ease(p / pDown) : ease(clamp((p - pDown - 0.12) / 0.35));
  const dir = [-Math.sin(theta), Math.cos(theta)];
  H.visible = true; H.rotation.set(0, 0, theta);
  H.position.set(tx - ox + dir[0] * 0.35 * away, ty - oy + dir[1] * 0.3 * away + 0.12 * away, tz - 0.012);
  H.stone.visible = held && p < pDown;
  H.idx.rotation.x = H.mid.rotation.x = p > pDown ? -0.25 : 0.05;
  return p >= pDown; }
function hideNear(b, cpos, d = 2.0) { const w = new THREE.Vector3(); b.g.getWorldPosition(w); w.y += 1.1 * b.g.scale.y; if (w.distanceTo(camV) < d) b.g.visible = false; }

function render(t) {
  const { name, p, local } = shotAt(t);
  const sh = S[name] || S.hookStand;
  for (const k in SETS) SETS[k].visible = k === sh.set;
  sky.visible = stars.visible = false; scene.fog = null; scene.background = new THREE.Color(0x000000); redL.intensity = 0; warmL.intensity = 0;
  amb.color.set(0xffffff); amb.intensity = 0.9; key.color.set(0xffffff); key.intensity = 1.5; key.position.set(4, 10, 8);
  const k = ease(p);
  const cpos = lerp3(sh.c0, sh.c1, k), clook = lerp3(sh.l0, sh.l1, k);
  camera.position.set(...cpos); camera.lookAt(...clook); camera.fov = sh.fov ?? 50; camera.updateProjectionMatrix();
  camera.updateMatrixWorld(); camV.set(...cpos);

  // ================= HALL =================
  if (sh.set === 'hall') {
    const dark = name === 'emptyBoard';
    scene.background = new THREE.Color(0x0c0e18); amb.color.set(0xd8d8ff); amb.intensity = dark ? 0.3 : (['hookStone', 'move37', 'move78'].includes(name) ? 0.6 : 0.8); key.intensity = dark ? 0.2 : (['hookStone', 'move37', 'move78'].includes(name) ? 0.6 : 0.95); key.color.set(0xfff0e0);
    hallSpot.intensity = dark ? 12 : ['hookStone', 'move37', 'move78'].includes(name) ? 3 : 12; warmL.position.set(-0.6, 2.2, 1.6); warmL.intensity = dark ? 0 : 3;
    const s37on = !['hallWide', 'game1', 'hookStone', 'move37'].includes(name) || (name === 'hookStone' || name === 'move37');
    let placed37 = true;
    OPHAND.visible = LEEHAND.visible = false;
    if (name === 'hookStone') placed37 = placeHand(OPHAND, M37, -0.9, p, 0.5);
    if (name === 'move37') placed37 = placeHand(OPHAND, M37, -0.75, p, 0.45);
    const game4 = ['think', 'move78', 'winStand', 'emptyBoard'].includes(name);
    S37.visible = !['hallWide', 'game1', 'think', 'move78', 'winStand'].includes(name) && placed37;
    const g37 = name === 'hookStone' || name === 'move37' ? clamp((p - (name === 'move37' ? 0.45 : 0.5)) / 0.15) : 1;
    S37.ring.material.opacity = g37 * (0.75 + 0.25 * Math.sin(t * 6)); S37.beam.material.opacity = g37 * (name === 'hookStone' ? 0.25 : 0.5) * (dark ? 0.4 : 1); S37.light.intensity = g37 * (['hookStone', 'move37'].includes(name) ? 0.5 : 1.5); S37.ring.scale.setScalar(1 + 0.15 * Math.sin(t * 6));
    S37.beam.visible = name !== 'emptyBoard';
    let placed78 = true;
    if (name === 'move78') placed78 = placeHand(LEEHAND, M78, 0.95, p, 0.48);
    S78.visible = game4 && placed78 && name !== 'think';
    const g78 = name === 'move78' ? clamp((p - 0.48) / 0.1) : 1;
    S78.ring.material.opacity = g78 * (0.8 + 0.2 * Math.sin(t * 7)); S78.beam.material.opacity = g78 * (dark ? 0.2 : name === 'move78' ? 0.35 : 0.6); S78.light.intensity = g78 * (name === 'move78' ? 0.6 : dark ? 0.8 : 1.5); S78.ring.scale.setScalar(1 + 0.2 * Math.sin(t * 7));
    SPARKS.forEach((m, i) => { const sp = name === 'move78' ? (p - 0.48) / 0.45 : -1; m.visible = sp > 0 && sp < 1;
      if (m.visible) { const a = rnd(i) * Math.PI * 2, v = 0.1 + rnd(i + 3) * 0.18; m.position.set(Math.cos(a) * v * sp, BTOP + 0.02 + (0.5 + rnd(i + 7)) * 0.3 * sp - 0.35 * sp * sp, -0.05 + Math.sin(a) * v * sp); m.rotation.set(t * 9, t * 7, 0); } });
    // big screen
    drawHall('board', 70, game4 ? [[...M78, 1, GOLD]] : [[...M37, 0, CYAN]]);
    drawScore(name === 'game1' ? '0' : game4 && name !== 'think' && name !== 'move78' ? '1' : '0', name === 'game1' ? '1' : name === 'loss2' ? '2' : ['score03', 'think', 'move78', 'winStand', 'emptyBoard'].includes(name) ? '3' : name === 'hallWide' ? '0' : '1', name === 'score03' ? 'AI LEADS' : name === 'winStand' ? 'HUMAN WINS!' : '');
    SCORE.visible = ['hallWide', 'score03', 'winStand', 'loss2'].includes(name);
    // Lee
    LEE.g.visible = !['emptyChair', 'emptyBoard'].includes(name); CHAIRS[0].visible = true;
    LEE.g.position.set(-0.98, -0.25, 0.05); LEE.g.rotation.y = Math.PI / 2 - 0.85;
    if (name === 'hookStand' || name === 'endLoop') {
      const r = name === 'endLoop' ? 0.55 + 0.1 * (1 - p) : ease(clamp((p + 0.3) / 0.5)), w = name === 'endLoop' ? 0 : clamp((p - 0.5) / 0.5);
      CHAIRS[0].visible = false;
      LEE.g.position.set(-0.98 - r * 0.25 - w * 0.6, -0.25 + r * 0.25, 0.05 + w * 1.0);
      LEE.g.rotation.y = lerp(0.35, -0.5, ease(clamp((p - 0.42) / 0.25)) * (name === 'endLoop' ? 0 : 1));
      pose(LEE, { t, expr: 'shock', walk: w > 0 ? t * 7 : null, armL: w > 0 ? null : [-0.9 * r, -0.6], armR: w > 0 ? null : [-0.9 * r, 0.6], lean: -0.1 * r, nod: -0.1, turn: 0.15 * (1 - w), sweat: true });
    } else if (name === 'game1') pose(LEE, { t, expr: 'sad', armL: [-2.5, -0.25], armR: [-2.5, 0.25], lean: 0.1, nod: 0.2 });
    else if (name === 'loss2') pose(LEE, { t, expr: 'sad', armL: [-0.4, -0.2], armR: [-0.4, 0.2], lean: 0.1 + 0.12 * Math.sin(clamp(p * 1.3) * Math.PI), nod: 0.3 });
    else if (name === 'score03') pose(LEE, { t, expr: 'sad', armL: [-1.1, -0.2], armR: [-1.1, 0.2], lean: 0.05, nod: 0.15, turn: 0.35 });
    else if (name === 'think') pose(LEE, { t, expr: 'focus', armR: [-1.9, 0.75], armL: [-1.0, -0.2], nod: 0.18, turn: 0.15 + 0.08 * Math.sin(t * 0.9), sweat: true });
    else if (name === 'winStand') { const r = ease(clamp(p / 0.3)); LEE.g.position.set(-1.1, -0.25 + r * 0.25, 0.1); pose(LEE, { t, expr: 'happy', armL: [-3.0 * r + Math.sin(t * 9) * 0.1, -0.35], armR: [-3.0 * r - Math.sin(t * 9) * 0.1, 0.35], lean: -0.1, turn: 0.4, talk: 0.6 }); CHAIRS[0].visible = false; }
    else pose(LEE, { t, expr: 'focus', armL: [-1.1, -0.2], armR: [-1.15 + 0.05 * Math.sin(t * 2), 0.2], nod: 0.25, turn: 0.1 });
    // operator
    OP.g.position.set(0.98, -0.25, 0.05); OP.g.rotation.y = -Math.PI / 2 + 0.8; OP.g.visible = name !== 'emptyBoard';
    if (name === 'loss2' || name === 'winStand') pose(OP, { t, expr: name === 'winStand' ? 'shock' : 'calm', armL: [-0.4, -0.2], armR: [-0.4, 0.2], lean: name === 'loss2' ? 0.1 + 0.12 * Math.sin(clamp(p * 1.3) * Math.PI) : 0, nod: 0.2 });
    else if (name === 'emptyChair') pose(OP, { t, expr: 'worry', armL: [-1.1, -0.2], armR: [-1.1, 0.2], turn: Math.sin(t * 0.7) * 0.25, nod: 0.1 });
    else pose(OP, { t: t + 1.3, expr: 'calm', armL: [-1.1, -0.2], armR: [-1.2, 0.2], nod: 0.2, turn: -0.15 });
    // game clock
    if (name === 'emptyChair') drawClock(lerp(5, 14 * 60 + 41, ease(clamp(p * 1.15))));
    else if (name === 'think') drawClock(27 * 60 + 40 + local * 25, '#ffc83d'); else drawClock(3 * 60 + 12 + t, '#ff5a5a');
    // photographers (only in wide shots)
    PHOTOGS.forEach((b, i) => { b.g.visible = ['hallWide', 'loss2', 'winStand'].includes(name); const sx = i % 2 ? 1 : -1;
      b.g.position.set(sx * (1.7 + Math.floor(i / 2) * 0.9), 0, 2.4 + Math.floor(i / 2) * 0.5); b.g.rotation.y = Math.PI + sx * 0.35;
      pose(b, { t: t + i, expr: 'focus', armR: [-1.6, 0.2], armL: [-1.4, -0.3], blinkOff: i }); hideNear(b, cpos, 2.2); });
  }

  // ================= STREET =================
  if (sh.set === 'street') {
    scene.background = new THREE.Color(0x0a0c1c); amb.color.set(0xb8c0ff); amb.intensity = 0.95; key.intensity = 0.6; key.color.set(0xa0b0ff);
    drawBB(name === 'loss3' ? '03' : name === 'final41' ? '14F' : 'live');
    BB.position.set(0, 4.3, -6.2); BB.rotation.y = 0; BB.scale.setScalar(1.4);
    bbLight.position.set(0, 3.0, -4.6); bbLight.intensity = 22 + (name === 'loss3' ? 6 * Math.sin(t * 10) : 0); bbLight.color.set(name === 'live' ? 0x7ad8ff : 0x8ad0ff);
    CROWD.forEach((b, i) => { const row = Math.floor(i / 4); b.g.position.set(-1.4 + (i % 4) * 0.95 + (row % 2) * 0.45, 0, -1.5 - row * 1.0 + rnd(i) * 0.25);
      b.g.rotation.y = Math.PI + (rnd(i * 2) - 0.5) * 0.4; b.g.visible = true;
      const sad = name === 'loss3' || name === 'final41';
      pose(b, { t: t + i * 0.7, expr: sad ? (i % 3 ? 'sad' : 'shock') : i % 3 ? 'focus' : 'happy', armR: sad && i % 2 ? [-2.6, 0.3] : [-1.3, 0.15], armL: sad && i % 2 ? [-2.6, -0.3] : [-0.2, -0.2], nod: -0.35, turn: 0.1, blinkOff: i, lean: sad ? 0.1 : 0 });
      hideNear(b, cpos, 2.7); });
    CARS.forEach((c, i) => { const dir = i % 2 ? 1 : -1; c.position.set(((t * 5 * dir + i * 9) % 30 + 30) % 30 - 15, 0, -8.6 - (i % 2) * 1.6); c.rotation.y = dir > 0 ? 0 : Math.PI; });
    NEON.forEach((n, i) => n.material.color.setHSL(((i * 0.21 + t * 0.05) % 1), 1, 0.6));
  }

  // ================= COSMOS =================
  if (sh.set === 'cosmos') {
    scene.background = new THREE.Color(0x02030a); stars.visible = true; amb.intensity = 1.1; key.intensity = 1.0;
    COSB.rotation.set(-Math.PI / 2, 0, t * 0.05); COSB.position.set(0, 0, 0);
    COSLEE.g.position.set(0.35, 0.0, 0.25); COSLEE.g.rotation.y = -0.3; pose(COSLEE, { t, expr: 'shock', nod: -0.5, armL: [-0.3, -0.5], armR: [-0.3, 0.5] });
    RISE.forEach((m, i) => { const a = rnd(i) * Math.PI * 2, r = 0.2 + rnd(i + 1) * 1.4, sp = ((t * 0.35 + rnd(i + 2)) % 1); m.position.set(Math.cos(a) * r * (1 + sp), sp * 4.2, Math.sin(a) * r * (1 + sp) - 0.5); m.scale.setScalar(1 - sp * 0.6); });
    const rev = clamp((p - 0.25) / 0.3); [POS1, POS2, POS3].forEach((L, i) => { L.material.opacity = clamp(rev * 3 - i * 0.6); L.scale.setScalar(0.9 + 0.1 * ease(clamp(rev * 3 - i * 0.6))); });
  }

  // ================= STUDIO =================
  if (sh.set === 'studio') {
    scene.background = new THREE.Color(0x0c1220); amb.intensity = 1.0; key.intensity = 1.2; warmL.position.set(0, 2.5, 1.5); warmL.intensity = 5;
    drawDemo(clamp(p / 0.25));
    COMS.forEach((b, i) => { const sx = i ? 1 : -1; b.g.position.set(sx * 0.85, 0, -0.75); b.g.rotation.y = -sx * 0.35; });
    pose(COMS[0], { t, expr: 'shock', armL: [-2.7, -0.55], armR: [-2.7, 0.55], nod: -0.05, turn: 0.2, talk: 0.5 + 0.5 * Math.sin(t * 12) });
    pose(COMS[1], { t: t + 2, expr: 'worry', armR: [-2.4, 0.5 - 0.1 * Math.sin(t * 6)], armL: [-0.3, -0.2], turn: -0.35, nod: -0.1 });
    QB.position.set(-0.45, 2.85, -0.6); QB.visible = p > 0.3; QB.scale.setScalar(0.7 + 0.1 * ease(clamp((p - 0.3) / 0.1)));
    BIGSTONE.visible = false;
  }

  // ================= CORRIDOR =================
  if (sh.set === 'corridor') {
    scene.background = new THREE.Color(0x100c14); amb.color.set(0xffe0c8); amb.intensity = 0.8; key.intensity = 0.5;
    const z = lerp(-7.5, -3.6, p); CLEE.g.position.set(0.05 * Math.sin(t * 3), 0, z); CLEE.g.rotation.y = 0.05 * Math.sin(t * 0.8);
    CL.forEach((l, i) => l.position.z = z + 1.2 - i * 3.5);
    pose(CLEE, { t, expr: 'worry', walk: t * 5.5, nod: 0.25 + 0.1 * Math.sin(t * 1.3), turn: 0.3 * Math.sin(t * 1.1), sweat: true, armL: null, armR: null });
  }

  // ================= MIND =================
  if (sh.set === 'mind') {
    const red = name === 'aiGlitch';
    scene.background = new THREE.Color(red ? 0x14040a : 0x040814); amb.intensity = 0.9; key.intensity = 0.9;
    NET.material.color.set(red ? 0x8a1e2a : 0x1e6a8a); NODES.forEach((n, i) => { n.material.color.set(red ? 0xff3344 : name === 'meter' ? 0xffc83d : 0x3de8ff); n.material.opacity = 0.35 + 0.65 * Math.max(0, Math.sin(t * 3 + i * 1.7)); });
    DOTB.visible = name === 'oddsBoard' || name === 'meter'; WINBD.visible = red; DUEL.visible = name === 'question'; duelSpot.intensity = name === 'question' ? 40 : 0;
    ORB.scale.setScalar(1); ORB.baseX = 0; ORB.baseY = 1.9; ORB.rotation.set(0, 0, 0);
    if (name === 'oddsBoard') { ORB.baseX = 0; ORB.baseY = 1.45; ORB.scale.setScalar(0.48); DOTB.position.set(0, 2.92, -0.4); drawDots("THE AI'S OWN ODDS", CYAN, p); orbMood(ORB, 'think', t); ORB.rotation.y = 0.35; }
    else if (name === 'meter') { ORB.baseX = 0; ORB.baseY = 1.45; ORB.scale.setScalar(0.48); DOTB.position.set(0, 2.92, -0.4); drawDots('MOVE 78\nALSO', GOLD, p); orbMood(ORB, 'wide', t); ORB.rotation.y = -0.35; }
    else if (red) { ORB.baseX = 0; ORB.baseY = 1.45; ORB.scale.setScalar(0.5); WINBD.position.set(0, 2.95, -0.6); drawWin(p); orbMood(ORB, 'glitch', t); ORB.rotation.y = -0.3; }
    else if (name === 'question') { ORB.baseX = 0.72; ORB.baseY = 1.45; ORB.scale.setScalar(0.5); orbMood(ORB, 'calm', t); ORB.rotation.y = -0.5;
      DLEE.g.position.set(-0.8, -0.25, 0.05); DLEE.g.rotation.y = 0.55; pose(DLEE, { t, expr: 'focus', armL: [-1.1, -0.2], armR: [-1.15, 0.2], turn: -0.45 * ease(clamp(p * 2)), nod: 0.05 });
      D37.ring.material.opacity = 0.8; D78.ring.material.opacity = 0.8; D37.light.intensity = 2; D78.light.intensity = 2; }
    else orbMood(ORB, 'think', t);
    FLOAT.forEach((s, i) => { const a = i / FLOAT.length * Math.PI * 2 + t * 0.6, r = red ? 1.0 + ((t * 1.5 + rnd(i)) % 1) * 2.2 : 1.25 + 0.15 * Math.sin(t + i);
      s.visible = name === 'oddsMind' || red; s.position.set(ORB.position.x + Math.cos(a) * r, ORB.position.y + Math.sin(a * 2 + i) * 0.35 + (red ? -((t * 1.5 + rnd(i)) % 1) * 1.2 : 0), Math.sin(a) * r * 0.6 - 0.2); s.rotation.set(t * (red ? 6 : 1) + i, i, 0); });
  }

  // ================= PRESS =================
  if (sh.set === 'press') {
    const dim = name === 'retire' || name === 'quote';
    scene.background = new THREE.Color(0x101420); amb.intensity = dim ? 0.45 : 1.0; key.intensity = dim ? 0.35 : 1.2; pressSpot.intensity = dim ? 45 : 10;
    PLEE.g.position.set(0, -0.25, -1.35); PLEE.g.rotation.y = 0;
    if (name === 'predict') pose(PLEE, { t, expr: 'happy', armR: [-2.6 + 0.1 * Math.sin(t * 5), 0.25], armL: [-1.1, -0.2], talk: 0.5 + 0.5 * Math.sin(t * 11), turn: 0.1 });
    else if (name === 'pressWin') pose(PLEE, { t, expr: 'happy', armL: [-1.2, -0.2], armR: [-1.2, 0.2], talk: 0.5 + 0.5 * Math.sin(t * 10), turn: -0.1 + 0.15 * Math.sin(t * 0.8) });
    else pose(PLEE, { t, expr: 'sad', armL: [-1.15, -0.2], armR: [-1.15, 0.2], nod: 0.15, talk: name === 'quote' ? 0.4 + 0.4 * Math.sin(t * 9) : 0 });
    MICS.forEach(m => m.visible = name !== 'quote');
    BUB.five.visible = name === 'predict' && p > 0.2; BUB.five.position.set(0.5, 2.3, -1.2); BUB.five.scale.setScalar(0.6 + 0.1 * ease(clamp((p - 0.2) / 0.1)));
    BUB.priceless.visible = name === 'pressWin' && p > 0.35; BUB.priceless.position.set(0.0, 2.35, -1.25); BUB.priceless.scale.setScalar(0.8);
    BUB.quote.visible = name === 'quote' && p > 0.12; BUB.quote.position.set(0.0, 2.25, -1.15); BUB.quote.scale.setScalar(0.62);
    const nRep = name === 'retire' ? 3 : 9;
    REPS.forEach((b, i) => { const row = Math.floor(i / 3); const row4 = Math.floor(i / 4); const x = [-1.5, -0.75, 0.75, 1.5][i % 4] + (row4 % 2) * 0.3; b.g.position.set(x, -0.6, 0.7 + row4 * 0.8); b.g.rotation.y = Math.PI - x * 0.1;
      b.g.visible = i < nRep && name !== 'quote'; pose(b, { t: t + i, expr: name === 'pressWin' ? 'happy' : 'focus', armR: [-2.3, 0.2], armL: [-0.3, -0.3], blinkOff: i }); hideNear(b, cpos, 2.3); });
    const fl = name === 'pressWin' || name === 'predict' ? (Math.sin(t * 23) * Math.sin(t * 7.3) > 0.75 ? 1 : 0) : 0; flashL.intensity = fl * 25;
  }

  // ----- camera shake / handheld -----
  const shakeAmt = (['hookStand', 'move78', 'aiGlitch'].includes(name) && p > 0.4 && p < 0.65) ? 0.012 : 0.003;
  camera.position.x += Math.sin(t * 1.7) * 0.008 + Math.sin(t * 37) * shakeAmt; camera.position.y += Math.sin(t * 2.3 + 1) * 0.008 + Math.cos(t * 41) * shakeAmt;
  renderer.render(scene, camera);
}
window.FILM = { render };
window.FILM_READY = true;
