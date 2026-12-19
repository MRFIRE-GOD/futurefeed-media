// ---------- shots ----------
const IX = 12, SX = 20, CX = 14, BX = 10;
const S = {
  hookCrash:    { set: 'void', c0: [0.3, 2.1, 6.4], c1: [0.1, 2.15, 5.5], l0: [0, 2.0, 0], l1: [0, 2.05, 0], fov: 54 },
  hookBug:      { set: 'void', c0: [9.6, 0.9, 5.4], c1: [9.2, 3.0, 5.6], l0: [9, 1.7, 0], l1: [9, 2.3, 0], fov: 56 },
  povDesk:      { set: 'desk', c0: [-1.0, 1.9, 3.6], c1: [-0.55, 1.7, 2.8], l0: [0, 1.2, -0.4], l1: [0, 1.2, -0.4], fov: 54 },
  povInbox:     { set: 'desk', c0: [IX, 1.27, 2.25], c1: [IX, 1.25, 1.8], l0: [IX, 1.24, 0], l1: [IX, 1.24, 0], fov: 54 },
  povSubject:   { set: 'desk', c0: [IX - 0.05, 1.32, 1.55], c1: [IX - 0.13, 1.33, 1.2], l0: [IX - 0.08, 1.3, 0], l1: [IX - 0.14, 1.3, 0], fov: 54 },
  attachClose:  { set: 'desk', c0: [IX + 0.35, 1.4, 1.95], c1: [IX + 0.1, 1.3, 1.65], l0: [IX, 1.24, 0], l1: [IX, 1.24, 0], fov: 54 },
  clickPress:   { set: 'desk', c0: [IX + 1.35, 1.3, 1.15], c1: [IX + 1.1, 1.2, 0.95], l0: [IX + 0.25, 0.85, 0.45], l1: [IX + 0.25, 0.85, 0.45], fov: 54 },
  bugHatch:     { set: 'void', c0: [0.7, 1.2, 4.6], c1: [0.25, 1.45, 3.8], l0: [0, 1.0, 1.2], l1: [0, 1.2, 1.2], fov: 54 },
  photosEaten:  { set: 'desk', c0: [IX - 0.1, 1.3, 2.05], c1: [IX + 0.05, 1.23, 1.75], l0: [IX, 1.24, 0], l1: [IX, 1.24, 0], fov: 54 },
  contactsList: { set: 'desk', c0: [IX + 0.2, 1.2, 1.95], c1: [IX - 0.05, 1.26, 1.7], l0: [IX, 1.24, 0], l1: [IX, 1.24, 0], fov: 54, roll: -0.06 },
  envelopesOut: { set: 'void', c0: [-1.4, 1.5, 4.4], c1: [0.6, 1.8, 4.0], l0: [0, 1.4, 0.8], l1: [0, 1.6, 0.8], fov: 56 },
  globeSpread:  { set: 'globe', c0: [0, 0.4, 7.9], c1: [0, 0.6, 7.1], l0: [0, 0.1, 0], l1: [0, 0.2, 0], fov: 54 },
  officeFloor:  { set: 'office', c0: [0.2, 2.4, 3.6], c1: [0.4, 2.2, 2.5], l0: [0, 1.0, -4], l1: [0, 1.05, -4], fov: 56 },
  govBuilding:  { set: 'gov', c0: [0, 1.1, 8.5], c1: [0.6, 3.2, 10.5], l0: [0, 3.0, -6], l1: [0, 3.6, -6], fov: 56 },
  emailDown:    { set: 'office', c0: [SX + 1.0, 1.7, 2.4], c1: [SX + 0.7, 1.6, 1.9], l0: [SX + 0.2, 1.7, -1.2], l1: [SX + 0.25, 1.65, -1.2], fov: 56 },
  counter:      { set: 'void', c0: [0, 2.8, 3.9], c1: [0, 2.85, 3.2], l0: [0, 2.75, 0], l1: [0, 2.8, 0], fov: 56 },
  moneyBurn:    { set: 'void', c0: [0.4, 2.5, 3.3], c1: [0, 2.9, 4.0], l0: [0, 2.7, 0], l1: [0, 2.85, 0], fov: 56 },
  manilaNight:  { set: 'manila', c0: [-3.0, 1.5, 5.2], c1: [0.6, 3.8, 3.4], l0: [-1.0, 1.8, -3], l1: [0.8, 4.3, -3.9], fov: 56 },
  studentRoom:  { set: 'room', c0: [-0.9, 1.75, 3.4], c1: [-0.5, 1.65, 2.8], l0: [-0.1, 1.2, -0.5], l1: [-0.1, 1.2, -0.5], fov: 54 },
  thesisDesk:   { set: 'room', c0: [CX + 0.9, 1.75, 2.6], c1: [CX + 0.55, 1.65, 2.2], l0: [CX, 1.2, -0.5], l1: [CX, 1.2, -0.5], fov: 54 },
  rejectStamp:  { set: 'room', c0: [CX, 1.95, 1.2], c1: [CX, 1.8, 1.0], l0: [CX, 0.8, 0.12], l1: [CX, 0.8, 0.12], fov: 54 },
  dialup:       { set: 'room', c0: [-0.95, 1.35, 1.35], c1: [-0.8, 1.25, 1.05], l0: [-0.2, 0.95, -0.05], l1: [-0.25, 0.95, -0.05], fov: 54 },
  noMoney:      { set: 'room', c0: [0.2, 1.6, 2.5], c1: [0.0, 1.5, 2.0], l0: [-0.3, 1.2, -0.5], l1: [-0.3, 1.2, -0.5], fov: 54 },
  traced:       { set: 'law', c0: [0.2, 1.9, 3.4], c1: [0, 2.1, 2.5], l0: [0, 2.15, -2.4], l1: [0, 2.2, -2.4], fov: 56 },
  noLaw:        { set: 'law', c0: [BX + 0.25, 2.15, 1.5], c1: [BX + 0.25, 2.0, 1.2], l0: [BX + 0.25, 1.12, 0.05], l1: [BX + 0.25, 1.12, 0.05], fov: 54 },
  lawRush:      { set: 'law', c0: [BX - 0.2, 2.1, 1.55], c1: [BX + 0.2, 2.0, 1.25], l0: [BX + 0.25, 1.12, 0.05], l1: [BX + 0.25, 1.12, 0.05], fov: 54 },
  walkFree:     { set: 'gov', c0: [0.3, 1.7, 4.6], c1: [0, 1.6, 3.6], l0: [0, 2.1, -2], l1: [0, 2.1, -2], fov: 56 },
  phoneStall:   { set: 'mall', c0: [0.3, 1.7, 5.0], c1: [0.0, 1.65, 4.3], l0: [-0.4, 1.75, -0.5], l1: [-0.4, 1.75, -0.5], fov: 56 },
  regret:       { set: 'mall', c0: [0.55, 1.65, 2.4], c1: [0.45, 1.62, 2.0], l0: [0.3, 1.55, -0.6], l1: [0.3, 1.53, -0.6], fov: 46 },
  question:     { set: 'void', c0: [0, 2.4, 5.8], c1: [0, 2.45, 5.0], l0: [0, 2.35, 0], l1: [0, 2.4, 0], fov: 56 },
  endLoop:      { set: 'void', c0: [0.1, 2.15, 5.7], c1: [0.3, 2.1, 6.4], l0: [0, 2.05, 0], l1: [0, 2.0, 0], fov: 54 },
};
function shotAt(t) {
  const sh = window.SHOTS; let cur = sh[sh.length - 1], idx = sh.length - 1;
  if (t < sh[0].start) return { name: sh[0].shot, p: 0, local: 0, s: sh[0], idx: 0 };
  for (let i = 0; i < sh.length; i++) { const s = sh[i]; if (t >= s.start && t < s.start + s.dur) { cur = s; idx = i; break; } }
  return { name: cur.shot, p: clamp((t - cur.start) / cur.dur), local: t - cur.start, s: cur, idx };
}
const camV = new THREE.Vector3();
function faceCam(m) { m.quaternion.copy(camera.quaternion); }
const RY0 = Math.PI / 2 - (MANILA[0] + 180) / 180 * Math.PI;
// student's screen: green code
{ const c = RSCR.x; c.fillStyle = '#05140a'; c.fillRect(0, 0, 1024, 800); c.font = '500 40px JetBrains Mono, monospace'; c.textBaseline = 'middle';
  ['rem barok -loveletter', 'Set fso = CreateObject(', '  "Scripting.FileSys..")', 'For Each f In folder', '  If ext = "jpg" Then', '    copy me over f', 'Next', 'Set out = Outlook', 'For Each contact...', '  send "ILOVEYOU"'].forEach((l, i) => { c.fillStyle = i % 4 === 0 ? '#5affc8' : '#9aff9a'; c.fillText(l, 40, 60 + i * 72); }); RSCR.t.needsUpdate = true; }
let rscrMode = 'code';
function setRoomScreen(m, k) { if (m === 'dialup') { const c = RSCR.x; const key = 'd' + (k > 0.5); if (rscrMode === key) return; rscrMode = key;
    c.fillStyle = '#0a0a40'; c.fillRect(0, 0, 1024, 800); winFrame(c, 110, 160, 804, 470, 'Dial-up Connection'); c.fillStyle = '#111'; c.font = '700 54px Inter, sans-serif'; c.textAlign = 'center'; c.fillText(k < 0.5 ? 'Dialing...' : 'Enter password:', 512, 330);
    c.fillStyle = '#fff'; c.fillRect(220, 410, 584, 90); c.fillStyle = '#111'; c.fillText(k < 0.5 ? '' : '********', 512, 458); c.textAlign = 'left'; RSCR.t.needsUpdate = true; } }

function render(t) {
  const { name, p, local } = shotAt(t);
  const sh = S[name] || S.hookCrash;
  for (const k in SETS) SETS[k].visible = k === sh.set;
  sky.visible = stars.visible = false; scene.fog = null; scene.background = new THREE.Color(0x000000); redL.intensity = 0; warmL.intensity = 0;
  amb.color.set(0xffffff); amb.intensity = 0.9; key.color.set(0xffffff); key.intensity = 1.5; key.position.set(4, 10, 8);
  const k = ease(p);
  const cpos = lerp3(sh.c0, sh.c1, k), clook = lerp3(sh.l0, sh.l1, k);
  camera.position.set(...cpos); camera.lookAt(...clook); camera.fov = sh.fov ?? 50; camera.updateProjectionMatrix();
  if (sh.roll) camera.rotateZ(sh.roll * (1 - k));
  camera.updateMatrixWorld();
  camV.set(...cpos);

  // ================= VOID =================
  if (sh.set === 'void') {
    scene.background = new THREE.Color(0x12040a); amb.color.set(0xffd0dc); amb.intensity = 0.95; key.intensity = 1.3;
    VLIGHT.intensity = 30 + Math.sin(t * 6) * 6;
    const crtOn = ['hookCrash', 'bugHatch', 'envelopesOut', 'endLoop'].includes(name);
    BIGCRT.visible = crtOn; PILE.visible = name === 'hookBug';
    drawScreen('crash', 0, t);
    BOARD1.g.visible = name === 'counter' || name === 'moneyBurn';
    BOARD2.g.visible = BOARD3.g.visible = name === 'question';
    BUG.g.visible = true; BUG.g.rotation.set(0, 0, 0);
    if (name === 'hookCrash' || name === 'endLoop') { // bug climbing out over the top of the screen
      const u = name === 'endLoop' ? 1 : clamp(0.55 + p * 0.6);
      BUG.g.position.set(0, 1.55 + 0.6 * u, 0.15); poseBug(BUG, t, { expr: 'evil', laugh: 1, pitch: 0.35 * (1 - u), scale: 0.95, walk: t * 5 });
    } else if (name === 'hookBug') { BUG.g.position.set(9, 2.25, 0.35); poseBug(BUG, t, { expr: 'evil', laugh: 1, hop: Math.abs(Math.sin(t * 5)) * 0.12, scale: 0.8 }); }
    else if (name === 'bugHatch') { const u = clamp(p / 0.45); BUG.g.position.set(0, 0, 1.2); poseBug(BUG, t, { expr: u < 1 ? 'happy' : 'evil', laugh: 1, scale: 0.15 + 0.85 * ease(u), hop: Math.sin(clamp(p / 0.45) * Math.PI) * 0.5 }); }
    else if (name === 'envelopesOut') { BUG.g.position.set(0, 0, 0.8); poseBug(BUG, t, { expr: 'evil', laugh: 1, turn: Math.sin(t * 3) * 0.4, hop: Math.abs(Math.sin(t * 6)) * 0.08 }); }
    else if (name === 'counter') { BUG.g.position.set(0.62, 0, 0.9); poseBug(BUG, t, { expr: 'evil', laugh: 1, scale: 0.55, hop: Math.abs(Math.sin(t * 7)) * 0.15, look: -1 }); }
    else if (name === 'moneyBurn') { BUG.g.position.set(-0.62, 0, 0.9); poseBug(BUG, t, { expr: 'evil', laugh: 1, scale: 0.55, turn: 0.3, hop: Math.abs(Math.sin(t * 7)) * 0.1 }); }
    else if (name === 'question') { BUG.g.position.set(0, 0, 0.8); poseBug(BUG, t, { expr: p < 0.5 ? 'evil' : 'shock', tilt: Math.sin(t * 2) * 0.15, scale: 0.85, look: Math.sin(t * 2) }); }
    // envelopes
    VENV.forEach((m, i) => { const s = m.userData.seed; m.visible = false;
      if (name === 'hookCrash' || name === 'endLoop' || name === 'hookBug') { m.visible = true; const a = s * 6.28 + t * (0.6 + s * 0.5); const r = 2.0 + s * 1.6; const cx = name === 'hookBug' ? 9 : 0;
        m.position.set(cx + Math.cos(a) * r, 1.0 + (i % 7) * 0.45 + Math.sin(t + i) * 0.2, -0.8 + Math.sin(a) * r * 0.6); m.rotation.set(t + i, a, 0.3); }
      if (name === 'envelopesOut') { m.visible = true; const u = (t * 0.5 + s) % 1; const a = (i / VENV.length) * Math.PI * 2;
        m.position.set(Math.cos(a) * u * 5, 1.4 + u * 2.5 + Math.sin(a) * u, 0.8 - u * 4); m.rotation.set(u * 6, a, 0); }
      if (name === 'bugHatch' && i === 0) { m.visible = p < 0.5; m.position.set(0, 0.2 + p * 0.3, 1.2); m.scale.setScalar(2.6); m.rotation.set(-0.4, 0, Math.sin(t * 30) * 0.15 * (p > 0.2)); }
      else m.scale.setScalar(1); });
    if (name === 'counter') { const v = p < 0.82 ? lerp(0, 50000000, Math.pow(ease(p / 0.82), 1.6)) : 50000000; drawBoard(BOARD1, 'INFECTED', fmt(v) + (p >= 0.82 ? '+' : ''), 'IN 10 DAYS', '#ff3d7f'); }
    if (name === 'moneyBurn') { const v = p < 0.7 ? lerp(0, 10, ease(p / 0.7)) : 10; drawBoard(BOARD1, 'DAMAGE', p < 0.7 ? '$' + v.toFixed(1) + 'B' : '$10 BILLION', 'AROUND THE\nWORLD', '#ffd23d'); }
    if (name === 'question') { drawTag(BOARD2, 'GENIUS?', '#C6FF3D'); drawTag(BOARD3, 'VILLAIN?', '#ff3d7f'); BOARD2.g.position.set(0, 3.55, -1.2); BOARD3.g.position.set(0, 2.5, -1.2);
      const pu = t * 2.2; BOARD2.g.scale.setScalar(1 + 0.04 * Math.max(0, Math.sin(pu))); BOARD3.g.scale.setScalar(1 + 0.04 * Math.max(0, -Math.sin(pu))); }
    BILLS.forEach((m, i) => { m.visible = name === 'moneyBurn'; if (!m.visible) return; const s = m.userData.seed; const u = (t * 0.3 + s) % 1; const side = i % 3 === 0 ? (i % 2 ? 1 : -1) : 0;
      const x = side ? side * (1.3 + rnd(i) * 0.8) : (rnd(i + 2) - 0.5) * 3; const z = side ? 0.2 + rnd(i) : -1.6 - rnd(i + 5) * 1.5;
      m.position.set(x, 5 - u * 5, z); m.rotation.set(t * 2 + i, t * 1.5 + i, 0); m.material.opacity = 1 - clamp((u - 0.75) * 4); });
    FIRE.forEach((m, i) => { m.visible = name === 'moneyBurn'; if (!m.visible) return; const s = m.userData.seed; const u = (t * 1.4 + s) % 1;
      m.position.set((rnd(i) - 0.5) * 3.4, 0.1 + u * 0.8, -1.8 - rnd(i + 3) * 1.2); m.scale.set(1 - u, 1 + u * 0.5, 1 - u); m.material.opacity = 1 - u; });
    if (name === 'bugHatch') VLIGHT.intensity = 30 + (p > 0.3 && p < 0.5 ? 40 : 0);
  }

  // ================= DESK =================
  if (sh.set === 'desk') {
    scene.background = new THREE.Color(0x9ad4ff); amb.color.set(0xfff4e8); amb.intensity = 1.0; key.color.set(0xfff0d8); key.intensity = 1.4; key.position.set(-3, 8, 6);
    DREDL.intensity = 0;
    const scrMode = { povDesk: 'inbox', povInbox: 'inbox', povSubject: 'subject', attachClose: 'attach', clickPress: 'attach', photosEaten: 'eat', contactsList: 'contacts' }[name] || 'inbox';
    const sk = name === 'povDesk' ? p * 0.5 : name === 'povInbox' ? 0.3 + p * 0.7 : name === 'clickPress' ? (p < 0.45 ? 0.7 : 1) : p;
    drawScreen(scrMode, sk, t);
    YOU.g.position.set(-0.3, -0.25, -0.6); YOU.g.rotation.y = 0.5;
    pose(YOU, { t, expr: 'happy', armR: [-1.2 + Math.sin(t * 14) * 0.08, 0.25], armL: [-1.15 + Math.cos(t * 13) * 0.08, -0.2], turn: 0.25, nod: 0.12, talk: 0.2 });
    HAND.visible = BMOUSE.visible = name === 'clickPress';
    if (name === 'clickPress') { const press = p > 0.38 && p < 0.5 ? 1 : 0; BMOUSE.position.set(IX + 0.3, 0.7, 0.6); HAND.position.set(IX + 0.3, 0.86 - press * 0.035 - (1 - ease(p / 0.3)) * 0.15, 0.62);
      if (p > 0.45) { drawScreen('crash', 0, t); DREDL.intensity = 6 + Math.sin(t * 20) * 2; } }
  }

  // ================= GLOBE =================
  if (sh.set === 'globe') {
    scene.background = new THREE.Color(0x02030a); stars.visible = true; amb.intensity = 1.0;
    const u = 0.04 + p * 0.96; drawGlobe(u);
    EARTH.rotation.set(0.28, RY0 + ease(p) * 2.4, 0);
    ARCS.forEach(a => { const f = clamp((u * Math.PI * 1.05 - a.d * 0.6) / (a.d * 0.4 + 0.2)); a.m.geometry.setDrawRange(0, Math.floor(f * a.n / 6) * 6); a.pin.visible = f >= 1; });
    GENV.forEach((m, i) => { const s = m.userData.seed; const uu = (t * 0.25 + s) % 1; const a = s * 6.28 + t * 0.3; m.position.set(Math.cos(a) * (2.6 + uu), Math.sin(a * 1.3) * 1.6, Math.sin(a) * (2.6 + uu) * 0.5 - 0.5); m.rotation.set(t + i, a, 0); m.scale.setScalar(0.7); });
  }

  // ================= OFFICE =================
  if (sh.set === 'office') {
    scene.background = new THREE.Color(0x10141c); amb.color.set(0xe8f0ff); amb.intensity = 1.0; key.intensity = 1.2;
    redL.position.set(0, 3.5, -3); redL.intensity = name === 'officeFloor' ? clamp(p * 2) * (18 + Math.sin(t * 9) * 6) : 0;
    WORKERS.forEach((w, i) => { const tInf = (2 - w.r) * 0.24 + w.cI * 0.07 + 0.05; const inf = name === 'officeFloor' && p > tInf; const u = name === 'officeFloor' ? clamp((p - tInf) / 0.12) : 0;
      w.glow.material.color.set(inf ? 0xff2a40 : 0x5aa0ff); w.err.visible = inf; w.err.position.y = 1.45 + u * 0.25 + (inf ? Math.sin(t * 8 + i) * 0.03 : 0); w.err.scale.setScalar(0.3 + 0.7 * ease(u));
      w.b.g.position.y = -0.25 + 0.2 * ease(u);
      pose(w.b, inf ? { t: t + i, expr: 'shock', armL: [-2.7, -0.5], armR: [-2.7, 0.5], bob: Math.abs(Math.sin(t * 10 + i)) * 0.04, talk: 1 } : { t: t + i, expr: 'focus', armR: [-1.2 + Math.sin(t * 14 + i) * 0.08, 0.25], armL: [-1.15 + Math.cos(t * 13 + i) * 0.08, -0.2], turn: 0.3, blinkOff: i }); });
    // server corner
    const yank = name === 'emailDown' ? clamp((p - 0.42) / 0.1) : 0; const dark = name === 'emailDown' && p > 0.5;
    ITGUY.g.position.set(0.15, 0, -0.75); ITGUY.g.rotation.y = 0.6;
    pose(ITGUY, { t, expr: yank > 0 ? 'angry' : 'worry', armR: [-1.6 + yank * 0.6, 0.55 - yank * 0.2], armL: [-1.4 + yank * 0.5, 0.1], lean: -0.15 * yank, sweat: true, talk: yank > 0 ? 0.6 : 0 });
    const plugIn = V3(0.7, 1.2, -1.42), plugOut = V3(0.45, 1.0, -0.6); const pp = plugIn.clone().lerp(plugOut, ease(yank)); PLUG.position.copy(pp);
    { const R = V3(-0.2, 2.0, -0.9); const mid = pp.clone().add(R).multiplyScalar(0.5); CABLE.position.copy(mid); CABLE.scale.set(1, pp.distanceTo(R) / 1.4, 1); CABLE.lookAt(R.clone().add(V3(SX, 0, 0))); CABLE.rotateX(Math.PI / 2); }
    RLEDS.forEach((m, i) => m.material.color.set(dark ? 0x202020 : (Math.sin(t * 9 + i * 1.7) > 0 ? 0x40ff60 : 0x1a6a2a)));
    SPARKS.forEach((m, i) => { const su = name === 'emailDown' ? (p - 0.45) / 0.2 : -1; m.visible = su > 0 && su < 1; if (m.visible) { const a = i * 0.45; m.position.set(0.7 + Math.cos(a) * su * 0.5, 1.2 + Math.sin(a * 1.7) * su * 0.4 - su * su * 0.3, -1.4 + su * 0.3); } });
    drawSign(SRVBOARD, 'EMAIL', dark ? 'SHUT DOWN' : 'ONLINE', dark ? '#ff3b30' : '#5aff8a'); SRVBOARD.g.position.set(-0.1, 2.7, -1.45);
    if (name === 'emailDown') { redL.position.set(SX, 3, 0); redL.intensity = dark ? 12 + Math.sin(t * 9) * 4 : 0; }
  }

  // ================= GOV =================
  if (sh.set === 'gov') {
    const free = name === 'walkFree';
    scene.background = new THREE.Color(free ? 0x8ad0ff : 0x9ab8d8); amb.intensity = 1.0; key.intensity = 1.5; key.color.set(free ? 0xfff0d0 : 0xffffff);
    PALMS.forEach(g => g.visible = free); TREES.forEach(g => g.visible = !free);
    GWINS.forEach((w, i) => { w.material.opacity = name === 'govBuilding' ? clamp((p - 0.15 - i * 0.06) * 4) * (0.7 + 0.3 * Math.sin(t * 10 + i)) : 0; });
    GENV2.forEach((m, i) => { m.visible = name === 'govBuilding'; if (!m.visible) return; const s = m.userData.seed; const u = (t * 0.45 + s) % 1; const tx = -3 + (i % 7) * 1.0;
      m.position.set(lerp(tx + (rnd(i) - 0.5) * 10, tx, u), lerp(8 + rnd(i + 1) * 3, 2.6, u), lerp(4 + rnd(i + 2) * 4, -6, u)); m.rotation.set(u * 5 + i, i, 0.3); m.scale.setScalar(1.4); });
    GBOARD.g.visible = free; FREE.g.visible = free; PRESS.forEach(b => b.g.visible = free);
    redL.position.set(0, 4, -3); redL.intensity = name === 'govBuilding' ? clamp(p * 2) * 10 : 0;
    FLASHG.intensity = 0;
    if (free) { drawSign(GBOARD, 'CHARGES', 'DROPPED', '#C6FF3D'); GBOARD.g.position.set(0, 3.55, -3.6);
      const z = lerp(-3.2, -1.0, ease(p)); FREE.g.position.set(0, 0.04, z); FREE.g.rotation.y = 0; pose(FREE, { t, expr: 'calm', walk: t * 6, nod: 0.15 });
      PRESS.forEach((b, i) => { const x = [-1.5, 1.5, -1.9, 1.9, -1.1][i], zz = [-0.6, -0.8, -2.0, -2.2, 0.4][i]; b.g.position.set(x, 0.04, zz); b.g.rotation.y = x < 0 ? 0.9 : -0.9;
        if (Math.hypot(cpos[0] - x, cpos[2] - zz) < 2) b.g.visible = false;
        pose(b, { t: t + i, expr: 'focus', armR: [-1.45, 0.2], armL: [-0.5, -0.2], talk: 0.5 + 0.5 * Math.sin(t * 12 + i), blinkOff: i }); const on = Math.sin(t * (13 + i * 3) + i) > 0.8; b.flash.visible = on; if (on) FLASHG.intensity = 4; }); }
  }

  // ================= MANILA =================
  if (sh.set === 'manila') {
    scene.background = new THREE.Color(0x0c0a1e); stars.visible = true; amb.color.set(0xb0a8e0); amb.intensity = 1.1; key.intensity = 0.7; key.color.set(0xa0b0ff);
    warmL.position.set(0.8, 4.4, -2.8); warmL.intensity = 12;
    JEEP.position.set(-8 + ((t * 2.2) % 18), 0, 0.9);
    MOTO.position.set(8 - ((t * 3.5) % 18), 0, 0.1); MOTO.rotation.y = Math.PI; pose(MOTO.rider, { t, expr: 'focus', armL: [-1.4, -0.1], armR: [-1.4, 0.1] });
    WALKERS.forEach((b, i) => { const dir = i % 2 ? 1 : -1; const x = -6 + ((t * 0.9 * dir + i * 2.3) % 12 + 12) % 12; b.g.position.set(x, 0.15, -2.2 - (i % 3) * 0.35); b.g.rotation.y = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      b.g.visible = Math.hypot(cpos[0] - x, cpos[2] - b.g.position.z) > 2; pose(b, { t: t + i, expr: 'calm', walk: t * 6 + i, blinkOff: i }); });
    LIGHTS.forEach((m, i) => m.scale.setScalar(0.8 + 0.4 * Math.max(0, Math.sin(t * 3 + i))));
    AWIN.material.color.set(Math.sin(t * 20) > 0.7 ? 0xd8e8ff : 0xffd27a);
  }

  // ================= ROOM + COLLEGE =================
  if (sh.set === 'room') {
    scene.background = new THREE.Color(0x0a0a18); amb.color.set(0xc8c0ff); amb.intensity = 1.0; key.intensity = 0.9; key.color.set(0xc0c8ff);
    warmL.position.set(-0.6, 1.8, 0.6); warmL.intensity = 8;
    BLADES.rotation.z = t * 14; FAN.rotation.y = -0.6 + Math.sin(t * 0.8) * 0.4;
    if (name === 'dialup') setRoomScreen('dialup', p); else if (rscrMode !== 'code') { rscrMode = 'code'; const c = RSCR.x; c.fillStyle = '#05140a'; c.fillRect(0, 0, 1024, 800); c.font = '500 40px JetBrains Mono, monospace'; c.textBaseline = 'middle'; c.textAlign = 'left';
      ['rem barok -loveletter', 'Set fso = CreateObject(', '  "Scripting.FileSys..")', 'For Each f In folder', '  If ext = "jpg" Then', '    copy me over f', 'Next', 'Set out = Outlook', 'For Each contact...', '  send "ILOVEYOU"'].forEach((l, i) => { c.fillStyle = i % 4 === 0 ? '#5affc8' : '#9aff9a'; c.fillText(l, 40, 60 + i * 72); }); RSCR.t.needsUpdate = true; }
    MLEDS.forEach((m, i) => m.material.color.set(Math.sin(t * (11 + i * 3) + i) > 0.2 ? 0x40ff60 : 0x103a18));
    STU.g.position.set(-0.2, -0.25, -0.6); STU.g.rotation.y = 0.2; STU.g.visible = name !== 'dialup';
    const broke = name === 'noMoney';
    if (broke) { STU.g.rotation.y = 0.15; pose(STU, { t, expr: p > 0.35 ? 'sad' : 'worry', armR: [-1.5, 0.35], armL: [-1.5, -0.35], nod: 0.3, turn: -0.1 }); }
    else pose(STU, { t, expr: name === 'dialup' ? 'focus' : 'focus', armR: [-1.2 + Math.sin(t * 15) * 0.09, 0.25], armL: [-1.15 + Math.cos(t * 14) * 0.09, -0.2], turn: 0.2, nod: 0.12 });
    WALLET.visible = broke; MOTH.visible = broke && p > 0.35;
    if (broke) { WALLET.scale.setScalar(1.8); WALLET.position.set(-0.78, 0.86, 0.15); WALLET.rotation.set(-1.1, 0.15, 0); WALLET.lA.rotation.z = 0; WALLET.children[0].rotation.y = 0;
      const op = ease(clamp(p / 0.3)); WALLET.lA.position.set(-0.115 * Math.cos(op * 1.3), 0.115 * Math.sin(op * 1.3) * 0, 0); WALLET.lA.rotation.z = -op * 1.3;
      const mu = clamp((p - 0.35) / 0.65); MOTH.position.set(-0.78 + Math.sin(t * 5) * 0.15 * mu, 1.2 + mu * 0.9, 0.05 + mu * 0.3); MOTH.children.forEach((w, i) => w.rotation.y = (i ? 1 : -1) * Math.abs(Math.sin(t * 25)) * 1.1); faceCam(MOTH); }
    CARD.visible = name === 'dialup'; CARD.position.set(-0.28, 0.815, 0.25); CARD.rotation.set(-Math.PI / 2, 0, 0.35);
    // college
    drawPaper(name === 'rejectStamp' && p > 0.42 ? 'rej' : 'plain');
    TEACH.g.position.set(CX - CX + 0, -0.25, -0.75); TEACH.g.rotation.y = 0;
    pose(TEACH, { t, expr: name === 'thesisDesk' ? (p > 0.4 ? 'angry' : 'focus') : 'angry', armR: [-1.3, 0.2], armL: [-1.25, -0.2], nod: 0.35, talk: name === 'thesisDesk' && p > 0.5 ? 0.6 + 0.4 * Math.sin(t * 14) : 0 });
    const sp = name === 'rejectStamp' ? p : 0; const down = sp < 0.3 ? 0.6 - ease(sp / 0.3) * 0.0 : sp < 0.42 ? lerp(0.6, 0, ease((sp - 0.3) / 0.12)) : sp < 0.48 ? 0 : lerp(0, 1.4, ease((sp - 0.48) / 0.14));
    STAMP.visible = name === 'rejectStamp'; TEACH.g.visible = name !== 'rejectStamp'; STAMP.position.set(0.02, 0.81 + down, 0.15 + (sp > 0.55 ? (sp - 0.55) * 0.8 : 0)); STAMP.rotation.y = -0.32;
  }

  // ================= LAW =================
  if (sh.set === 'law') {
    scene.background = new THREE.Color(0x0e0c0a); amb.color.set(0xffe8d0); amb.intensity = 1.0; key.intensity = 1.2; key.color.set(0xffe8c8);
    drawMap(name === 'traced' ? clamp(p * 1.25) : 1);
    COPS.forEach((b, i) => { const sx = i ? 1 : -1; b.g.position.set(sx * 1.05, 0, -1.6); b.g.rotation.y = -sx * 0.7;
      pose(b, { t: t + i, expr: p > 0.75 ? 'shock' : 'focus', armR: i ? [-0.3, 0.2] : [-1.7 - (p > 0.75 ? 0.4 : 0), 0.6], armL: i ? [-1.7, -0.6] : [-0.3, -0.2], turn: -sx * 0.3, talk: 0.5 + 0.5 * Math.sin(t * 11 + i), blinkOff: i }); });
    if (name === 'noLaw') drawBook('empty', p); else drawBook('new', name === 'lawRush' ? p : 0);
    PEN.visible = name === 'lawRush' && p < 0.78; GAVEL.visible = name === 'lawRush' && p > 0.7;
    if (PEN.visible) { const n = p / 0.78; PEN.position.set(0.25 - 0.15 + Math.sin(n * 40) * 0.08 + (n * 4 % 1) * 0.2, 1.25 + 0.05 * Math.abs(Math.sin(n * 60)), 0.12 - n * 0.2); PEN.rotation.set(0.5, 0, -0.4); }
    if (GAVEL.visible) { const g = clamp((p - 0.7) / 0.12); GAVEL.position.set(-0.35, 1.2, 0.15); GAVEL.rotation.z = lerp(-0.9, 0.35, g) - (g >= 1 ? 0 : 0); }
  }

  // ================= MALL =================
  if (sh.set === 'mall') {
    scene.background = new THREE.Color(0xe8e0d0); amb.color.set(0xffffff); amb.intensity = 1.05; key.intensity = 1.3;
    STALL.position.set(0.3, 0, -0.2);
    OLD.g.position.set(0.3, 0.08, -0.85); OLD.g.rotation.y = 0;
    const reg = name === 'regret';
    const lookUp = name === 'phoneStall' && p > 0.6;
    pose(OLD, { t, expr: reg ? 'sad' : lookUp ? 'worry' : 'focus', armR: [-1.15 + (lookUp || reg ? 0 : Math.sin(t * 9) * 0.1), 0.3], armL: [-1.1, -0.25], nod: reg ? 0.4 - 0.1 * Math.sin(t * 1.5) : lookUp ? 0.0 : 0.45, turn: lookUp ? -0.45 : reg ? -0.15 : 0, talk: reg ? 0.3 + 0.3 * Math.sin(t * 9) : 0 });
    RPHONE.position.set(0.3, 1.075, -0.05); DRIVER.position.set(0.45, 1.09, 0.0); DRIVER.rotation.set(0, 0, 1.2 + Math.sin(t * 9) * 0.1);
    const ru = name === 'phoneStall' ? ease(clamp(p / 0.6)) : 1;
    REP.g.position.set(lerp(-3.2, -1.15, ru), 0, 0.55); REP.g.rotation.y = ru < 1 ? Math.PI / 2 : 0.7; REP.g.visible = name === 'phoneStall';
    pose(REP, { t, expr: 'calm', walk: ru < 1 ? t * 6 : null, armL: [-1.2, -0.1], talk: ru >= 1 ? 0.5 + 0.5 * Math.sin(t * 12) : 0 });
    SHOPPERS.forEach((b, i) => { const dir = i % 2 ? 1 : -1; const x = -6 + ((t * 0.8 * dir + i * 3) % 12 + 12) % 12; b.g.position.set(x, 0, 2.2 + (i % 2) * 0.6); b.g.rotation.y = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      b.g.visible = name === 'phoneStall' && Math.hypot(cpos[0] - x, cpos[2] - b.g.position.z) > 2.2 && Math.abs(x) > 0.6; pose(b, { t: t + i, expr: 'calm', walk: t * 6 + i, blinkOff: i }); });
  }

  // ----- camera shake / handheld -----
  const shakeAmt = (['hookCrash', 'clickPress', 'bugHatch', 'emailDown', 'rejectStamp', 'lawRush'].includes(name) && p > 0.35 && p < 0.6) ? 0.016 : 0.003;
  camera.position.x += Math.sin(t * 1.7) * 0.01 + Math.sin(t * 37) * shakeAmt; camera.position.y += Math.sin(t * 2.3 + 1) * 0.01 + Math.cos(t * 41) * shakeAmt;
  renderer.render(scene, camera);
}
window.FILM = { render };
scrKey = ''; gtKey = -1; mapKey = -1; bookKey = ''; papKey = '';
window.FILM_READY = true;
