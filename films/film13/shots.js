// ---------- shots ----------
const S = {
  hookWall: { set: 'wall', c0: [0, 3.07, 6.2], c1: [0.05, 2.6, 5.85], l0: [0, 3.07, 0], l1: [0.05, 2.45, 0], fov: 54 },
  hookHim: { set: 'wall', c0: [1.15, 2.6, 3.9], c1: [0.84, 2.25, 2.75], l0: [0.84, 1.95, 0], l1: [0.84, 1.95, 0], fov: 54 },
  hookMoney: { set: 'stage', c0: [0.7, 1.5, 5.6], c1: [0, 1.9, 5.1], l0: [0.1, 1.95, 0], l1: [0, 1.95, 0], fov: 54 },
  skyline: { set: 'city', c0: [-2.4, 1.2, 4.5], c1: [0.8, 2.2, 2.6], l0: [-0.6, 2.2, -9], l1: [0.4, 2.4, -9], fov: 58 },
  shells: { set: 'shells', c0: [2.4, 1.7, 5.4], c1: [0.1, 1.8, 6.0], l0: [0.4, 1.3, -4], l1: [0.1, 1.2, -4], fov: 54 },
  message: { set: 'office', c0: [-0.7, 1.7, 4.1], c1: [0.1, 1.5, 3.5], l0: [0, 1.5, 0], l1: [0, 1.4, 0], fov: 54 },
  secret: { set: 'office', c0: [20.5, 2.1, 3.9], c1: [20.0, 1.8, 3.25], l0: [20, 1.7, 0], l1: [20, 1.7, 0], fov: 54 },
  doubt: { set: 'office', c0: [0.9, 1.35, 3.3], c1: [0.4, 1.45, 2.9], l0: [0, 1.35, -0.1], l1: [0, 1.4, -0.1], fov: 54 },
  right: { set: 'office', c0: [-0.9, 1.15, 3.0], c1: [-0.4, 1.3, 2.7], l0: [0, 1.4, -0.1], l1: [0, 1.4, -0.1], fov: 54 },
  joinCall: { set: 'wall', c0: [0.84, 2.1, 3.0], c1: [0, 1.75, 6.1], l0: [0.84, 1.95, 0], l1: [0, 1.75, 0], fov: 54 },
  bossTile: { set: 'wall', c0: [-1.3, 3.8, 3.5], c1: [-0.84, 3.5, 2.7], l0: [-0.84, 3.3, 0], l1: [-0.84, 3.35, 0], fov: 54 },
  teamTile: { set: 'wall', c0: [0.7, 3.5, 3.4], c1: [-0.7, 1.4, 3.4], l0: [0.6, 3.3, 0], l1: [-0.6, 1.2, 0], fov: 54 },
  sameFace: { set: 'stage', c0: [-0.7, 1.7, 5.3], c1: [0.2, 2.0, 4.8], l0: [0, 2.0, 0], l1: [0.1, 1.95, 0], fov: 54 },
  relief: { set: 'office', c0: [0.7, 1.5, 3.5], c1: [0.1, 1.45, 3.0], l0: [0, 1.4, 0], l1: [0, 1.4, 0], fov: 54 },
  intro: { set: 'stage', c0: [0.9, 1.8, 4.7], c1: [0.4, 1.9, 5.2], l0: [0.15, 1.95, 0], l1: [0.05, 1.95, 0], fov: 54 },
  orders: { set: 'stage', c0: [0.6, 0.9, 4.2], c1: [-0.1, 1.2, 4.6], l0: [0, 2.3, -1], l1: [0, 2.3, -1], fov: 58 },
  pay1: { set: 'office', c0: [-19.8, 1.9, 1.2], c1: [-20.0, 1.5, 0.95], l0: [-20, 0.05, 0.1], l1: [-20, 0.05, 0.1], fov: 50 },
  pay2: { set: 'bank', c0: [1.4, 1.3, 3.0], c1: [-0.3, 1.7, 3.5], l0: [0, 1.7, -2.3], l1: [0, 1.7, -2.3], fov: 54 },
  payCount: { set: 'bank', c0: [-0.5, 2.0, 4.6], c1: [0, 2.4, 4.2], l0: [0, 2.3, -2.3], l1: [0, 2.35, -2.3], fov: 54 },
  headOffice: { set: 'head', c0: [0.9, 1.7, 4.2], c1: [0.1, 1.5, 3.5], l0: [0, 1.5, 0], l1: [0, 1.45, 0], fov: 54 },
  realise: { set: 'office', c0: [0.15, 1.5, 4.0], c1: [0, 1.25, 2.6], l0: [0, 1.35, 0], l1: [0, 1.15, 0], fov: 50, fov1: 60 },
  reveal: { set: 'wall', c0: [0.5, 1.9, 6.5], c1: [0, 1.75, 5.9], l0: [0, 1.75, 0], l1: [0, 1.75, 0], fov: 54 },
  bossPeel: { set: 'stage', c0: [0.7, 2.4, 3.6], c1: [0, 2.7, 2.6], l0: [0, 2.7, -2], l1: [0, 2.6, -2], fov: 54 },
  behind: { set: 'wall', c0: [5.4, 2.4, 0.4], c1: [0.3, 2.2, -8.6], l0: [0.4, 1.9, -0.4], l1: [-0.05, 1.8, -1.2], fov: 54 },
  playBtn: { set: 'wall', c0: [0.6, 1.6, -8.2], c1: [-0.05, 1.5, -7.5], l0: [-0.05, 1.35, -2.5], l1: [-0.05, 1.2, -2.5], fov: 50 },
  clips: { set: 'lab', c0: [1.6, 2.0, 4.6], c1: [0.2, 2.5, 4.2], l0: [0, 2.4, -1.6], l1: [0, 2.35, -1.6], fov: 54 },
  machine: { set: 'lab', c0: [-1.5, 1.5, 5.4], c1: [-0.5, 1.5, 4.9], l0: [0, 1.2, 0], l1: [0, 1.25, 0], fov: 54 },
  clone: { set: 'work', c0: [-0.9, 1.6, 5.0], c1: [0, 1.6, 4.7], l0: [0, 1.65, 0], l1: [0, 1.65, 0], fov: 54 },
  clock45: { set: 'work', c0: [0.9, 1.3, 4.6], c1: [0.3, 1.6, 4.9], l0: [0, 1.65, 0], l1: [0, 1.65, 0], fov: 54 },
  momCall: { set: 'home', c0: [0.8, 1.9, 5.2], c1: [0.1, 2.1, 4.7], l0: [0, 2.05, -1], l1: [0, 2.05, -1], fov: 54 },
  momGlitch: { set: 'home', c0: [-0.4, 2.5, 3.6], c1: [0, 2.6, 3.0], l0: [0, 2.2, -1], l1: [0, 2.2, -1], fov: 54 },
  youClose: { set: 'home', c0: [0.5, 1.4, 3.9], c1: [0.1, 1.45, 3.4], l0: [0, 1.5, 0.4], l1: [0, 1.5, 0.4], fov: 54 },
  endLoop: { set: 'wall', c0: [0.84, 2.1, 3.0], c1: [0, 2.2, 6.3], l0: [0.84, 1.95, 0], l1: [0, 2.2, 0], fov: 54 },
};
function shotAt(t) {
  const sh = window.SHOTS; let cur = sh[sh.length - 1];
  if (t < sh[0].start) return { name: sh[0].shot, p: 0, local: 0, s: sh[0] };
  for (const s of sh) if (t >= s.start && t < s.start + s.dur) { cur = s; break; }
  return { name: cur.shot, p: clamp((t - cur.start) / cur.dur), local: t - cur.start, s: cur };
}
const pop = (m, on, base = 1) => { m.visible = on > 0; const k = clamp(on); m.scale.setScalar(base * (k < 1 ? 0.4 + 0.75 * k : 1.0) + (k > 0 && k < 1 ? 0.12 * Math.sin(k * Math.PI) : 0)); };
const chat = (t, i) => clamp(0.5 + 0.5 * Math.sin(t * 13 + i * 2) + 0.3 * Math.sin(t * 7.3 + i));
const keyFrom = (x, y, z, tx, ty, tz) => { key.position.set(x, y, z); key.target.position.set(tx, ty, tz); key.target.updateMatrixWorld(); };

function render(t) {
  const { name, p, local } = shotAt(t); const sh = S[name];
  for (const k in SETS) SETS[k].visible = k === sh.set;
  sky.visible = stars.visible = false; scene.fog = null; redL.intensity = 0; warmL.intensity = 0;
  amb.color.set(0xe4e2ff); amb.intensity = 1.0; key.color.set(0xfff4e4); key.intensity = 2.0; keyFrom(3, 8, 8, 0, 1.5, 0); rim.intensity = 1.2; rim.color.set(0x9fc8ff); rim.position.set(-5, 6, -6);
  const k = ease(p) * 0.85 + p * 0.15;
  camera.position.set(...lerp3(sh.c0, sh.c1, k)); camera.fov = lerp(sh.fov, sh.fov1 ?? sh.fov, k);
  const L = lerp3(sh.l0, sh.l1, k);

  // ================= WALL =================
  if (sh.set === 'wall') {
    const back = name === 'behind' || name === 'playBtn';
    scene.background = new THREE.Color(back ? 0x2a1c3c : 0x120f24); if (back) { keyFrom(3, 7, -9, 0, 1, -2); key.intensity = 1.5; amb.intensity = 0.75; rim.position.set(-4, 5, 6); } else keyFrom(2.5, 9, 9, 0, 2, 0);
    backL.intensity = back ? 14 : 0; THIEF.g.visible = MACH.visible = RECL.visible = PLY.visible = back;
    const split = name === 'hookWall' || name === 'endLoop', rev = name === 'reveal', sy = rev ? lerp(4.4, -0.1, ease(clamp((p - 0.05) / 0.7))) : 0;
    TILES.forEach((T, i) => { const him = T.k === 'him'; let on = 1; if (name === 'joinCall') { const d = him ? -1 : 0.12 + [0, 1, 2, 0, 3, 4][i] * 0.11; on = clamp((p - d) / 0.08); if (him) on = 1; }
      T.g.visible = on > 0; T.g.scale.setScalar(on < 1 ? 0.6 + 0.4 * on : 1); T.bar.visible = false;
      const o = { t: t + i * 1.7, blinkOff: i * 0.7, nod: 0.05 * Math.sin(t * 2.1 + i), turn: 0.16 * Math.sin(t * 1.1 + i * 2), sway: 0.03 * Math.sin(t * 1.7 + i), expr: 'happy', talk: chat(t, i), armR: [-0.4, 0.3], armL: [-0.4, -0.3] };
      const by = T.y - TH / 2 - 0.6;
      let fk = false;
      if (him) { T.b.g.position.set(T.x, by, -0.36); T.b.g.scale.setScalar(0.85); T.b.g.visible = true;
        if (name === 'hookWall') pose(T.b, { ...o, expr: 'happy', talk: 0, turn: -0.3 * Math.sin(t * 2.2), armR: [-2.7 + 0.25 * Math.sin(t * 11), 0.35] });
        else if (name === 'hookHim') pose(T.b, { ...o, expr: p < 0.55 ? 'happy' : 'worry', talk: 0, turn: 0.35 * Math.sin(p * 9), sweat: p > 0.5 });
        else if (rev) pose(T.b, { ...o, expr: 'shock', talk: 0, turn: 0, armL: [-2.6, -0.3], armR: [-2.6, 0.3], nod: 0.05 * Math.sin(t * 20) });
        else if (name === 'endLoop') pose(T.b, { ...o, expr: 'shock', talk: 0, turn: 0.2 * Math.sin(t * 3), sweat: true });
        else pose(T.b, { ...o, expr: 'worry', talk: 0, turn: -0.3 + 0.2 * Math.sin(t * 2) });
        T.g.fr.mat.color.set(split || name === 'hookHim' ? 0xC6FF3D : 0x20222e); T.g.fr.scale.set(1, 1, split || name === 'hookHim' ? 1.6 : 1);
        T.stamp.visible = split || name === 'hookHim'; T.tag.visible = !T.stamp.visible; return; }
      T.f.at(T.x, by, -0.36, 0.85); const hid = on < 1; 
      if (name === 'bossTile' && T.k === 'boss') { o.armR = [-2.6 + 0.2 * Math.sin(t * 9), 0.4]; o.turn = 0.08; }
      if (name === 'teamTile') { o.armR = [-2.6 + 0.3 * Math.sin(t * 10 + i), 0.4]; }
      T.f.pose(o);
      if (split) { T.f.scan('x', T.x + 0.02 + 0.06 * Math.sin(t * 3 + i), -1); fk = true; T.f.wm.color.setHex(Math.sin(t * 23 + i * 5) > 0.9 ? 0xffffff : WIREC); }
      else if (name === 'hookHim') { T.f.scan('all'); fk = true; }
      else if (rev) { T.f.scan('y', sy, -1); fk = sy < T.y - TH / 2; if (sy < T.y + TH / 2 && sy > T.y - TH / 2) { T.bar.visible = true; T.bar.position.set(T.x, sy, 0.12); } }
      else T.f.scan('none');
      if (hid || back) { T.f.real.g.visible = T.f.holo.g.visible = false; }
      T.g.fr.mat.color.set(fk ? 0xff3b50 : 0x20222e); T.stamp.visible = fk; T.tag.visible = !fk && !hid && !back;
      if (rev && fk) { const q = clamp((T.y - TH / 2 - sy) / 0.35); T.stamp.scale.setScalar(1.5 - 0.5 * q); } else T.stamp.scale.setScalar(1);
    });
    if (back) { TILES[3].b.g.visible = false; TILES[3].stamp.visible = false; REELS.forEach((r, i) => r.rotation.z = -t * (3 + i)); const pr = name === 'playBtn' ? (p > 0.35 ? 1 : ease(p / 0.35)) : 0;
      THIEF.g.position.set(-0.6, 0, -2.9); THIEF.g.rotation.y = Math.PI - 0.55; pose(THIEF, { t, expr: name === 'playBtn' && p > 0.4 ? 'happy' : 'focus', armL: [-1.45 * pr - 0.2, 0.55 * pr - 0.2], armR: [-0.4, 0.25], turn: 0.25 * Math.sin(t * 1.5), bob: 0.03 * Math.abs(Math.sin(t * 6)), talk: name === 'playBtn' && p > 0.45 ? 0.8 : 0 });
      PLAYB.position.z = -0.44 + (name === 'playBtn' && p > 0.32 && p < 0.55 ? 0.07 : 0); PLAYB.scale.setScalar(1 + 0.05 * Math.sin(t * 8)); }
  }

  // ================= STAGE =================
  if (sh.set === 'stage') {
    const peel = name === 'bossPeel'; scene.background = new THREE.Color(peel ? 0x26081a : 0x151230); keyFrom(3, 8, 8, 0, 1.5, -1); warmL.position.set(1.6, 2.4, 1.8); warmL.intensity = 4;
    BIGBOSS.at(0, -0.15, -2.75, 2.2, 0); const o = { t, expr: 'happy', talk: chat(t, 0), nod: 0.06 * Math.sin(t * 2.4), turn: 0.12 * Math.sin(t * 1.3), armL: [-0.3, -0.25], armR: [-0.3, 0.25] };
    if (name === 'orders') { o.expr = 'angry'; o.armR = [-1.5 + 0.2 * Math.sin(t * 9), 0.2]; o.nod = 0.12; o.lean = 0.1; }
    if (name === 'hookMoney') { o.expr = 'happy'; o.armR = [-1.2, 0.5]; o.armL = [-1.2, -0.5]; }
    if (peel) { o.expr = p < 0.4 ? 'happy' : 'angry'; o.turn = 0; o.nod = 0; }
    BIGBOSS.pose(o); stBar.visible = false;
    if (peel) { const v = lerp(1.3, -1.35, ease(clamp((p - 0.12) / 0.62))); BIGBOSS.scan('x', v, -1); stBar.visible = v > -1.3; stBar.position.set(v, SY, -1.55); }
    else if (name === 'hookMoney') { const g = Math.sin(t * 17) > 0.55; BIGBOSS.scan(g ? 'y' : 'none', 2.4 + 0.5 * Math.sin(t * 31), 1); }
    else BIGBOSS.scan('none');
    stage.tile.fr.mat.color.set(peel || name === 'hookMoney' ? 0xff3b50 : 0x20222e);
    SHIM.g.visible = stage.desk.visible = !peel; SHIM.g.position.set(0.62, 0, 0.05); SHIM.g.rotation.y = -0.45;
    if (name === 'hookMoney') pose(SHIM, { t, expr: 'worry', armL: [-1.5 + 0.2 * Math.sin(t * 14), -0.1], armR: [-1.5 - 0.2 * Math.sin(t * 14), 0.1], turn: -0.25, sweat: true });
    else if (name === 'sameFace') pose(SHIM, { t, expr: p < 0.5 ? 'focus' : 'happy', armL: [-0.7, -0.2], armR: [-2.0, 0.5], turn: -0.45 + 0.2 * Math.sin(t * 2), lean: 0.08, nod: -0.1 });
    else if (name === 'intro') pose(SHIM, { t, expr: 'happy', talk: chat(t, 3), armR: [-2.8 + 0.3 * Math.sin(t * 11), 0.4], armL: [-0.6, -0.2], turn: -0.1 });
    else pose(SHIM, { t, expr: 'worry', armL: [-1.3 + 0.12 * Math.sin(t * 16), -0.1], armR: [-1.3 - 0.12 * Math.sin(t * 16), 0.1], turn: -0.3, nod: 0.12, sweat: true });
    SCASH.forEach((m, i) => { m.visible = name === 'hookMoney'; const q = (t * 0.9 + i / 26) % 1; const a = i * 2.4; m.position.set(lerp(0.5, 0.0, q) + Math.sin(a) * (0.15 + 0.75 * Math.sin(q * Math.PI)), lerp(1.0, 2.3, q) + Math.cos(a) * 0.45 * Math.sin(q * Math.PI), lerp(0.75, -1.7, q)); m.rotation.set(t * 3 + i, t * 2 + i, i); m.scale.setScalar(1 - 0.6 * q); });
    S25.visible = name === 'hookMoney'; S25.position.set(0, 4.0, -0.9); S25.scale.setScalar(1 + 0.04 * Math.sin(t * 9)); 
    pop(BUBS.intro, name === 'intro' ? (p - 0.1) / 0.12 : 0); BUBS.intro.position.set(-0.35, 4.15, -1.0); pop(BUBS.order, name === 'orders' ? (p - 0.1) / 0.12 : 0); BUBS.order.position.set(0, 4.15, -1.0); BUBS.order.rotation.z = 0.03 * Math.sin(t * 20);
  }

  // ================= OFFICE =================
  if (sh.set === 'office') {
    const bad = name === 'realise'; scene.background = new THREE.Color(0x28606a); amb.color.set(bad ? 0xc0a8e0 : 0xffe8dc); amb.intensity = bad ? 0.6 : 1.0; key.intensity = bad ? 1.0 : 2.0; key.color.set(0xffdcb0); 
    if (name === 'secret') keyFrom(23, 8, 8, 20, 1.5, 0); else if (name === 'pay1') { keyFrom(-17, 6, 4, -20, 0, 0); amb.intensity = 0.8; } else keyFrom(-3, 7, 7, 0, 1, 0);
    redL.position.set(0, 2.2, 1.8); redL.intensity = bad ? 6 + 5 * Math.sin(t * 10) : 0; warmL.position.set(1.2, 2.4, 1.6); warmL.intensity = bad ? 0 : 3; rim.color.set(0xffa070); rim.intensity = 1.6;
    OHIM.g.position.set(0, -0.12, -0.3); OHIM.g.rotation.y = 0;
    const o = { t, blinkOff: 1 };
    if (name === 'message') pose(OHIM, { ...o, expr: p < 0.35 ? 'calm' : 'shock', turn: 0.35 * ease(clamp((p - 0.25) / 0.15)), nod: 0.1, armL: [-1.2 + 0.1 * Math.sin(t * 15), -0.1], armR: [-1.2 - 0.1 * Math.sin(t * 15), 0.1], bob: p > 0.3 ? 0.08 * Math.abs(Math.sin(clamp((p - 0.3) / 0.15) * Math.PI)) : 0 });
    else if (name === 'doubt') pose(OHIM, { ...o, expr: 'focus', armR: [-2.0, -0.35], armL: [-0.9, 0.3], turn: 0.2, sway: 0.08 * Math.sin(t * 2.5), nod: 0.05 });
    else if (name === 'right') pose(OHIM, { ...o, expr: 'angry', armL: [-1.1, 0.55], armR: [-1.1, -0.55], turn: -0.25 + 0.05 * Math.sin(t * 12), nod: 0.12 * Math.sin(t * 9) });
    else if (name === 'relief') pose(OHIM, { ...o, expr: 'happy', armL: [-0.4 - 2.2 * ease(clamp(p * 2)), -0.5], armR: [-0.4 - 2.2 * ease(clamp(p * 2)), 0.5], lean: -0.12 * ease(clamp(p * 2)), turn: 0.15, talk: 0.4 });
    else if (bad) pose(OHIM, { ...o, expr: 'shock', armL: [-2.75, 0.05], armR: [-2.75, -0.05], nod: 0.05 * Math.sin(t * 25), sway: 0.05 * Math.sin(t * 5), sweat: true });
    pop(BUBO.mail, name === 'message' ? (p - 0.25) / 0.14 : 0, 0.92); BUBO.mail.position.set(0.05, 2.25, 0.2);
    pop(BUBO.scam, name === 'doubt' ? (p - 0.2) / 0.14 : 0); BUBO.scam.position.set(0, 2.25, 0.1); BUBO.scam.rotation.z = 0.06 * Math.sin(t * 5);
    pop(BUBO.right, name === 'right' ? (p - 0.15) / 0.16 : 0, 0.75); BUBO.right.position.set(0, 2.2, 0.0); BUBO.right.lookAt(camera.position);
    pop(BUBO.ok, name === 'relief' ? (p - 0.2) / 0.16 : 0, 0.8); BUBO.ok.position.set(0, 2.25, 0.0);
    MAIL.visible = name === 'secret'; if (MAIL.visible) { drawMail(p); MAIL.rotation.y = 0.12 * Math.sin(t * 1.5); }
    SENDG.visible = name === 'pay1'; if (SENDG.visible) { const d = p < 0.4 ? 1 - ease(p / 0.4) : p < 0.62 ? 0 : ease((p - 0.62) / 0.38) * 0.6, press = d < 0.04 ? 1 : 0; SENDK.position.y = -0.055 * press; SHAND.position.set(0.52 + 0.35 * d, 0.40 - 0.055 * press + 0.28 * d, 0.16); SHAND.rotation.set(0.15, 0, -1.0); }
  }

  // ================= CITY =================
  if (sh.set === 'city') { scene.background = new THREE.Color(0x141a48); amb.color.set(0xc8d0ff); amb.intensity = 1.0; key.intensity = 1.6; keyFrom(5, 7, 6, 0, 0, -3); rim.intensity = 2;
    BOAT.position.set(lerp(-1.6, 1.2, p), 0.1 + 0.05 * Math.sin(t * 2), -4.6); BOAT.rotation.set(0, 0.25, 0.04 * Math.sin(t * 1.6));
    REFL.forEach((m, i) => { m.material.opacity = 0.25 + 0.45 * Math.abs(Math.sin(t * 2 + i)); }); NEON.forEach((n, i) => { n.visible = Math.sin(t * 6 + i * 2.1) > -0.8; }); }

  // ================= SHELLS =================
  if (sh.set === 'shells') { scene.background = new THREE.Color(0x7accf4); amb.color.set(0xffffff); amb.intensity = 1.15; key.intensity = 2.2; keyFrom(6, 9, 7, 0, 0.5, -2); rim.intensity = 0.6;
    SAILS.forEach((g, i) => { g.position.set(((i * 3.1 + t * 0.7 * (i % 2 ? 1 : -1)) % 10 + 15) % 10 - 5, 0.05 + 0.03 * Math.sin(t * 3 + i), -1.4 - i * 0.35); g.rotation.z = 0.06 * Math.sin(t * 2 + i); }); CLOUDS.forEach((c, i) => { c.position.x = (i - 2) * 6 + t * 0.4 - 6; });
    ENG.forEach((b, i) => { const s = i ? 1 : -1; b.g.scale.setScalar(0.7); b.g.position.set(s * 0.62, -0.05, 1.5); b.g.rotation.y = -s * 0.3; pose(b, { t: t + i, expr: 'happy', talk: chat(t, i), armL: i ? [-1.3, -0.35] : [-2.6 + 0.2 * Math.sin(t * 7), -0.4], armR: i ? [-1.2, 0.2] : [-1.3, 0.35], turn: -s * 0.15, nod: 0.05 * Math.sin(t * 4) }); });
    BLUE.position.set(0, 0.55, 2.05); BLUE.scale.setScalar(0.8); BLUE.rotation.set(-0.25, 0, 0.03 * Math.sin(t * 4)); }

  // ================= BANK =================
  if (sh.set === 'bank') { scene.background = new THREE.Color(0x3a2868); keyFrom(3, 8, 7, 0, 1.5, -1.5); warmL.position.set(0, 2.5, 0); warmL.intensity = 5; warmL.color.set(0xffd070);
    const n = name === 'pay2' ? Math.min(6, 1 + Math.floor(p * 6)) : Math.min(15, 6 + Math.floor(clamp(p / 0.7) * 9.5));
    VAULTS.forEach((v, i) => { const hot = (n - 1) % 5 === i || (name === 'payCount' && p > 0.72); v.ringM.color.set(hot ? 0xC6FF3D : 0xd8b04a); v.scale.setScalar(hot ? 1.08 + 0.03 * Math.sin(t * 20) : 1); });
    BCASH.forEach((m, i) => { const v = VPOS[i % 5], q = (t * 1.0 + rnd(i) * 1) % 1; const sx = (i % 2 ? 1 : -1) * 1.6; m.position.set(lerp(sx, v[0], ease(q)), lerp(-0.3, v[1], q) + Math.sin(q * Math.PI) * 0.35, lerp(0.8, -2.2, q)); m.rotation.set(t * 4 + i, t * 3 + i * 2, 0); m.scale.setScalar(1 - 0.5 * q); m.visible = q < 0.8 && i % 3 < 2 && m.position.distanceTo(camera.position) > 2.4; });
    BBOARD.visible = name === 'payCount'; const q = ease(clamp(p / 0.72)); drawCB(`TRANSFER ${n}/15`, 'HK$' + fmt(lerp(80, 200, q)) + 'M', p > 0.72 ? '= 25.6 MILLION\nUS DOLLARS' : 'SENDING...', LIME); BBOARD.position.set(0, 4.05, -2.2);
    BTHIEF.g.position.set(0, 0.0, -1.1); BTHIEF.g.scale.setScalar(0.8); BTHIEF.g.visible = name === 'payCount'; pose(BTHIEF, { t, expr: 'happy', talk: 0.9, armL: [-2.8 + 0.3 * Math.sin(t * 9), -0.5], armR: [-2.8 - 0.3 * Math.sin(t * 9), 0.5], bob: 0.1 * Math.abs(Math.sin(t * 7)), nod: -0.1 }); }

  // ================= HEAD OFFICE =================
  if (sh.set === 'head') { scene.background = new THREE.Color(0x9fb4c8); amb.color.set(0xfff0e4); keyFrom(-3, 7, 7, 0, 1, 0); warmL.position.set(1.4, 2.2, 1.4); warmL.intensity = 4; rim.intensity = 0.8;
    BUS.position.set(lerp(2.6, -2.2, p), 0.55, -5); RAIN.forEach((m, i) => { const q = (t * 2.2 + rnd(i)) % 1; m.position.set(rnd(i * 3) * 3 - 1.5, 3.6 - q * 2.5, -2.3); m.rotation.z = -0.12; });
    RBOSS.g.position.set(0, -0.12, -0.25); RBOSS.g.rotation.y = 0; pose(RBOSS, { t, expr: p < 0.35 ? 'calm' : 'worry', talk: chat(t, 1), armR: [-1.75, -0.1], armL: p > 0.35 ? [-1.3, -0.9] : [-0.6, -0.2], turn: 0.28 * Math.sin(t * 7) * (p > 0.35 ? 1 : 0.2), nod: 0.02 });
    pop(HB, (p - 0.3) / 0.12, 0.85); HB.position.set(0, 2.12, 0.15); }

  // ================= LAB =================
  if (sh.set === 'lab') { scene.background = new THREE.Color(0x1c1440); keyFrom(3, 8, 7, 0, 1.5, -1); rim.color.set(0xff5a9a); rim.intensity = 1.5; redL.position.set(0, 1.0, 0.4); redL.intensity = 3;
    CARDS.forEach((m, i) => { m.visible = name === 'clips'; const q = (t * 0.45 + i / 22) % 1, a = i * 2.4 + t * 1.6, r = 1.45 * Math.pow(1 - q, 0.7) + 0.1; m.position.set(Math.cos(a) * r, 5.4 - q * 2.4, -1.6 + Math.sin(a) * r * 0.9); m.rotation.set(0.1 * Math.sin(t * 3 + i), 0.35 * Math.cos(a), 0.2 * Math.sin(t * 2 + i)); m.scale.setScalar(1.1 - 0.75 * q * q); });
    AIM.scale.set(1 + 0.02 * Math.sin(t * 22), 1 + 0.025 * Math.cos(t * 22), 1); AIDOTS.forEach((d, i) => d.material.color.set(Math.sin(t * 14 + i * 3) > 0 ? 0xC6FF3D : 0xff3b50));
    BELTL.forEach((m, i) => { m.position.z = -1.5 + ((t * 0.9 + i * 0.5) % 6); });
    OUTB.forEach((f, i) => { const z = name === 'machine' ? -1.3 + p * 1.9 + (2 - i) * 1.15 - 0.9 : -9; f.at(0, 0.12, z, 0.62, 0.12 * Math.sin(t * 2 + i)); f.pose({ t: t + i, expr: 'happy', talk: chat(t, i), armL: [-0.3, -0.3], armR: [-0.3, 0.3], sway: 0.05 * Math.sin(t * 6 + i) }); const v = 0.12 + clamp((z + 0.9) / 1.6) * 1.35; if (name === 'machine') f.scan('y', v, -1); else { f.scan('none'); f.real.g.visible = false; } }); }

  // ================= WORKSHOP =================
  if (sh.set === 'work') { scene.background = new THREE.Color(0xc8843c); amb.color.set(0xfff0dc); keyFrom(-3, 7, 7, 0, 1, 0); rim.intensity = 0.8; const fin = name === 'clock45'; const m = fin ? lerp(36, 46, clamp(p / 0.45)) : lerp(0, 36, ease(p)); drawT(m); TBOARD.position.set(0, 3.0, -0.6); TBOARD.scale.setScalar(fin && p > 0.42 ? 1.0 + 0.05 * Math.sin(t * 12) : 0.96);
    const wv = fin && p > 0.42; const o = { t, expr: wv ? 'shock' : 'focus', armR: wv ? [-2.7 + 0.35 * Math.sin(t * 11), 0.4] : [-1.4 + 0.2 * Math.sin(t * 13), 0.1], armL: wv ? [-0.4, -0.3] : [-1.4 - 0.2 * Math.sin(t * 13), -0.1], sway: 0.05 * Math.sin(t * 3), talk: 0.2 };
    TECH.g.position.set(-0.72, 0, 0.15); TECH.g.scale.setScalar(0.85); TECH.g.rotation.y = 0.35; pose(TECH, { ...o, turn: 0.35 }); CLONE.at(0.72, 0.06, -0.5, 0.85, -0.2); CLONE.pose({ ...o, sway: -0.05 * Math.sin(t * 3), expr: 'happy', turn: -0.1 });
    const v = fin ? lerp(1.2, 2.1, clamp(p / 0.42)) : lerp(0.1, 1.2, ease(p)); CLONE.scan('y', v, -1); cBar.visible = v < 2.05; cBar.position.set(0.72, v, -0.02); CLONE.wm.color.set(0x3de8ff); }

  // ================= HOME =================
  if (sh.set === 'home') { const yc = name === 'youClose'; scene.background = new THREE.Color(0x3a3070); amb.color.set(0xe0d0ff); amb.intensity = 0.95; keyFrom(3, 7, 7, 0, 1.5, -1); key.intensity = 1.7; warmL.position.set(-1.6, 2.4, 0.6); warmL.intensity = 5; warmL.color.set(0xffb070);
    FAIRY.forEach((m, i) => m.material.color.setHSL(0.11, 1, 0.55 + 0.25 * Math.sin(t * 4 + i * 1.3)));
    PHONE.visible = !yc;
    MOM.at(0, PY - PH / 2 - 0.55, -1.55, 1.55, 0); MOM.pose({ t, expr: 'happy', talk: chat(t, 2), armR: name === 'momCall' ? [-2.7 + 0.35 * Math.sin(t * 10), 0.35] : [-0.4, 0.3], armL: [-0.3, -0.3], turn: 0.1 * Math.sin(t * 2), nod: 0.05 * Math.sin(t * 3) });
    mBar.visible = false; if (yc) MOM.real.g.visible = MOM.holo.g.visible = false; else if (name === 'momGlitch') { const v = lerp(4.3, 1.9, ease(clamp((p - 0.25) / 0.55))); MOM.scan('y', v, -1); mBar.visible = p > 0.24; mBar.position.set(0, v, -0.75); } else MOM.scan('none');
    PHONE.fr.mat.color.set(name === 'momGlitch' && p > 0.3 ? 0xff3b50 : 0x20222e); PHBEZ.visible = !yc;
    HBUB.mom.visible = name === 'momCall'; HBUB.mom.position.set(-0.5, 3.98, -0.8); pop(HBUB.ask, name === 'momGlitch' ? (p - 0.06) / 0.12 : 0, 0.92); HBUB.ask.position.set(0, 1.72, -0.6);
    YOU.g.visible = name !== 'momGlitch'; YOU.g.position.set(yc ? 0 : 0.7, 0, yc ? 0.4 : 0.35); YOU.g.rotation.y = yc ? 0 : -0.45; pose(YOU, { t, expr: yc ? (p < 0.4 ? 'shock' : 'worry') : 'happy', armR: [-1.35, -0.25], armL: yc ? [-0.4, -0.2] : [-2.6 + 0.3 * Math.sin(t * 10), -0.4], turn: yc ? 0.3 * Math.sin(t * 2.6) : -0.2, nod: yc ? 0.06 : -0.1, sweat: yc });
    youL.position.set(0.3, 1.0, 1.6); youL.intensity = yc ? 2 : 0.8;
    pop(HBUB.yes, yc ? (p - 0.3) / 0.12 : 0, 0.85); HBUB.yes.position.set(-0.44, 2.42, 0.3); HBUB.yes.rotation.z = 0.08; pop(HBUB.no, yc ? (p - 0.45) / 0.12 : 0, 0.85); HBUB.no.position.set(0.44, 2.42, 0.3); HBUB.no.rotation.z = -0.08; }

  const big = (['bossPeel', 'realise', 'reveal'].includes(name) && p > 0.2 && p < 0.8) ? 0.012 : (name === 'pay1' && p > 0.4 && p < 0.55) ? 0.02 : 0.003;
  camera.position.x += Math.sin(t * 1.7) * 0.01 + Math.sin(t * 37) * big; camera.position.y += Math.sin(t * 2.3 + 1) * 0.01 + Math.cos(t * 41) * big;
  camera.lookAt(L[0] + Math.sin(t * 37) * big * 0.5, L[1], L[2]); camera.updateProjectionMatrix();
  renderer.render(scene, camera);
}
window.FILM = { render };
window.FILM_READY = true;
