
// ---------- shots ----------
const OX = 14;
const S = {
  hookWall:   { set: 'feed', c0: [0, 2.4, 3.3], c1: [0.25, 2.75, 4.9], l0: [0, 3.05, -0.5], l1: [0, 2.6, -0.5], fov: 44 },
  hookTeen:   { set: 'teen', c0: [0.5, 1.95, 2.9], c1: [0.15, 1.75, 2.05], l0: [0, 1.55, -0.6], l1: [0, 1.6, -0.6], fov: 56 },
  date:       { set: 'plaza', c0: [0, 15, 12], c1: [1.2, 3.0, 9.5], l0: [0, 9, -14], l1: [0, 2.2, -3], fov: 50 },
  feedRoll:   { set: 'feed', c0: [-1.0, 1.6, 4.4], c1: [0.8, 3.8, 4.2], l0: [0, 2.6, -0.5], l1: [0, 3.0, -0.5], fov: 48 },
  tweetCard:  { set: 'feed', c0: [0.35, 2.3, 3.4], c1: [0.05, 2.45, 2.75], l0: [0, 2.45, -0.5], l1: [0, 2.5, -0.5], fov: 40 },
  phoneUser:  { set: 'plaza', c0: [0.9, 1.9, 5.0], c1: [0.5, 1.85, 4.3], l0: [0.25, 1.85, 2], l1: [0.25, 1.9, 2], fov: 54 },
  payPhones:  { set: 'plaza', c0: [-3.5, 1.3, 5.5], c1: [2.0, 2.0, 5.0], l0: [0, 2.2, -5], l1: [0, 3.4, -6], fov: 52 },
  wallet1:    { set: 'wallet', c0: [0.6, 3.2, 7.2], c1: [0, 3.25, 6.3], l0: [0, 3.0, 0], l1: [0, 3.0, 0], fov: 52 },
  teenRoom:   { set: 'teen', c0: [2.9, 3.4, 5.0], c1: [1.7, 2.3, 3.9], l0: [0.2, 1.4, -1.0], l1: [0, 1.3, -0.7], fov: 52 },
  phoneCall:  { set: 'teen', c0: [-1.0, 1.75, 1.9], c1: [-0.75, 1.7, 1.55], l0: [0.05, 1.55, -0.55], l1: [0.05, 1.6, -0.55], fov: 58 },
  callerTeen: { set: 'teen', c0: [0.9, 2.0, 3.0], c1: [0.55, 1.9, 2.5], l0: [-0.25, 1.85, -0.5], l1: [-0.25, 1.9, -0.5], fov: 56 },
  workerHome: { set: 'home', c0: [1.9, 2.0, 3.9], c1: [1.1, 1.75, 2.9], l0: [0, 1.35, -0.5], l1: [0, 1.4, -0.5], fov: 52 },
  helpDesk:   { set: 'home', c0: [-0.9, 1.8, 2.4], c1: [-0.6, 1.75, 2.0], l0: [0, 1.75, -0.55], l1: [0, 1.75, -0.55], fov: 58 },
  vpnLine:    { set: 'home', c0: [0.8, 1.7, 2.3], c1: [0.55, 1.75, 2.0], l0: [-0.1, 1.75, -0.55], l1: [-0.1, 1.8, -0.55], fov: 58 },
  fakePage:   { set: 'home', c0: [0, 1.55, 10.9], c1: [0, 1.6, 10.3], l0: [0, 1.4, 6], l1: [0, 1.45, 6], fov: 50 },
  fakeStamp:  { set: 'home', c0: [0.2, 1.55, 10.1], c1: [0, 1.55, 10.0], l0: [0, 1.45, 6], l1: [0, 1.45, 6], fov: 50 },
  typing:     { set: 'home', c0: [-0.3, 1.2, 10.0], c1: [0.2, 1.25, 9.6], l0: [0, 1.2, 6], l1: [0, 1.3, 6], fov: 50 },
  doorOpen:   { set: 'inside', c0: [0.4, 1.4, -6.5], c1: [0, 1.6, -5.4], l0: [0, 1.8, 1], l1: [0, 1.8, 1], fov: 54 },
  console:    { set: 'inside', c0: [1.3, 2.7, -3.9], c1: [0.6, 2.7, -4.5], l0: [0, 2.55, -9], l1: [0, 2.6, -9], fov: 52 },
  cards130:   { set: 'feed', c0: [-0.6, 2.7, 6.6], c1: [0, 2.65, 5.6], l0: [0, 2.7, 0], l1: [0, 2.7, 0], fov: 48 },
  cards45:    { set: 'feed', c0: [0.7, 2.6, 5.8], c1: [0.3, 2.7, 5.2], l0: [0, 2.7, 0], l1: [0, 2.7, 0], fov: 48 },
  panic:      { set: 'hq', c0: [0.7, 1.7, 7.0], c1: [0.2, 1.9, 5.8], l0: [0, 1.9, -2], l1: [0, 1.95, -2], fov: 50 },
  locked:     { set: 'feed', c0: [2.2, 3.4, 4.6], c1: [-1.4, 2.6, 4.6], l0: [0.6, 3.0, -0.5], l1: [-0.4, 2.6, -0.5], fov: 48 },
  walletFull: { set: 'wallet', fov: 52 },
  walletTop:  { set: 'wallet', c0: [1.3, 4.3, 5.6], c1: [0.4, 4.25, 5.0], l0: [0, 4.0, 0], l1: [0, 4.1, 0], fov: 50 },
  emptyOffice:{ set: 'hq', c0: [OX + 0.3, 1.9, 4.2], c1: [OX - 0.2, 1.95, 3.2], l0: [OX - 0.45, 1.75, -2], l1: [OX - 0.45, 1.8, -2], fov: 52 },
  chairSpin:  { set: 'hq', c0: [OX - 1.6, 1.0, 3.4], c1: [OX - 1.1, 1.05, 2.9], l0: [OX - 1.1, 0.85, -0.6], l1: [OX - 1.1, 0.9, -0.6], fov: 54 },
  police:     { set: 'teen', c0: [-0.6, 2.1, 5.6], c1: [-0.3, 2.0, 5.0], l0: [0.85, 1.3, 0.5], l1: [0.9, 1.3, 0.6], fov: 58 },
  court:      { set: 'court', c0: [1.2, 1.3, 1.6], c1: [0.8, 1.45, 1.0], l0: [0, 2.6, -3.9], l1: [0, 2.6, -3.9], fov: 54 },
  verdict:    { set: 'court', c0: [0, 2.3, 5.6], c1: [0, 2.35, 4.8], l0: [0, 2.35, -0.5], l1: [0, 2.35, -0.5], fov: 54 },
  question:   { set: 'feed', c0: [0, 2.6, 5.6], c1: [0, 2.6, 4.9], l0: [0, 2.6, 0], l1: [0, 2.6, 0], fov: 50 },
  endLoop:    { set: 'feed', c0: [0.25, 2.75, 5.0], c1: [0, 2.4, 3.3], l0: [0, 2.6, -0.5], l1: [0, 3.05, -0.5], fov: 44 },
};
function shotAt(t) {
  const sh = window.SHOTS; let cur = sh[sh.length - 1], idx = sh.length - 1;
  if (t < sh[0].start) return { name: sh[0].shot, p: 0, local: 0, s: sh[0], idx: 0 };
  for (let i = 0; i < sh.length; i++) { const s = sh[i]; if (t >= s.start && t < s.start + s.dur) { cur = s; idx = i; break; } }
  return { name: cur.shot, p: clamp((t - cur.start) / cur.dur), local: t - cur.start, s: cur, idx };
}
const tStart = n => { const s = window.SHOTS.find(x => x.shot === n); return s ? s.start : 0; };
const tDur = n => { const s = window.SHOTS.find(x => x.shot === n); return s ? s.dur : 1; };
// big insert: crop the login box out of the laptop texture (portrait-friendly, LESSONS: portrait width)
{ const uv = BIGLOG.geometry.attributes.uv; const u0 = 100 / 640, u1 = 540 / 640, v0 = 1 - 430 / 440, v1 = 1 - 50 / 440;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) ? u1 : u0, uv.getY(i) ? v1 : v0); uv.needsUpdate = true;
  BIGLOG.scale.set(2.2 / 3.2, 1.9 / 2.2, 1); BIGBEZ.scale.set(2.4 / 3.4, 2.1 / 2.4, 1); }
const CC = CARDS.find(m => m.userData.col === 2 && m.userData.row === 1);
const SIDE = [CARDS.find(m => m.userData.col === 1 && m.userData.row === 1), CARDS.find(m => m.userData.col === 3 && m.userData.row === 1)];
const BUB3 = labelPlane('IT HELP DESK\nCALLING...', '#ffffff', 64, 720, 220, 1.45, 0.44, '#1d4bd0'); HOME.add(BUB3);

function render(t) {
  const { name, p, local } = shotAt(t);
  const sh = S[name] || S.hookWall;
  for (const k in SETS) SETS[k].visible = k === sh.set;
  sky.visible = stars.visible = false; scene.fog = null; scene.background = new THREE.Color(0x000000); redL.intensity = 0; warmL.intensity = 0;
  amb.color.set(0xffffff); amb.intensity = 0.85; key.color.set(0xffffff); key.intensity = 1.5; key.position.set(4, 10, 8);
  const k = ease(p);
  let cpos = lerp3(sh.c0 || [0, 0, 5], sh.c1 || [0, 0, 5], k), clook = lerp3(sh.l0 || [0, 0, 0], sh.l1 || [0, 0, 0], k);

  // ================= FEED =================
  if (sh.set === 'feed') {
    scene.background = new THREE.Color(0x070b1c); amb.color.set(0xc8d8ff); amb.intensity = 0.9; key.intensity = 1.2;
    const still = ['hookWall', 'tweetCard', 'endLoop', 'cards130', 'cards45', 'question'].includes(name);
    const scroll = name === 'feedRoll' ? -local * 3.2 : name === 'locked' ? -local * 0.6 : 0;
    const flipOrder = m => (m.userData.seed + Math.abs(m.userData.col - 2) * 0.1);
    CARDS.forEach(m => { const { col, row, i, seed } = m.userData; let y = 0.9 + row * 1.62 + scroll; y = ((y + 2.5) % 12.96 + 12.96) % 12.96 - 2.5 + 0.0;
      const x = (col - 2) * 1.3, z = -0.5 - Math.abs(col - 2) * 0.45; m.position.set(x, still ? 0.9 + row * 1.62 : y, z); m.rotation.y = -(col - 2) * 0.28;
      let mode = 'ok';
      if (['hookWall', 'endLoop', 'question'].includes(name)) mode = 'hacked';
      if (name === 'cards130') mode = p > flipOrder(m) * 0.8 ? 'hacked' : 'ok';
      if (name === 'cards45') mode = (seed < 0.4) ? 'hacked' : 'ok';
      if (name === 'locked') mode = p * 1.2 > flipOrder(m) ? 'locked' : 'hacked';
      m.material = CARDM[i][mode];
      const jit = ['hookWall', 'endLoop'].includes(name) ? Math.sin(t * 40 + seed * 30) * 0.008 : 0; m.position.x += jit;
      m.scale.setScalar(1);
      if (name === 'cards130' && Math.abs(p - flipOrder(m) * 0.8) < 0.05) m.scale.setScalar(1.08);
      if (name === 'locked' && Math.abs(p * 1.2 - flipOrder(m)) < 0.05) m.scale.setScalar(0.94);
    });
    // the centre card + its neighbours carry the story
    if (['hookWall', 'endLoop', 'question'].includes(name)) { CC.material = CARDM[0].hacked; SIDE[0].material = CARDM[1].hacked; SIDE[1].material = CARDM[2].hacked; }
    if (name === 'tweetCard') { CC.material = CARDM[3].ok; SIDE[0].material = CARDM[1].ok; SIDE[1].material = CARDM[2].ok; }
    if (name === 'hookWall') { const s = p < 0.08 ? 1 : 1 + 0.06 * Math.max(0, 1 - (p - 0.08) * 6); CC.scale.setScalar(s); }
    FBOARD.visible = name === 'cards130' || name === 'cards45';
    if (name === 'cards130') { drawFB('ACCOUNTS HIT', Math.round(lerp(0, 130, ease(p / 0.8))), 'IN ONE\nAFTERNOON', '#ff3b30'); }
    if (name === 'cards45') { drawFB('POSTED THE SCAM', Math.round(lerp(0, 45, ease(p / 0.6))), 'ACCOUNTS', '#ffd23d'); }
    FBOARD.position.set(0, 2.7, 1.2); FBOARD.rotation.y = Math.sin(t * 1.3) * 0.05; FBOARD.scale.setScalar(1 + 0.03 * Math.sin(t * 6) * (p < 0.8 ? 1 : 0));
    QA.visible = QB.visible = name === 'question';
    if (name === 'question') { const a = ease(p * 3), b = ease(p * 3 - 0.6); QA.position.set(0, 3.25, 1.2); QB.position.set(0, 2.45, 1.2); QA.scale.setScalar(Math.max(0.01, a) * (1 + 0.03 * Math.sin(t * 7))); QB.scale.setScalar(Math.max(0.01, b) * (1 + 0.03 * Math.sin(t * 7 + 2)));
      CARDS.forEach(m => m.position.z -= 0.6); }
    FLOCK.color.set(['hookWall', 'endLoop', 'cards130', 'question'].includes(name) ? 0xff3b30 : name === 'locked' ? 0x8a8aa0 : 0x1d9bf0);
    FLOCK.intensity = 2 + Math.sin(t * 8) * 0.6;
  }

  // ================= TEEN ROOM =================
  if (sh.set === 'teen') {
    scene.background = new THREE.Color(0x05060f); amb.color.set(0x9aa8ff); amb.intensity = 0.55; key.color.set(0xbfc8ff); key.intensity = 0.9; key.position.set(-3, 8, 6);
    drawMon('code', t); MONL.intensity = 1.2 + Math.sin(t * 13) * 0.2; warmL.intensity = 1.6; warmL.position.set(0.6, 2.1, 1.6);
    TEEN.g.position.set(0, 0.05, -0.55); TEEN.g.rotation.y = 0; CHAIR.visible = true; TEEN.hs.visible = name !== 'phoneCall';
    TPHONE.visible = name === 'phoneCall' || name === 'hookTeen'; TPHONE.scale.setScalar(1);
    BUB1.visible = name === 'callerTeen'; COP.g.visible = COP2.g.visible = name === 'police';
    POLL.intensity = POLB.intensity = 0; DLIGHT.intensity = 0; DPIV.rotation.y = 0;
    if (name === 'hookTeen') pose(TEEN, { t, expr: 'happy', armL: [-1.1, -0.2], armR: [-1.25, 0.25], nod: 0.1 + Math.sin(t * 3) * 0.03, turn: Math.sin(t * 1.5) * 0.15, talk: 0.2 });
    if (name === 'teenRoom') pose(TEEN, { t, expr: 'focus', armL: [-1.15 + Math.sin(t * 18) * 0.08, -0.2], armR: [-1.15 + Math.cos(t * 17) * 0.08, 0.2], nod: 0.15, turn: Math.sin(t * 2) * 0.35 });
    if (name === 'phoneCall') { const r = ease(p * 2.5); pose(TEEN, { t, expr: p > 0.4 ? 'happy' : 'focus', armL: [-1.1, -0.2], armR: [lerp(-0.4, -1.45, r), lerp(0.2, -0.45, r)], turn: -0.05, nod: 0.15, talk: p > 0.5 ? 0.5 + 0.5 * Math.sin(t * 14) : 0 });
      TPHONE.rotation.set(lerp(0, 1.2, r), 0, 0); TPHONE.scale.setScalar(1.6); }
    if (name === 'callerTeen') { pose(TEEN, { t, expr: 'happy', armL: [-1.2 + Math.sin(t * 5) * 0.25, -0.5], armR: [-1.1, 0.2], turn: 0.2 + Math.sin(t * 2.2) * 0.15, talk: 0.5 + 0.5 * Math.sin(t * 15), bob: Math.sin(t * 5) * 0.02 });
      BUB1.position.set(-0.25, 2.6, 0.1); BUB1.scale.setScalar(Math.min(1, ease(p * 4)) * (1 + 0.03 * Math.sin(t * 6))); }
    if (name === 'police') { amb.intensity = 0.8; const fl = Math.floor(t * 4) % 2; POLL.intensity = fl ? 5 : 0.6; POLB.intensity = fl ? 0.6 : 5;
      const op = ease((p - 0.15) * 3); DPIV.rotation.y = -op * 1.4; DLIGHT.intensity = op * 3;
      COP.g.position.set(lerp(4.6, 1.6, ease((p - 0.35) * 2.5)), 0, 1.5); COP.g.rotation.y = -Math.PI / 2; COP2.g.position.set(lerp(5.4, 2.3, ease((p - 0.45) * 2.5)), 0, 2.2); COP2.g.rotation.y = -Math.PI / 2;
      pose(COP, { t, expr: 'angry', walk: p < 0.75 ? t * 9 : null, armR: p > 0.6 ? [-1.5, 0.1] : null }); pose(COP2, { t, expr: 'focus', walk: p < 0.8 ? t * 9 + 1 : null });
      const up = ease((p - 0.3) * 3); TEEN.g.position.set(0, 0.05 + up * 0.08, lerp(-0.55, -0.4, up)); TEEN.g.rotation.y = lerp(0, 0.9, up);
      pose(TEEN, { t, expr: p > 0.3 ? 'shock' : 'focus', armL: p > 0.3 ? [-2.8, -0.4] : [-1.1, -0.2], armR: p > 0.3 ? [-2.8, 0.4] : [-1.1, 0.2], sweat: p > 0.4 }); }
  }

  // ================= HOME =================
  if (sh.set === 'home') {
    scene.background = new THREE.Color(0x1a1410); amb.color.set(0xfff0dc); amb.intensity = 0.85; key.color.set(0xfff4e0); key.intensity = 1.4; key.position.set(-4, 9, 6);
    WORKER.g.position.set(0, 0.05, -0.55); WORKER.g.rotation.y = 0;
    BUB2.visible = name === 'vpnLine'; BUB3.visible = name === 'helpDesk'; HAND.visible = name === 'typing';
    const ear = ['workerHome', 'helpDesk', 'vpnLine'].includes(name);
    WPHONE.visible = ear;
    const ring = name === 'workerHome' && p < 0.35;
    const r = name === 'workerHome' ? ease((p - 0.3) * 3) : 1;
    if (ear) pose(WORKER, { t, expr: name === 'vpnLine' ? 'worry' : name === 'helpDesk' ? 'happy' : (ring ? 'shock' : 'calm'), armL: [lerp(-0.3, -2.65, r), lerp(-0.2, 0.05, r)], armR: [-1.1 + Math.sin(t * 3) * 0.1, 0.25],
      nod: name === 'helpDesk' || name === 'vpnLine' ? Math.max(0, Math.sin(t * 6)) * 0.15 : 0, turn: name === 'vpnLine' ? -0.2 : 0.15, talk: name === 'helpDesk' ? 0.4 + 0.4 * Math.sin(t * 12) : 0, sweat: name === 'vpnLine' });
    WPHONE.rotation.set(0.6 * r, 0, 0); WPHONE.position.set(ring ? Math.sin(t * 60) * 0.01 : 0, -0.6, 0.08);
    if (ring) { WPHONE.visible = true; }
    BUB2.position.set(-0.1, 2.55, -0.2); BUB2.scale.setScalar(Math.min(1, ease(p * 4)) * (1 + 0.03 * Math.sin(t * 6)));
    BUB3.position.set(0, 2.55, -0.2); BUB3.scale.setScalar(Math.min(1, ease(p * 4)) * (1 + 0.03 * Math.sin(t * 6)));
    // login insert
    if (name === 'fakePage') drawLogin(p > 0.45 ? 1 : 0, 0, t);
    if (name === 'fakeStamp') drawLogin(1, p < 0.15 ? 0 : 1 + 0.6 * Math.max(0, 1 - (p - 0.15) * 6), t);
    if (name === 'typing') { drawLogin(1 + Math.floor(clamp(p * 1.3) * 10), 1, t);
      HAND.position.set(0, lerp(0.45, 0.42, Math.abs(Math.sin(t * 9))), 6.3); HAND.children.forEach((h, i) => h.position.y = Math.max(0, Math.sin(t * 22 + i * 1.7)) * 0.05); }
    if (!['fakePage', 'fakeStamp', 'typing'].includes(name)) drawLogin(1, 0, t);
    BIGLOG.visible = BIGBEZ.visible = ['fakePage', 'fakeStamp', 'typing'].includes(name);
    if (BIGLOG.visible) { scene.background = new THREE.Color(0x0b0b10); }
  }

  // ================= PLAZA =================
  if (sh.set === 'plaza') {
    sky.visible = true; setSky(0x2a6ad0, 0x7ab8f0, 0xffe0b0); scene.fog = new THREE.Fog(0xd8e8f8, 40, 160);
    amb.color.set(0xfff6ea); amb.intensity = 0.95; key.color.set(0xfff0d8); key.intensity = 1.5; key.position.set(8, 14, 10);
    BILLS.material = name === 'date' && p > 0.5 ? CARDM[0].ok : CARDM[1].ok;
    CROWD.forEach((b, i) => { b.g.visible = name !== 'phoneUser' || i < 8;
      const [hx, , hz] = b.home; let x = hx; if (b.wk && name !== 'payPhones') x = ((hx + t * 0.9 * b.walkDir + 12) % 24 + 24) % 24 - 12;
      b.g.position.set(x, 0, hz); b.g.rotation.y = b.wk && name !== 'payPhones' ? b.walkDir * Math.PI / 2 : (rnd(i) - 0.5) * 1.2;
      const tap = name === 'payPhones' && Math.sin(t * 6 + i) > 0.6;
      pose(b, { t: t + i, expr: name === 'payPhones' ? 'happy' : (i % 3 ? 'shock' : 'calm'), walk: b.wk && name !== 'payPhones' ? t * 8 + i : null, armR: [-1.3 + (tap ? 0.15 : 0), 0.15], armL: tap ? [-1.2, -0.3] : [-0.1, -0.2], nod: 0.25, blinkOff: i * 0.4 }); });
    PUSER.g.visible = name === 'phoneUser'; PUSCR.visible = name === 'phoneUser';
    if (name === 'phoneUser') { PUSER.g.position.set(0, 0, 2); PUSER.g.rotation.y = -0.25;
      pose(PUSER, { t, expr: p < 0.5 ? 'shock' : 'happy', armR: [-1.45, 0.1], armL: p > 0.55 ? [-1.3, -0.5] : [-0.1, -0.2], nod: 0.12, turn: 0.15 });
      PUSCR.position.set(0.62, 2.05 + Math.sin(t * 2) * 0.03, 2.35); PUSCR.scale.setScalar(2.6 * ease(Math.min(1, p * 4)) + 0.01); PUSCR.material = CARDM[3].ok; PUSCR.rotation.y = -0.15; }
    FLY.forEach((c, i) => { c.visible = name === 'payPhones'; if (!c.visible) return; const b = CROWD[i % CROWD.length]; const u = ((t * 0.7 + i * 0.37) % 1);
      const sx = b.g.position.x + 0.3, sz = b.g.position.z + 0.3; c.position.set(lerp(sx, 0, u * u), 1.6 + u * 8, lerp(sz, -14, u)); c.rotation.set(t * 4 + i, i, t * 3); });
  }

  // ================= WALLET =================
  if (sh.set === 'wallet') {
    scene.background = new THREE.Color(0x0a0814); amb.color.set(0xd8c8ff); amb.intensity = 0.8; key.intensity = 1.3;
    let lvl, money;
    if (name === 'wallet1') { lvl = lerp(0.02, 0.15, p); money = lerp(0, 15000, ease(p)); }
    else { const q = name === 'walletFull' ? p * 0.5 : 0.5 + p * 0.5; lvl = lerp(0.15, 1.0, ease(q * 1.1)); money = lerp(15000, 117000, ease(clamp(q * 1.25))); }
    drawWC(money);
    const { m, ink, N } = JFILL.userData; m.count = ink.count = Math.max(1, Math.floor(N * lvl));
    DROP.forEach((c, i) => { const u = ((t * (0.9 + rnd(i) * 0.4) + rnd(i + 3)) % 1); const dense = name !== 'wallet1' ? 1 : 0.5;
      c.visible = rnd(i + 11) < dense; c.position.set((rnd(i) - 0.5) * 1.8, lerp(9, 0.6 + lvl * 2.1, u), -0.7 + (rnd(i + 5) - 0.5) * 0.6); c.rotation.set(t * 5 + i, i, t * 3 + i); });
    WGLOW.intensity = name === 'walletTop' ? 3 + 2 * ease(p) : name === 'walletFull' ? 2 + p : 1.6;
    WBOARD.scale.setScalar(1 + (name === 'walletTop' && p > 0.6 ? 0.04 * Math.sin(t * 20) : 0));
    if (name === 'walletFull') { const a = lerp(0.45, -0.35, k); cpos = [Math.sin(a) * 6.6, lerp(2.6, 3.5, k), Math.cos(a) * 6.6]; clook = [0, 3.0, 0]; }
  }

  // ================= INSIDE =================
  if (sh.set === 'inside') {
    scene.background = new THREE.Color(0x02040c); scene.fog = new THREE.Fog(0x02040c, 10, 30); amb.color.set(0x9ab8ff); amb.intensity = 0.7; key.intensity = 1.0; key.position.set(2, 10, -6);
    const op = name === 'doorOpen' ? ease((p - 0.05) * 2.2) : 1;
    GL.position.x = -0.9 - op * 0.85; GR.position.x = 0.9 + op * 0.85; GLIGHT.material.color.set(op > 0.05 ? 0xbfe8ff : 0x2a3a6a);
    HACKERS.forEach((h, i) => { h.g.visible = true;
      if (name === 'doorOpen') { const w = ease((p - 0.25 - i * 0.1) * 1.6); h.g.position.set((i - 1) * 0.75, 0, lerp(2.5, -2.2 + Math.abs(i - 1) * 0.4, w)); h.g.rotation.y = Math.PI; h.g.rotation.y = Math.PI;
        // walking toward camera (camera is inside, at -z): they face -z => rotation PI
        pose(h, { t: t + i, expr: i === 0 ? 'happy' : 'focus', walk: w > 0 && w < 1 ? t * 9 + i : null, blinkOff: i }); }
      else { const pos = [[1.25, -8.3, -0.7], [-1.45, -8.0, 0.6], [-2.1, -7.2, 0.8]][i]; h.g.position.set(pos[0], 0, pos[1]); h.g.rotation.y = pos[2];
        pose(h, { t: t + i, expr: 'happy', armL: i === 0 ? [-1.6, -0.2] : [-0.2, -0.2], armR: i === 0 ? [-1.9 + (p > 0.4 && p < 0.5 ? 0.25 : 0), 0.6] : [-2.6 + Math.sin(t * 8) * 0.2, 0.3], talk: 0.3 + 0.3 * Math.sin(t * 10 + i) }); } });
    // hackers come from outside the gate (z>0) - they face the camera (camera at z -6 looks +z), so rotation 0 faces +z... fix: face -z
    if (name === 'doorOpen') HACKERS.forEach(h => h.g.rotation.y = Math.PI);
    drawCon(1, name === 'console' && p > 0.45);
    CFLY.forEach((c, i) => { const u = name === 'console' ? (p - 0.5 - i * 0.04) * 2.2 : -1; c.visible = u > 0 && u < 1;
      if (c.visible) { const a = (i / CFLY.length) * Math.PI * 2; c.position.set(Math.cos(a) * (1.3 + u * 2.2), 2.6 + Math.sin(a) * (1.5 + u * 1.6), -9.2 + u * 1.2); c.rotation.set(0, 0, Math.sin(a) * 0.4); c.scale.setScalar(0.6 + u * 0.6); } });
    key.intensity = name === 'doorOpen' ? 1.6 : 1.0; key.position.set(0, 6, -9); ILIGHT.intensity = 2.5 + (name === 'console' && p > 0.45 ? 2 * Math.max(0, 1 - (p - 0.45) * 4) : 0);
    ILIGHT.color.set(name === 'console' && p > 0.45 ? 0xff5a3a : 0x4ad0ff);
  }

  // ================= HQ =================
  if (sh.set === 'hq') {
    scene.background = new THREE.Color(0x0a0c12); amb.color.set(0xe0e8ff); amb.intensity = 0.75; key.intensity = 1.2;
    const isPanic = name === 'panic'; drawAlert(Math.floor(t * 4) % 2);
    HQRED.intensity = isPanic ? 2.5 + 2 * Math.sin(t * 9) : 0;
    STAFF.forEach((s, i) => { s.g.visible = isPanic; const pos = [[-1.3, 0.2, 0.4], [0.2, 0.8, -0.1], [1.4, 0.1, -0.5]][i]; s.g.position.set(pos[0] + (i === 1 ? Math.sin(t * 3) * 0.6 : 0), 0, pos[1]); s.g.rotation.y = pos[2] + (i === 1 ? Math.sin(t * 3) * 0.5 : 0);
      pose(s, { t: t + i, expr: i === 1 ? 'shock' : 'worry', armL: i !== 1 ? [-2.9, -0.7] : [-1.6, -0.3], armR: i !== 1 ? [-2.9, 0.7] : [-2.2 + Math.sin(t * 10) * 0.4, 0.4], walk: i === 1 ? t * 10 : null, sweat: true, talk: i === 1 ? 0.6 + 0.4 * Math.sin(t * 14) : 0, blinkOff: i }); });
    ECHAIR.rotation.y = name === 'chairSpin' ? t * 1.6 : Math.PI - 0.4;
    TUMB.visible = name === 'chairSpin'; if (name === 'chairSpin') { const x = lerp(-3.2, 2.6, p); TUMB.position.set(x, 0.32 + Math.abs(Math.sin(t * 6)) * 0.12, 0.25); TUMB.rotation.z = -x * 2.2; }
    DUST.forEach((d, i) => { const u = (t * 0.05 + rnd(i)) % 1; d.position.set((rnd(i + 1) - 0.5) * 5, 0.3 + ((rnd(i + 2) * 4 + t * 0.15) % 4), -1.5 + (rnd(i + 3) - 0.5) * 4); });
    VAC.scale.setScalar(name === 'emptyOffice' ? (p > 0.35 ? 1 + 0.06 * Math.max(0, 1 - (p - 0.35) * 5) : 0.01) : 1);
  }

  // ================= COURT =================
  if (sh.set === 'court') {
    scene.background = new THREE.Color(0x0a0604); amb.color.set(0xffe8d0); amb.intensity = 0.8; key.color.set(0xffe0c0); key.intensity = 1.3;
    JUDGE.g.position.set(0, 1.25, -3.95); JUDGE.g.rotation.y = 0;
    const bang = name === 'court' ? Math.max(0, Math.sin(Math.min(p, 0.85) * Math.PI * 5)) : 0;
    pose(JUDGE, { t, expr: 'angry', armR: [-1.6 + bang * -0.9, 0.2], armL: [-0.9, -0.2], talk: name === 'verdict' ? 0.4 + 0.4 * Math.sin(t * 10) : 0 });
    if (name === 'court') { DEF.g.position.set(-0.9, 0, -0.4); DEF.g.rotation.y = Math.PI - 0.6; pose(DEF, { t, expr: 'worry', armL: [-0.3, -0.1], armR: [-0.3, 0.1], nod: -0.1, turn: 0.3 }); }
    else { DEF.g.position.set(0, 0, -0.2); DEF.g.rotation.y = 0; pose(DEF, { t, expr: 'sad', armL: [-0.2, -0.05], armR: [-0.2, 0.05], nod: 0.2 + Math.sin(t * 1.5) * 0.04 }); }
    VERD.forEach((v, i) => { v.visible = name === 'verdict'; const a = ease((p - 0.1 - i * 0.35) * 5); v.position.set(0, 3.55 - i * 1.05, 0.2); v.scale.setScalar(Math.max(0.01, a)); });
  }

  // ----- camera -----
  camera.position.set(...cpos); camera.lookAt(...clook);
  const shakeAmt = ['hookWall', 'cards130', 'panic', 'police'].includes(name) && p < 0.4 ? 0.015 : (['walletFull', 'fakeStamp'].includes(name) && p < 0.3 ? 0.02 : 0.003);
  camera.position.x += Math.sin(t * 1.7) * 0.01 + Math.sin(t * 37) * shakeAmt; camera.position.y += Math.sin(t * 2.3 + 1) * 0.01 + Math.cos(t * 41) * shakeAmt;
  camera.fov = sh.fov ?? 46; camera.updateProjectionMatrix();
  renderer.render(scene, camera);
}
window.FILM = { render };
fbKey = ''; conKey = ''; logKey = ''; wcKey = -1; monKey = ''; altKey = -1; drawCoinFace();
window.FILM_READY = true;
