// ---------- shots ----------
const LCX = 9, PCX = 10;
const S = {
  hookBroken:  { set: 'void', c0: [0, 2.35, 3.9], c1: [0.3, 2.2, 3.2], l0: [0, 2.55, 0], l1: [0, 2.45, 0], fov: 50 },
  hookPlug:    { set: 'hq', c0: [PCX + 0.2, 1.8, 3.6], c1: [PCX + 0.3, 1.65, 3.0], l0: [PCX + 0.2, 1.55, -1], l1: [PCX + 0.25, 1.45, -1], fov: 62 },
  labWide:     { set: 'lab', c0: [3.2, 4.6, 7.6], c1: [1.4, 2.7, 6.2], l0: [0, 2.2, -1], l1: [0, 2.2, -1.5], fov: 54 },
  launchBtn:   { set: 'lab', c0: [LCX + 0.7, 1.75, 2.9], c1: [LCX + 0.3, 1.6, 2.3], l0: [LCX + 0.25, 1.6, -0.6], l1: [LCX + 0.25, 1.65, -0.6], fov: 56 },
  tayBorn:     { set: 'lab', c0: [0.4, 1.5, 4.0], c1: [0, 2.0, 3.1], l0: [0, 2.0, -1.2], l1: [0, 2.15, -1.2], fov: 54 },
  chatStream:  { set: 'void', c0: [-1.6, 1.4, 5.4], c1: [0.4, 2.2, 4.5], l0: [0, 2.3, 0], l1: [0, 2.4, 0], fov: 52 },
  tayGrow:     { set: 'void', c0: [0, 2.2, 3.8], c1: [0, 2.8, 5.0], l0: [0, 2.6, 0], l1: [0, 2.95, 0], fov: 52 },
  sweetTweet:  { set: 'plaza', c0: [0, 2.0, 3.0], c1: [0, 3.9, 0.6], l0: [0, 3.4, -5], l1: [0, 4.6, -5], fov: 52 },
  plazaHappy:  { set: 'plaza', c0: [1.8, 1.9, 6.0], c1: [0.5, 1.9, 5.0], l0: [0, 1.45, 0.3], l1: [0, 1.5, 0.3], fov: 54 },
  weakSpot:    { set: 'void', c0: [1.3, 3.3, 3.9], c1: [0.6, 3.2, 3.3], l0: [0, 2.9, 0], l1: [0, 2.95, 0], fov: 54 },
  learnFunnel: { set: 'void', c0: [0, 2.9, 5.4], c1: [0, 3.2, 4.6], l0: [0, 3.1, 0], l1: [0, 3.2, 0], fov: 54 },
  trollCave:   { set: 'cave', c0: [-1.8, 1.7, 3.9], c1: [0.5, 1.8, 3.3], l0: [0, 1.35, -0.6], l1: [0, 1.4, -0.6], fov: 56 },
  forumPost:   { set: 'cave', c0: [0.3, 2.2, 2.6], c1: [0, 2.75, 1.0], l0: [0, 2.5, -2.8], l1: [0, 2.75, -2.8], fov: 50 },
  repeatA:     { set: 'void', c0: [0.4, 2.8, 5.3], c1: [0, 2.9, 4.7], l0: [0, 3.05, 0], l1: [0, 3.1, 0], fov: 54 },
  repeatB:     { set: 'void', c0: [-0.3, 2.9, 4.8], c1: [0, 2.9, 4.3], l0: [0, 3.05, 0], l1: [0, 3.05, 0], fov: 54 },
  turnRed:     { set: 'void', c0: [-2.6, 2.3, 3.4], c1: [2.1, 2.4, 3.7], l0: [0, 2.3, 0], l1: [0, 2.3, 0], fov: 52 },
  plazaShock:  { set: 'plaza', c0: [-1.3, 1.8, 4.3], c1: [-0.3, 1.65, 3.5], l0: [0, 1.4, 0.3], l1: [0, 1.4, 0.3], fov: 54 },
  billboardRed:{ set: 'plaza', c0: [0.5, 1.1, -0.6], c1: [-0.3, 1.4, -1.4], l0: [0, 4.4, -5], l1: [0, 4.7, -5], fov: 54 },
  counter:     { set: 'void', c0: [0, 2.9, 5.8], c1: [0, 2.85, 5.0], l0: [0, 2.95, 0], l1: [0, 2.95, 0], fov: 52 },
  flood:       { set: 'void', c0: [0, 1.6, 4.6], c1: [0, 6.8, 7.2], l0: [0, 2.2, 0], l1: [0, 1.6, 0], fov: 54 },
  panicRoom:   { set: 'hq', c0: [0.8, 1.9, 6.6], c1: [0.2, 2.1, 5.5], l0: [0, 2.3, -2], l1: [0, 2.35, -2], fov: 52 },
  plugPull:    { set: 'hq', c0: [PCX + 0.35, 1.55, 1.9], c1: [PCX + 0.5, 1.45, 1.6], l0: [PCX + 0.75, 1.2, -1.0], l1: [PCX + 0.8, 1.15, -1.0], fov: 58 },
  lastWords:   { set: 'hq', c0: [0, 2.3, 4.6], c1: [0, 2.15, 3.8], l0: [0, 2.45, -1], l1: [0, 2.4, -1], fov: 54 },
  sorryBoard:  { set: 'hq', c0: [0.4, 3.3, 1.6], c1: [0, 3.3, 0.7], l0: [0, 3.3, -4.9], l1: [0, 3.3, -4.9], fov: 54 },
  engineersSad:{ set: 'lab', c0: [0, 2.3, 6.2], c1: [0, 2.15, 5.3], l0: [0, 1.95, 0], l1: [0, 1.95, 0], fov: 54 },
  twist:       { set: 'china', c0: [0, 12, 7], c1: [0, 3.2, 5.6], l0: [0, 1.5, -9], l1: [0, 2.5, -3], fov: 54 },
  chinaStreet: { set: 'china', c0: [1.3, 1.7, 4.0], c1: [0.4, 1.95, 3.2], l0: [0, 1.9, -1], l1: [0, 1.95, -1], fov: 56 },
  chinaCount:  { set: 'china', c0: [0, 2.9, 5.1], c1: [0, 3.0, 4.3], l0: [0, 3.0, -1], l1: [0, 3.05, -1], fov: 54 },
  wakeUp:      { set: 'lab', c0: [0.5, 2.3, 3.7], c1: [0, 2.1, 2.9], l0: [0, 1.75, -1.2], l1: [0, 1.85, -1.2], fov: 54 },
  spam:        { set: 'void', c0: [0, 2.3, 4.9], c1: [0.6, 2.5, 4.1], l0: [0, 2.5, 0], l1: [0, 2.5, 0], fov: 54 },
  spamPlaza:   { set: 'plaza', c0: [0, 2.2, 5.4], c1: [0, 2.6, 4.4], l0: [0, 2.6, -2], l1: [0, 2.9, -2], fov: 54 },
  question:    { set: 'void', c0: [0, 2.85, 5.6], c1: [0, 2.85, 4.9], l0: [0, 2.95, 0], l1: [0, 2.95, 0], fov: 52 },
  endLoop:     { set: 'void', c0: [0.4, 2.6, 5.0], c1: [0, 2.35, 3.9], l0: [0, 2.7, 0], l1: [0, 2.55, 0], fov: 50 },
};
function shotAt(t) {
  const sh = window.SHOTS; let cur = sh[sh.length - 1], idx = sh.length - 1;
  if (t < sh[0].start) return { name: sh[0].shot, p: 0, local: 0, s: sh[0], idx: 0 };
  for (let i = 0; i < sh.length; i++) { const s = sh[i]; if (t >= s.start && t < s.start + s.dur) { cur = s; idx = i; break; } }
  return { name: cur.shot, p: clamp((t - cur.start) / cur.dur), local: t - cur.start, s: cur, idx };
}
const camV = new THREE.Vector3();
function faceCam(m) { m.quaternion.copy(camera.quaternion); }

function render(t) {
  const { name, p, local } = shotAt(t);
  const sh = S[name] || S.hookBroken;
  for (const k in SETS) SETS[k].visible = k === sh.set;
  sky.visible = stars.visible = false; scene.fog = null; scene.background = new THREE.Color(0x000000); redL.intensity = 0; warmL.intensity = 0;
  amb.color.set(0xffffff); amb.intensity = 0.85; key.color.set(0xffffff); key.intensity = 1.5; key.position.set(4, 10, 8);
  const k = ease(p);
  const cpos = lerp3(sh.c0, sh.c1, k), clook = lerp3(sh.l0, sh.l1, k);
  camera.position.set(...cpos); camera.lookAt(...clook); camera.fov = sh.fov ?? 50; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  camV.set(...cpos);
  TAY.g.visible = true; TAY.g.scale.setScalar(1); FUNNEL.visible = false; TAY.glow.color.set(0x7df9ff); TAY.glow.intensity = 1.0; TAY.ball.children[0].material.color.set(0xff7ac8);
  let face = 'happy';

  // ================= VOID =================
  if (sh.set === 'void') {
    VOID.add(TAY.g);
    scene.background = new THREE.Color(0x0b0a24); amb.color.set(0xd8d0ff); amb.intensity = 0.9; key.intensity = 1.3;
    let ty = 2.0; const red = ['hookBroken', 'endLoop', 'counter', 'flood'].includes(name) || (name === 'turnRed' && p > 0.38);
    if (['repeatA', 'repeatB', 'question'].includes(name)) ty = 1.65; if (name === 'counter') ty = 1.2;
    TAY.g.position.set(0, ty, 0);
    poseBot(TAY, t, { tilt: red ? Math.sin(t * 30) * 0.05 : 0, handsUp: name === 'tayGrow' && p > 0.5, wave: name === 'chatStream' });
    if (name === 'tayGrow') TAY.g.scale.setScalar(1 + 0.25 * ease(p));
    face = red ? 'red' : { chatStream: 'talk', tayGrow: 'smart', weakSpot: 'curious', learnFunnel: 'talk', repeatA: 'curious', repeatB: 'glitch', turnRed: 'happy', spam: 'spiral', question: 'sad' }[name] || 'happy';
    if (name === 'repeatB' && p < 0.25) face = 'talk';
    if (name === 'hookBroken' && local < 0.03) face = 'red';
    if (red || face === 'glitch') { TAY.glow.color.set(0xff3b30); TAY.ball.children[0].material.color.set(0xff3b30); TAY.glow.intensity = 1.6 + Math.sin(t * 20) * 0.4; }
    if (name === 'spam') { TAY.glow.color.set(0xffd23d); }
    FUNNEL.visible = ['weakSpot', 'learnFunnel'].includes(name);
    WRING.visible = name === 'weakSpot'; WRING.scale.setScalar(1 + 0.12 * Math.sin(t * 10)); WRING.rotation.x = Math.PI / 2;
    WEAK.visible = name === 'weakSpot'; WEAK.position.set(0, 4.25, 0.3); WEAK.scale.setScalar(Math.max(0.01, ease((p - 0.15) * 4)) * (1 + 0.04 * Math.sin(t * 9)));
    LEARN.visible = name === 'learnFunnel'; LEARN.position.set(0, 4.75, 0.4); LEARN.scale.setScalar(Math.max(0.01, ease((p - 0.1) * 4)));
    SMART.visible = name === 'tayGrow'; SMART.position.set(0, 3.95 + 0.25 * ease(p), 0.2); drawSmart(clamp(0.1 + p * 0.95));
    RA.visible = ['repeatA', 'repeatB'].includes(name); RB.visible = name === 'repeatB' && p > 0.25;
    RA.position.set(-0.25, 4.45, 0.2); RA.scale.setScalar(name === 'repeatA' ? Math.max(0.01, ease(p * 4)) : 1);
    RB.position.set(0.25, 3.45, 0.4); RB.scale.setScalar(Math.max(0.01, ease((p - 0.25) * 5)) * (1 + 0.03 * Math.sin(t * 25)));
    VBOARD.visible = name === 'counter'; VBOARD.position.set(0, 3.55, 0.3);
    if (name === 'counter') { const n = Math.round(lerp(0, 95000, ease(p / 0.75))); drawCB('TWEETS', p > 0.75 ? '95,000+' : fmt(n), 'IN 16 HOURS', '#ff3b30'); }
    QA.visible = QB.visible = name === 'question';
    if (name === 'question') { QA.position.set(0, 4.3, 0.3); QB.position.set(0, 3.55, 0.3); QA.scale.setScalar(Math.max(0.01, ease(p * 3)) * (1 + 0.03 * Math.sin(t * 7))); QB.scale.setScalar(Math.max(0.01, ease(p * 3 - 0.6)) * (1 + 0.03 * Math.sin(t * 7 + 2))); }
    // bubbles
    VBUB.forEach((m, i) => { const s = m.userData.seed; m.visible = true; m.scale.setScalar(1);
      let kind = 'sweet';
      if (red) kind = 'toxic'; if (name === 'turnRed') kind = p > 0.38 + s * 0.5 ? 'toxic' : 'sweet'; if (name === 'spam') kind = 'spam'; if (name === 'learnFunnel') kind = i % 3 ? 'gray' : 'sweet';
      const arr = BM[kind]; m.material = arr[i % arr.length];
      if (name === 'chatStream' || name === 'learnFunnel' || name === 'tayGrow') { // stream INTO Tay
        const u = (t * 0.45 + s) % 1; const sx = (rnd(i + 1) - 0.5) * 5, sy = name === 'learnFunnel' ? 7.5 : 0.8 + rnd(i + 2) * 4.5, sz = name === 'learnFunnel' ? -0.8 : -9 - rnd(i + 3) * 4;
        const tgt = name === 'learnFunnel' ? [0, 3.4, -0.3] : [0, 2.2, -0.5];
        m.position.set(lerp(sx, tgt[0], u), lerp(sy, tgt[1], u), lerp(sz, tgt[2], u)); m.scale.setScalar(Math.max(0.01, (1 - u * 0.8) * (name === 'learnFunnel' ? 0.75 : 1)));
      } else if (name === 'flood' || name === 'counter' || name === 'spam') { // burst OUT of Tay, kept out of the lens
        const u = (t * (name === 'spam' ? 0.35 : 0.55) + s) % 1; const a = (i / VBUB.length) * Math.PI * 2 + s;
        const r = 0.8 + u * (name === 'flood' ? 7 : 4); m.position.set(Math.cos(a) * r, ty + 0.2 + Math.sin(a) * r * 0.85, -0.6 - u * 2.5); m.scale.setScalar(0.5 + u * 0.6);
        if (name === 'counter' && Math.abs(m.position.x) < 1.1 && m.position.y > 2.4) m.position.z = -1.5; // behind the counter board
      } else if (['repeatA', 'repeatB', 'question', 'weakSpot'].includes(name)) { m.visible = i < 10; const a = (i / 10) * Math.PI * 2 + t * 0.2; m.position.set(Math.cos(a) * 3.2, 1.5 + (i % 4) * 1.2, -3.5 + Math.sin(a)); m.scale.setScalar(0.8); m.material = BM[name === 'repeatB' || name === 'question' ? 'toxic' : 'sweet'][i % 4];
      } else { // orbit behind/around Tay
        const a = (i / VBUB.length) * Math.PI * 2 + t * (red ? 0.9 : 0.3); const R = 1.7 + s * 1.6;
        m.position.set(Math.cos(a) * R, ty + 0.2 + Math.sin(a * 2 + s * 6) * 1.5, -0.5 - Math.abs(Math.sin(a)) * R * 0.8 - 0.4);
        if (red) m.position.x += Math.sin(t * 50 + i) * 0.03; }
      faceCam(m); });
    VLIGHT.color.set(red || name === 'question' ? 0xff3b30 : name === 'spam' ? 0xffd23d : 0xb47aff); VLIGHT.intensity = 1.6 + (red ? Math.sin(t * 9) * 0.6 : 0);
  }

  // ================= LAB =================
  if (sh.set === 'lab') {
    LAB.add(TAY.g);
    const night = name === 'wakeUp', sad = name === 'engineersSad';
    scene.background = new THREE.Color(night ? 0x05060c : 0x9fc0dc); amb.color.set(night ? 0x6070b0 : 0xffffff); amb.intensity = night ? 0.45 : sad ? 0.6 : 0.95; key.intensity = night ? 0.3 : sad ? 0.9 : 1.4;
    LABL.intensity = night ? 0 : 0.9;
    drawLScr(night ? 'night' : sad ? 'sorry' : 'launch', night ? (p > 0.45 ? 1 : 0) : name === 'labWide' ? p * 0.85 : 1);
    BEAM.visible = name === 'labWide' || name === 'tayBorn'; BEAM.material.opacity = name === 'tayBorn' ? 0.25 * (1 - ease((p - 0.3) * 2)) + 0.05 : 0.12 + 0.05 * Math.sin(t * 6);
    PEDRING.material.color.set(night ? (p > 0.45 ? 0xffd23d : 0x223040) : sad ? 0x3a3a48 : 0x7df9ff);
    TAY.g.visible = name === 'tayBorn' || night;
    if (name === 'tayBorn') { const pop = ease((p - 0.15) * 3.5); TAY.g.scale.setScalar(Math.max(0.01, pop * (1 + 0.12 * Math.sin(clamp((p - 0.15) * 3.5) * Math.PI)))); TAY.g.position.set(0, 1.75, -1.2); poseBot(TAY, t, { wave: p > 0.45 }); face = p > 0.45 ? 'talk' : 'happy'; }
    if (night) { const on = p > 0.45; const fl = on && p < 0.6 ? (Math.sin(t * 60) > 0) : on; TAY.g.position.set(0, on ? lerp(0.9, 1.7, ease((p - 0.45) * 3)) : 0.95, -1.2); poseBot(TAY, t, { tilt: on ? Math.sin(t * 6) * 0.15 : 0.25 }); face = fl ? 'spiral' : 'off'; TAY.glow.intensity = fl ? 1.2 : 0; TAY.glow.color.set(0xffd23d); }
    // engineers
    const spots = name === 'engineersSad' ? [[-1.0, 0.2, 0.1], [1.0, 0.2, -0.1], [0, -0.5, 0]] : name === 'tayBorn' ? [[-1.5, 0.6, 0.5], [1.5, 0.6, -0.5], [-0.9, -2.6, 0.3]] : [[-2.2, 0.5, 0.45], [2.2, 0.5, -0.45], [-0.8, 2.0, 0.2]];
    ENG.forEach((b, i) => { b.g.visible = !night; const s = spots[i]; b.g.position.set(s[0], 0, s[1]); b.g.rotation.y = s[2];
      if (sad) pose(b, { t: t + i, expr: 'sad', nod: 0.35, armL: [-0.1, -0.05], armR: [-0.1, 0.05], blinkOff: i });
      else if (name === 'tayBorn') { const cheer = p > 0.35; pose(b, { t: t + i, expr: cheer ? 'happy' : 'shock', armL: cheer ? [-2.8 + Math.sin(t * 12 + i) * 0.3, -0.5] : [-0.4, -0.2], armR: cheer ? [-2.8 + Math.sin(t * 12 + i + 1) * 0.3, 0.5] : [-0.4, 0.2], bob: cheer ? Math.abs(Math.sin(t * 9 + i)) * 0.12 : 0, talk: cheer ? 0.6 : 0, blinkOff: i }); b.g.rotation.y += Math.sin(t * 3 + i) * 0.1; }
      else pose(b, { t: t + i, expr: 'focus', armL: [-1.1 + Math.sin(t * 14 + i) * 0.12, -0.15], armR: [-1.1 + Math.cos(t * 15 + i) * 0.12, 0.15], nod: 0.15, talk: i === 1 ? 0.4 + 0.3 * Math.sin(t * 12) : 0, blinkOff: i }); });
    CONF.forEach((m, i) => { m.visible = name === 'tayBorn' && p > 0.3; const s = m.userData.seed; const u = ((t - tStart('tayBorn') - 0.4) * 0.5 + s * 0.3);
      m.position.set((rnd(i + 3) - 0.5) * 4, 4.2 - u * 3.5 - (rnd(i + 7)) * 0.8, -1.2 + (rnd(i + 11) - 0.5) * 2.5); m.rotation.set(t * 4 + i, t * 3 + i * 2, 0); });
    // launch console corner
    const press = name === 'launchBtn' ? ease((p - 0.25) * 4) * (1 - ease((p - 0.65) * 5)) : 0;
    BTNCAP.position.y = 0.09 - press * 0.06;
    LENG.g.rotation.y = 0; LENG.g.position.set(0, 0.3, -1.05);
    pose(LENG, { t, expr: name === 'launchBtn' && p > 0.55 ? 'happy' : 'focus', armR: [-1.45 - press * 0.2, 0.5 - press * 0.15], armL: [-0.3, -0.2], lean: 0.05 + press * 0.1, talk: p > 0.55 ? 0.5 : 0 });
  }

  // ================= PLAZA =================
  if (sh.set === 'plaza') {
    scene.background = new THREE.Color(0x8ec8f0); amb.color.set(0xffffff); amb.intensity = 0.95; key.color.set(0xfff0d8); key.intensity = 1.5;
    const mode = { sweetTweet: 'sweet', plazaHappy: 'sweet', plazaShock: 'toxic', billboardRed: 'toxic', spamPlaza: 'spam' }[name]; drawTweet(mode, t);
    BLIGHT.intensity = mode === 'toxic' ? 1.4 + Math.sin(t * 12) * 0.5 : 0; BLIGHT.color.set(0xff3030);
    const scrCol = mode === 'toxic' ? 0xff3b30 : mode === 'spam' ? 0xffd23d : 0x7ab8ff;
    PEOPLE.forEach((b, i) => { const s = PSPOTS[i]; let x = s[0], z = s[1]; if (name === 'plazaShock') z += -0.35 * ease(p * 3);
      b.g.position.set(x, 0, z); b.g.rotation.y = -x * 0.12; b.phone.scr.material.color.set(scrCol);
      b.g.visible = Math.hypot(cpos[0] - x, cpos[2] - z) > 2.0; // LESSONS: nobody inside the lens' first 2 m
      const ex = mode === 'sweet' ? 'happy' : mode === 'toxic' ? 'shock' : 'worry';
      const phoneArm = [-1.25 + Math.sin(t * 2 + i) * 0.05, 0.35]; // phone held in front (LESSONS film8: not at the ear)
      if (name === 'plazaShock') pose(b, { t: t + i, expr: 'shock', armR: phoneArm, armL: [-2.6, -0.6], lean: -0.12, blinkOff: i });
      else if (name === 'billboardRed') pose(b, { t: t + i, expr: 'shock', armR: phoneArm, armL: [-0.3, -0.2], nod: -0.4, blinkOff: i });
      else pose(b, { t: t + i, expr: ex, armR: phoneArm, armL: mode === 'spam' ? [-0.8 + Math.sin(t * 6 + i) * 0.3, -0.4] : [-0.5, -0.2], nod: 0.3, talk: mode === 'sweet' ? 0.3 + 0.3 * Math.sin(t * 8 + i) : 0, sway: Math.sin(t * 2 + i) * 0.04, blinkOff: i });
      if (mode === 'spam') b.phone.rotation.z = Math.sin(t * 40 + i) * 0.08; else b.phone.rotation.z = 0; });
    HEARTS.forEach((m, i) => { m.visible = name === 'plazaHappy'; const s = m.userData.seed; const u = (t * 0.6 + s) % 1; const P = PSPOTS[i % 4];
      m.position.set(P[0] + Math.sin(t * 3 + i) * 0.15, 1.9 + u * 2.2, P[1]); m.scale.setScalar(Math.sin(u * Math.PI)); faceCam(m); });
    PBUB.forEach((m, i) => { m.visible = name === 'spamPlaza'; const P = PSPOTS[i % 6]; const u = (t * 0.8 + m.userData.seed) % 1; m.material = BM.spam[0];
      m.position.set(P[0] + (i > 5 ? 0.4 : -0.2), 2.3 + (i > 5 ? 0.8 : 0) + u * 0.3, P[1]); m.scale.setScalar(0.62 * ease(u * 5)); faceCam(m); });
  }

  // ================= CAVE =================
  if (sh.set === 'cave') {
    scene.background = new THREE.Color(0x050608); amb.color.set(0x9ab0c0); amb.intensity = 0.5; key.intensity = 0.55; key.position.set(-3, 6, 6);
    BULB.intensity = 1.4 + Math.sin(t * 13) * 0.05; GLOWL.intensity = 1.1;
    TROLLS.forEach((b, i) => { b.g.rotation.y = (1 - i) * 0.15;
      const laugh = name === 'trollCave' ? Math.max(0, Math.sin(t * 2.2 + i * 1.7)) : 0.6;
      pose(b, { t: t + i, expr: 'happy', armL: [-1.25 + Math.sin(t * 16 + i) * 0.1, -0.15], armR: [-1.25 + Math.cos(t * 17 + i) * 0.1, 0.15], lean: 0.12, bob: laugh > 0.6 ? Math.abs(Math.sin(t * 18)) * 0.05 : 0, talk: laugh, blinkOff: i * 0.7 });
      for (const e of b.eyes) e.brow.rotation.z = e.sx * -0.45; }); // sly brows
    ARROWS.forEach((a, i) => { a.visible = name === 'forumPost'; a.position.set(-1.25 + i * 1.25, 3.25 + Math.abs(Math.sin(t * 8 + i)) * 0.12, -2.6); a.scale.setScalar(name === 'forumPost' ? ease((p - 0.15 - i * 0.1) * 5) + 0.01 : 1); });
    PIN.scale.setScalar(name === 'forumPost' ? 1 + 0.06 * Math.max(0, Math.sin(t * 8)) : 1);
  }

  // ================= HQ =================
  if (sh.set === 'hq') {
    HQ.add(TAY.g);
    scene.background = new THREE.Color(0x05060c); amb.color.set(0xb8c4ff); amb.intensity = 0.6; key.intensity = 0.9;
    const alarm = ['panicRoom', 'hookPlug', 'plugPull'].includes(name);
    HRED.intensity = alarm ? 1.2 + Math.sin(t * 9) * 0.6 : 0; // LESSONS film3: weak red so the room doesn't turn pink
    HSCRM.material = name === 'sorryBoard' ? SORRYM : name === 'lastWords' ? OFFM : TWEETM; if (name !== 'sorryBoard') drawTweet(name === 'lastWords' ? 'last' : 'toxic', t);
    const pulled = (name === 'hookPlug' && p > 0.4) || (name === 'plugPull' && p > 0.5) || name === 'lastWords' || name === 'sorryBoard';
    HLEDS.forEach((l, i) => l.material.color.set(pulled ? 0x1a1a22 : (Math.sin(t * 7 + i * 1.3) > 0 ? 0xff3b30 : 0x7df9ff)));
    STAFF.forEach((s, i) => { const show = name === 'panicRoom' || name === 'sorryBoard'; s.g.visible = show;
      if (name === 'panicRoom') { const pos = [[-1.25, 0.6, 0.35], [0.15, -0.3, -0.1], [1.3, 0.4, -0.4]][i]; s.g.position.set(pos[0] + (i === 1 ? Math.sin(t * 3) * 0.5 : 0), 0, pos[1]); s.g.rotation.y = pos[2] + (i === 1 ? Math.sin(t * 3) * 0.4 : 0);
        pose(s, { t: t + i, expr: i === 1 ? 'shock' : 'worry', armL: i !== 1 ? [-2.9, -0.7] : [-1.6, -0.3], armR: i !== 1 ? [-2.9, 0.7] : [-2.2 + Math.sin(t * 10) * 0.4, 0.4], walk: i === 1 ? t * 10 : null, sweat: true, talk: i === 1 ? 0.6 + 0.4 * Math.sin(t * 14) : 0, blinkOff: i }); }
      else { s.g.position.set(-1.6 + i * 1.6, 0, -3.0); s.g.rotation.y = Math.PI; pose(s, { t: t + i, expr: 'sad', nod: 0.3 }); } });
    // Tay in the room / at the plug
    TAY.g.visible = ['hookPlug', 'lastWords'].includes(name);
    if (name === 'lastWords') { TAY.g.position.set(0, lerp(2.35, 1.4, ease((p - 0.2) * 1.4)), -1); poseBot(TAY, t * 0.4, { tilt: 0.2 * ease(p) }); face = p < 0.15 ? 'sad' : 'sleep'; TAY.glow.intensity = lerp(1, 0.3, p); }
    if (name === 'hookPlug') { TAY.g.position.set(PCX - 0.6, 2.25 - (p > 0.4 ? ease((p - 0.4) * 2) * 0.9 : 0), -0.4); TAY.g.scale.setScalar(0.85); poseBot(TAY, t, { tilt: p > 0.4 ? 0.35 * ease((p - 0.4) * 2) : Math.sin(t * 30) * 0.05 });
      face = p > 0.4 ? (p < 0.55 && Math.sin(t * 70) > 0 ? 'red' : 'off') : 'red'; TAY.glow.color.set(0xff3b30); TAY.glow.intensity = p > 0.4 ? 0 : 1.5; }
    LASTB.visible = name === 'lastWords'; LASTB.position.set(0, 3.75, -0.8); LASTB.scale.setScalar(Math.max(0.01, ease((p - 0.25) * 4))); faceCam(LASTB);
    // plug corner
    const pullP = name === 'hookPlug' ? (p - 0.3) / 0.15 : name === 'plugPull' ? (p - 0.35) / 0.2 : 2;
    const grab = name === 'hookPlug' ? ease((p - 0.05) / 0.25) : name === 'plugPull' ? ease(p / 0.35) : 1;
    const out = ease(pullP);
    PLUG.position.set(0.55 + out * 0.45, 1.25 - out * 0.2, -0.86 + out * 0.6); PLUG.rotation.set(out * 0.3, -out * 0.4, out * 0.5);
    HAND.visible = ['hookPlug', 'plugPull'].includes(name);
    HAND.position.set(lerp(2.2, 1.3, grab) + out * 0.45, 1.28 - out * 0.2, -0.86 + out * 0.6); HAND.rotation.set(0, -out * 0.4, out * 0.3);
    PLEDS.forEach((l, i) => l.material.color.set(out > 0.5 ? 0x15151c : (Math.sin(t * 9 + i) > -0.3 ? 0x7df9ff : 0x2a8aa0)));
    SPARKS.forEach((s, i) => { const u = (name === 'hookPlug' || name === 'plugPull') ? (pullP - 0.6) * 1.6 - s.userData.seed * 0.3 : -1; s.visible = u > 0 && u < 1;
      if (s.visible) { const a = s.userData.seed * Math.PI * 2; s.position.set(0.55 + Math.cos(a) * u * 0.9, 1.25 + Math.sin(a) * u * 0.7 - u * u * 0.6, -0.95 + u * 0.4); } });
  }

  // ================= CHINA =================
  if (sh.set === 'china') {
    CHINA.add(BOT2.g);
    scene.background = new THREE.Color(0x0b0a1e); amb.color.set(0xffd8c0); amb.intensity = 0.7; key.color.set(0xffc8a0); key.intensity = 0.9;
    CLIGHT.intensity = 1.5 + Math.sin(t * 3) * 0.1;
    LANTERNS.forEach((l, i) => { l.rotation.z = Math.sin(t * 1.5 + i) * 0.1; });
    BOT2.g.position.set(0, name === 'chinaCount' ? 1.75 : 2.3, -1.2); poseBot(BOT2, t + 1, { wave: name !== 'twist' });
    const CSP = [[-1.4, 0.4], [1.4, 0.2], [-0.7, 1.3], [0.8, 1.1], [-2.2, -2.2], [2.1, -2.6], [-0.4, -3.4]];
    CPEOPLE.forEach((b, i) => { const s = CSP[i]; const walk = i >= 4; const z = s[1] + (walk ? ((t * 0.6 + i) % 3) - 1.5 : 0); b.g.position.set(s[0], 0, z); b.g.rotation.y = walk ? (i % 2 ? Math.PI : 0) : -s[0] * 0.25;
      b.g.visible = Math.hypot(cpos[0] - s[0], cpos[2] - z) > 2.0;
      pose(b, { t: t + i, expr: 'happy', armR: [-1.25 + Math.sin(t * 2 + i) * 0.05, 0.35], walk: walk ? t * 7 + i : null, talk: 0.3 + 0.3 * Math.sin(t * 7 + i), nod: 0.2, blinkOff: i }); });
    LANTERNS.forEach((l, i) => l.visible = !(name === 'chinaCount' && i < 5));
    CBUB.forEach((m, i) => { const P = CSP[i % 4]; const u = (t * 0.5 + m.userData.seed) % 1; m.visible = name === 'chinaStreet';
      m.position.set(lerp(P[0], 0, u), lerp(1.9, 2.4, u) + Math.sin(u * Math.PI) * 0.8, lerp(P[1], -1.2, u)); m.scale.setScalar(0.45 * Math.sin(u * Math.PI)); faceCam(m); });
    CBOARD.visible = name === 'chinaCount'; CBOARD.position.set(0, 3.85, -1.1);
    if (name === 'chinaCount') drawCB('CHATTING WITH', fmt(lerp(0, 40000000, ease(p / 0.7))), 'PEOPLE', '#C6FF3D');
  }

  drawFace(face, t);
  // ----- camera shake / handheld -----
  const shakeAmt = ['hookBroken', 'turnRed', 'panicRoom', 'billboardRed', 'plazaShock'].includes(name) && p < 0.5 ? 0.014 : (['plugPull', 'hookPlug'].includes(name) && Math.abs(p - 0.45) < 0.12 ? 0.03 : 0.003);
  camera.position.x += Math.sin(t * 1.7) * 0.01 + Math.sin(t * 37) * shakeAmt; camera.position.y += Math.sin(t * 2.3 + 1) * 0.01 + Math.cos(t * 41) * shakeAmt;
  renderer.render(scene, camera);
}
const tStart = n => { const s = window.SHOTS.find(x => x.shot === n); return s ? s.start : 0; };
window.FILM = { render };
faceKey = ''; tweetKey = ''; cbKey = ''; lscrKey = '';
window.FILM_READY = true;
