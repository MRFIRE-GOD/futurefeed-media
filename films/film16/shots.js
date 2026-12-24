// ---------- shots ----------
const GRADE = { town: { warm: 0.02, bloom: 1.0, sat: 1.1, contrast: 1.05 }, dorm: { warm: 0.08, bloom: 0.8, sat: 1.12 }, screen: { bloom: 1.1, sat: 1.15, air: 0 }, friends: { warm: 0.04, bloom: 0.8, sat: 1.12 },
  net: { bloom: 1.1, sat: 1.2, air: 0, contrast: 1.06 }, hq: { warm: -0.02, bloom: 1.0, sat: 1.1 }, floor: { warm: 0.0, bloom: 0.7, sat: 1.08 }, machine: { warm: -0.04, bloom: 0.9, sat: 1.12 }, admin: { warm: 0.07, bloom: 0.5, sat: 1.08 }, room: { bloom: 0.8, sat: 1.15, warm: 0.02 } };
// cameras that depend on a screen's real position are filled in at the bottom (camFromScreen)
const S = {
  hookTree: { set: 'floor', ease: 'out', fov: 50 },
  hookCrash: { set: 'machine', antic: 0.08, c0: [1.6, 0.9, 3.2], c1: [1.3, 1.5, 5.0], l0: [0.4, 2.0, -3.2], l1: [0.4, 2.3, -3.2], fov: 56 },
  hookStudent: { set: 'dorm', c0: [1.2, 1.45, 2.6], c1: [0.8, 1.35, 2.1], l0: [0.15, 1.08, -0.35], l1: [0.12, 1.05, -0.38], fov: 46 },
  town: { set: 'town', ease: 'reveal', c0: [2.4, 7.5, 10.5], c1: [1.0, 1.75, 6.2], l0: [-0.3, 3.0, -4], l1: [0.1, 1.3, 2.2], fov: 52 },
  student: { set: 'dorm', ease: 'drift', c0: [-0.9, 1.4, 1.8], c1: [0.7, 1.35, 2.0], l0: [0.15, 1.05, -0.2], l1: [0.15, 1.05, -0.25], fov: 48 },
  note: { set: 'screen', ease: 'drift', c0: [0.25, 2.2, 7.0], c1: [0.0, 2.35, 5.9], l0: [0, 2.2, 0], l1: [0, 2.35, 0], fov: 50 },
  typeIt: { set: 'screen', c0: [-1.2, 2.6, 6.6], c1: [-0.6, 2.3, 5.2], l0: [0.3, 1.8, 0], l1: [-0.3, 2.3, 0], fov: 52 },
  tree: { set: 'screen', ease: 'out', c0: [0, 3.1, 2.2], c1: [0, 2.3, 6.2], l0: [0, 3.0, 0], l1: [0, 2.3, 0], fov: 50 },
  lights: { set: 'dorm', ease: 'drift', c0: [-0.6, 1.0, 1.7], c1: [-0.45, 1.05, 1.35], l0: [0.05, 1.22, -0.38], l1: [0.05, 1.25, -0.38], fov: 44 },
  but: { set: 'dorm', antic: 0.06, c0: [-0.75, 1.35, 1.6], c1: [-0.55, 1.25, 1.15], l0: [0.2, 1.05, -0.5], l1: [0.45, 0.95, -0.7], fov: 54 },
  names: { set: 'screen', ease: 'drift', c0: [2.2, 1.2, 5.0], c1: [1.6, 1.4, 5.0], l0: [0, 2.4, 0], l1: [0, 2.4, 0], fov: 50 },
  sendAll: { set: 'screen', antic: 0.06, c0: [0, 2.4, 5.6], c1: [0.4, 2.2, 7.6], l0: [0, 2.4, 0], l1: [0, 2.3, 1.5], fov: 54 },
  friends: { set: 'friends', ease: 'drift', c0: [-2.2, 3.0, 6.8], c1: [1.6, 3.6, 8.2], l0: [-1.2, 2.6, 0], l1: [0.8, 2.8, 0], fov: 56 },
  fanOut: { set: 'net', ease: 'reveal', c0: [7.6, 5.0, 4.6], c1: [6.8, 7.2, 5.4], l0: [6.9, 0, -1.2], l1: [6.6, 0, -1.4], fov: 54 },
  dec9: { set: 'net', c0: [8.1, 1.7, 1.4], c1: [7.5, 1.45, 0.7], l0: [6.85, 1.2, -1.8], l1: [6.85, 1.3, -1.8], fov: 50 },
  atlantic: { set: 'net', ease: 'reveal', c0: [4.5, 3.8, 3.6], c1: [-4.5, 3.4, 3.8], l0: [2.5, 1.2, -0.6], l1: [-6.2, 0.8, -0.4], fov: 54 },
  ibm: { set: 'hq', ease: 'reveal', c0: [3.4, 1.6, 13], c1: [2.2, 8.5, 11], l0: [0, 7, -2], l1: [0, 14, -2], fov: 60 },
  ibmFloor: { set: 'floor', ease: 'drift', c0: [-4.6, 2.4, 4.6], c1: [1.8, 2.2, 4.2], l0: [-2.5, 1.0, -0.4], l1: [0.8, 1.0, -0.8], fov: 54 },
  clog: { set: 'machine', ease: 'drift', c0: [-1.2, 1.2, 2.6], c1: [-0.7, 2.6, 2.4], l0: [0, 1.3, -3.2], l1: [0, 2.9, -3.2], fov: 56 },
  crash: { set: 'machine', antic: 0.1, c0: [1.9, 1.4, 2.6], c1: [2.6, 1.8, 4.2], l0: [0, 2.0, -3.2], l1: [0.2, 2.2, -3.0], fov: 58 },
  plug: { set: 'machine', antic: 0.06, c0: [-0.8, 1.65, -1.9], c1: [-0.75, 1.6, -2.25], l0: [-1.9, 1.4, -4.4], l1: [-1.9, 1.35, -4.5], fov: 54 },
  dark: { set: 'floor', ease: 'drift', c0: [1.2, 2.3, 3.0], c1: [0.2, 1.9, 2.7], l0: [-0.8, 1.2, -0.6], l1: [-0.9, 1.15, -0.6], fov: 54 },
  changed: { set: 'floor', look: { near: 2.3 }, c0: [3.2, 1.75, 1.5], c1: [3.0, 1.65, 0.6], l0: [4.6, 1.5, -1.2], l1: [4.6, 1.55, -1.2], fov: 50 },
  quote: { set: 'floor', look: { near: 2.3 }, ease: 'sine', c0: [3.4, 1.3, 1.0], c1: [3.55, 1.38, 0.6], l0: [4.5, 2.0, -1.2], l1: [4.5, 2.05, -1.2], fov: 48 },
  caught: { set: 'admin', antic: 0.05, c0: [0.3, 1.7, 3.8], c1: [0.0, 1.85, 3.1], l0: [-0.2, 1.8, -1.6], l1: [0, 2.0, -1.8], fov: 54 },
  locked: { set: 'dorm', antic: 0.08, c0: [-0.3, 1.4, 2.4], c1: [-0.15, 1.3, 2.0], l0: [0.3, 1.0, -0.1], l1: [0.32, 0.98, -0.1], fov: 50 },
  love: { set: 'screen', ease: 'sine', c0: [0.5, 2.6, 6.8], c1: [0.0, 2.45, 5.8], l0: [0, 2.45, 0], l1: [0, 2.45, 0], fov: 50 },
  same: { set: 'net', antic: 0.06, c0: [0.4, 2.5, 45.8], c1: [0.0, 2.35, 45.0], l0: [0, 2.3, 40], l1: [0, 2.3, 40], fov: 54 },
  youQ: { set: 'room', c0: [0.75, 1.35, 2.7], c1: [0.6, 1.37, 2.45], l0: [0.15, 1.3, 0], l1: [0.12, 1.35, 0], fov: 52 },
  youPick: { set: 'room', ease: 'drift', c0: [0.1, 1.55, 4.0], c1: [0.3, 1.6, 3.6], l0: [0.2, 1.75, 0.2], l1: [0.25, 1.8, 0.2], fov: 54 },
  endLoop: { set: 'floor', look: { near: 1.7 }, ease: 'drift', fov: 50 },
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
const typing = (t, k = 0) => ({ armL: [-0.95 + 0.06 * Math.sin(t * 17 + k), 0.06], armR: [-0.95 + 0.06 * Math.sin(t * 19 + 1 + k), -0.06], elL: 0.75 + 0.15 * Math.sin(t * 17 + k), elR: 0.75 + 0.15 * Math.sin(t * 19 + 1 + k) });
let SHK = 0;
// camera placed in front of a screen mesh: d metres along its normal, dy up, dx to its right
function camFromScreen(m, d, dy = 0, dx = 0) { m.updateWorldMatrix(true, false); const p = V3(); m.getWorldPosition(p); const n = V3(0, 0, 1).transformDirection(m.matrixWorld), r = V3(1, 0, 0).transformDirection(m.matrixWorld); return { c: p.clone().addScaledVector(n, d).addScaledVector(r, dx).add(V3(0, dy, 0)), l: p }; }
const HOOKT = DESKS[9]; // front row, 2nd desk: the hook terminal
{ const a = camFromScreen(HOOKT.tm.scr, 1.75, 0.5, -0.12), b = camFromScreen(HOOKT.tm.scr, 3.3, 1.0, -0.9); const v = x => [x.x, x.y, x.z];
  Object.assign(S.hookTree, { c0: v(a.c), c1: v(b.c), l0: v(a.l.clone().add(V3(0, 0.25, 0))), l1: v(b.l.clone().add(V3(0.6, 0.15, -1.4))) });
  const e0 = camFromScreen(HOOKT.tm.scr, 2.0, 0.6, -0.5), e1 = camFromScreen(HOOKT.tm.scr, 1.75, 0.5, -0.12); Object.assign(S.endLoop, { c0: v(e0.c), c1: v(e1.c), l0: v(e0.l.clone().add(V3(0.3, 0.1, -0.6))), l1: v(e1.l.clone().add(V3(0, 0.25, 0))) }); }

// ---- screen contents ----
const CODE = [['/* CHRISTMAS CARD */', '#ffe24a'], 'SAY "MERRY CHRISTMAS"', 'DO I = 1 TO 9', '  SAY TREE.I', 'END', '"QUERY NAMES"', '"SENDFILE ..."'];
const drawNote = (c, W, H, q) => { const L = [['CHRISTMA EXEC    A1', '#9a9aa6'], '', '/* BROWSING THIS  */', '/* FILE IS NO FUN */', '/* AT ALL.        */', '', ['/* JUST TYPE      */', '#ffe24a'], ['/*   CHRISTMAS    */', '#ffe24a']]; const n = Math.floor(q * L.length * 1.15); termText(c, W, H, L.slice(0, Math.max(1, n)), { fs: 78, y0: 0.1 }); };
const NAMES = ['ANNA', 'JONAS', 'MARIE', 'PROF. BERG', 'LUKAS', 'SOFIA', 'TIM', 'LENA', 'MAX'];
const drawNames = (c, W, H, hi, sent) => { c.fillStyle = '#020a04'; c.fillRect(0, 0, W, H); c.font = '500 64px "JetBrains Mono"'; c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillStyle = '#9a9aa6'; c.fillText('YOUR ADDRESS BOOK', 70, 70);
  NAMES.forEach((nm, i) => { const y = 160 + i * 88; if (i === hi) { c.fillStyle = 'rgba(255,59,80,0.35)'; c.fillRect(50, y - 40, W - 100, 80); } c.fillStyle = i < sent ? '#ffe24a' : PHOS; c.shadowColor = c.fillStyle; c.shadowBlur = 10; c.fillText(nm, 90, y); if (i < sent) { c.fillStyle = '#ff3b50'; c.textAlign = 'right'; c.fillText('SENT ✓', W - 90, y); c.textAlign = 'left'; } }); c.shadowBlur = 0; };

function render(t) {
  const { name, p, local } = shotAt(t); const sh = S[name];
  for (const k in SETS) SETS[k].visible = k === sh.set;
  sky.visible = stars.visible = false; scene.fog = null; redL.intensity = 0; warmL.intensity = 0; SHK = 0.002;
  amb.color.set(0xe4e2ff); amb.intensity = 1.0; key.color.set(0xfff4e4); key.intensity = 2.0; keyFrom(3, 8, 8, 0, 1.5, 0); rim.intensity = 1.2; rim.color.set(0x9fc8ff); rim.position.set(-5, 6, -6);
  const k = sh.ease === 'sine' ? E('sine.inOut', p) : sh.ease === 'reveal' ? E('back.out(1.2)', p) : sh.ease === 'drift' ? antic(p, 0.03) : sh.ease === 'out' ? E('expo.out', p) : antic(p, sh.antic ?? 0.035);
  camera.position.set(...lerp3(sh.c0, sh.c1, k)); camera.fov = lerp(sh.fov, sh.fov1 ?? sh.fov, k);
  const L = lerp3(sh.l0, sh.l1, k);

  // ================= TOWN =================
  if (sh.set === 'town') { scene.background = new THREE.Color(0x0a1230); sky.visible = stars.visible = true; setSky(0x050a24, 0x101c48, 0x2a3a6a); scene.fog = new THREE.Fog(0x1a2850, 14, 40);
    amb.color.set(0x9aa8e0); amb.intensity = 0.85; key.color.set(0xa8c0ff); key.intensity = 1.2; keyFrom(-4, 10, 6, 0, 0, -3); rim.color.set(0xffb060); rim.intensity = 1.0; townL.intensity = 14; townL2.intensity = 12;
    SNOWT.upd(t); TTREE.upd(t);
    const wp = E('sine.inOut', p); at(STU, 0.25, 0, lerp(-3.5, 2.6, p), 0); BOOKS.visible = true; SCARF.visible = true; pose(STU, { t, walk: t * 7.5, expr: 'happy', armR: [-0.7, 0.15], elR: 1.5, look: [0, 0.1] });
    TOWNFOLK.forEach((b, i) => { const z = [-9, -6, -12][i] + ((t * 0.9 * (i % 2 ? 1 : -1)) % 6); at(b, [-1.2, 1.3, 1.0][i], 0, z, i % 2 ? 0 : Math.PI); pose(b, { t: t + i, walk: t * 7 + i, expr: 'calm' }); });
  }

  // ================= DORM =================
  if (sh.set === 'dorm') { scene.background = new THREE.Color(0x10141e); amb.color.set(0xe0d8ff); amb.intensity = 0.75; keyFrom(-2, 5, 4, 0, 1, 0); key.intensity = 1.1; key.color.set(0xffe0c0); rim.color.set(0x60ff90); rim.intensity = 1.0; rim.position.set(3, 3, -3);
    lampL.intensity = 7; termL.intensity = 4; dormFill.intensity = 5; BLINK.intensity = 0; DSNOW.upd(t); FLAMES.forEach((f, i) => { f.scale.set(1, 1.8 + 0.3 * Math.sin(t * 23 + i * 2), 1); f.visible = i < 4; });
    const S0 = DTERM.scr; S0.flick = 0; S0.upd(t); LOCK.visible = CHAIN.visible = false; ADMD.g.visible = false; DCABLE.pulses.forEach(e => e.visible = false);
    at(STUD, 0, 0, -0.4, 0); const tw = 0.45; let o = { t, sit: true, twist: tw, expr: 'focus', look: [0.55, -0.25], ...typing(t) };
    if (name === 'hookStudent') { S0.draw('tr' + Math.floor(t * 3), (c, W, H) => drawTree(c, W, H, 9, t, 1)); const pr = E('back.out(2)', clamp((p - 0.25) / 0.3)); o = { t, sit: true, twist: tw, expr: 'happy', look: [0.2, 0.0], turn: -0.15, armL: [-0.4, -0.1], armR: [lerp(-0.6, -1.25, pr) + 0.25 * hit(p, 0.55, 0.25), -0.15], elR: lerp(0.6, 0.4, pr), pointR: pr }; termL.intensity = 4 + 3 * Math.sin(t * 9) ** 2; BLINK.intensity = 2; }
    if (name === 'student') { const n = Math.floor(p * 9); S0.draw('cd' + n, (c, W, H) => termText(c, W, H, CODE.slice(0, n), { fs: 34, y0: 0.1 })); o.expr = p > 0.6 ? 'happy' : 'focus'; }
    if (name === 'lights') { S0.draw('tr' + Math.floor(t * 3), (c, W, H) => drawTree(c, W, H, 9, t, 1)); o = { t, sit: true, twist: tw, expr: 'happy', look: [0.75, -0.15], armL: [-0.5, -0.1], armR: [-0.5, 0.1], elL: 1.3, elR: 1.3, nod: 0.03 * Math.sin(t * 3), tilt: 0.08 * Math.sin(t * 2) };
      const ph = Math.floor(t * 3) % 4; BLINK.color.set([0xff3b50, 0xffd84a, 0x4aa8ff, 0x5aff7a][ph]); BLINK.intensity = 6; termL.intensity = 2; }
    if (name === 'but') { S0.draw('tr' + Math.floor(t * 3), (c, W, H) => drawTree(c, W, H, 9, t, 1)); const hb = E('back.out(1.6)', clamp((p - 0.55) / 0.2)); o = { t, sit: true, twist: tw, expr: p > 0.55 ? 'worry' : 'happy', look: [lerp(0.75, 0.9, hb), lerp(-0.15, -0.5, hb)], turn: 0.25 * hb, armL: [-0.5, -0.1], armR: [-0.5, 0.1], elL: 1.3, elR: 1.3 };
      lampL.intensity = 2.5; dormFill.intensity = 1.5; redL.color.set(0xff2a3a); redL.position.set(1.0, 1.1, -1.2); redL.distance = 5; redL.intensity = 12 + 4 * Math.sin(t * 14); DCABLE.pulses.forEach((e, i) => { const q = ((t * 0.9 + i / 6) % 1); e.visible = true; const pt = DCABLE.curve.getPointAt(q), pt2 = DCABLE.curve.getPointAt(Math.min(1, q + 0.01)); e.position.copy(pt); e.lookAt(pt2); }); }
    if (name === 'locked') { termL.intensity = 1.5; lampL.intensity = 5; const sl = E('back.out(1.4)', clamp((p - 0.1) / 0.25)); S0.draw('lk' + (p > 0.3 ? 1 : 0), (c, W, H) => p > 0.3 ? termText(c, W, H, [['USERID', '#ff3b50'], ['BLOCKED', '#ff3b50']], { fs: 120, y0: 0.32, align: 'center', bg: '#1a0204' }) : drawTree(c, W, H, 9, 0.2, 1)); S0.flick = p > 0.3 ? 0.6 : 0;
      const tp = camFromScreen(S0, 0.02, -0.02, 0); LOCK.visible = CHAIN.visible = true; LOCK.scale.setScalar(0.6); CHAIN.scale.setScalar(0.62); LOCK.position.copy(tp.c).add(V3(0, lerp(0.9, -0.09, sl), 0)); LOCK.lookAt(camera.position); CHAIN.position.copy(tp.c).add(V3(0, lerp(1.2, -0.12, sl), 0)); CHAIN.quaternion.copy(DTERM.getWorldQuaternion(new THREE.Quaternion())); CHAIN.rotateZ(0.5); CHAIN.translateZ(0.03);
      SHK = 0.002 + 0.02 * hit(p, 0.33, 0.25); o = { t, sit: true, twist: tw * 0.6, expr: p > 0.33 ? 'shock' : 'focus', look: [0.5, -0.1], armL: p > 0.33 ? [-1.6, -0.4] : [-0.9, 0.05], armR: p > 0.33 ? [-1.6, 0.4] : [-0.9, -0.05], elL: 1.2, elR: 1.2, lean: p > 0.33 ? -0.1 : 0, squash: 0.05 * hit(p, 0.33, 0.3) }; redL.color.set(0xff2a3a); redL.position.set(0.3, 1.1, 0.4); redL.distance = 3; redL.intensity = p > 0.3 ? 3 : 0; }
    pose(STUD, o); S0.upd(t);
  }

  // ================= SCREEN (giant terminal) =================
  if (sh.set === 'screen') { scene.background = new THREE.Color(0x06080e); amb.color.set(0xb8c8d8); amb.intensity = 0.6; keyFrom(2, 6, 6, 0, 1.5, 0); key.intensity = 1.0; rim.color.set(0x60ff90); rim.intensity = 0.8; scrL.color.set(0x60ff90); scrL.intensity = 8;
    BIGS.flick = 0; ENTER.position.y = 0.16; SCRENV.forEach(e => e.visible = false);
    if (name === 'note') BIGS.draw('nt' + Math.floor(p * 12), (c, W, H) => drawNote(c, W, H, p));
    if (name === 'typeIt') { const word = 'christmas', n = Math.floor(clamp((p - 0.04) / 0.36) * word.length + 0.001), cur = Math.floor(t * 4) % 2; BIGS.draw('ty' + n + cur, (c, W, H) => termText(c, W, H, [['Ready;', '#9a9aa6'], word.slice(0, n) + (cur ? '█' : ' ')], { fs: 120, y0: 0.2 }));
      const kp = Math.floor(clamp((p - 0.04) / 0.36) * word.length * 1.0); KEYS.forEach((kk, i) => { kk.position.y = 0.17 - Math.floor(i / 13) * 0.02 - ((i * 7 + kp) % KEYS.length === 3 && p < 0.42 ? 0.04 * Math.abs(Math.sin(t * 20)) : 0); });
      ENTER.position.y = 0.16 - 0.07 * clamp(1 - Math.abs(p - 0.78) / 0.07); scrL.intensity = 8 + 10 * hit(p, 0.8, 0.2); }
    if (name === 'tree') { const n = Math.floor(clamp(p / 0.55) * 9); BIGS.draw('tree' + n + Math.floor(t * 3), (c, W, H) => drawTree(c, W, H, n, t, 1)); scrL.intensity = 10; }
    if (name === 'names' || name === 'sendAll') { const hi = name === 'names' ? Math.floor(p * 9) % 9 : -1, sent = name === 'sendAll' ? Math.floor(clamp(p / 0.6) * 9.4) : 0; BIGS.draw('nm' + hi + '_' + sent, (c, W, H) => drawNames(c, W, H, hi, sent)); scrL.color.set(name === 'names' ? 0xff5a6a : 0x60ff90);
      if (name === 'sendAll') SCRENV.forEach((e, i) => { const q = (p - i * 0.045) / 0.45; e.visible = q > 0 && q < 1; if (!e.visible) return; const a = rnd(i) * 6.28; e.position.set(Math.cos(a) * 3.2 * q, 2.4 + Math.sin(a) * 1.8 * q + 0.5 * q, 0.2 + q * 6.5); e.rotation.set(t * 3 + i, t * 2 + i, 0.3 * i); }); }
    if (name === 'love') { scrL.color.set(0xffd8e0); BIGS.draw('lv' + (p > 0.5 ? 1 : 0), (c, W, H) => drawInbox(c, W, H, p)); }
    BIGS.upd(t);
  }

  // ================= FRIENDS =================
  if (sh.set === 'friends') { scene.background = new THREE.Color(0x0c1430); sky.visible = stars.visible = true; setSky(0x050a24, 0x101c48, 0x2a3a6a); amb.color.set(0xd8d0ff); amb.intensity = 0.85; keyFrom(2, 9, 8, 0, 3, 0); key.intensity = 1.4; rim.color.set(0xffb060); rim.intensity = 0.8; FSNOW.upd(t);
    const order = [4, 3, 5, 1, 7, 0, 2, 6, 8];
    FROOMS.forEach((R, i) => { const on = clamp((p - order.indexOf(i) * 0.085) / 0.08), lit = on > 0; at(R.b, -0.15, 0, -0.2, 0); R.pl.intensity = lit ? 1.8 : 0.9; R.pl.color.set(0xffd2a0);
      R.tm.scr.draw(lit ? 'tr' + Math.floor(t * 3) : 'rd', (c, W, H) => lit ? drawTree(c, W, H, 9, t + i, 0, 1.25) : termText(c, W, H, [['Ready;', '#9a9aa6'], 'christmas█'], { fs: 56 })); R.tm.scr.upd(t);
      pose(R.b, lit ? { t: t + i, sit: true, twist: 0.4, expr: 'happy', look: [0.6, -0.2], ...(on >= 1 && (t * 2 + i) % 2 > 1 ? typing(t, i) : { armL: [-0.6, -0.1], armR: [-0.6, 0.1], elL: 1.2, elR: 1.2 }) } : { t: t + i, sit: true, twist: 0.4, expr: 'focus', look: [0.6, -0.2], ...typing(t, i) }); });
    FENV.forEach((e, i) => { const a = order[i % 9], b = order[(i + 1 + i % 3) % 9], q = ((p - (i % 9) * 0.085 - 0.06) / 0.25); e.visible = q > 0 && q < 1; if (!e.visible) return; const A = FROOMS[a].g.position, B = FROOMS[b].g.position; e.position.set(lerp(A.x, B.x, q), lerp(A.y, B.y, q) + 1.2 + 0.8 * Math.sin(q * Math.PI), 1.15 + 0.4 * Math.sin(q * Math.PI)); e.rotation.set(0.2, t * 4 + i, 0.1); });
  }

  // ================= NET (map) =================
  if (sh.set === 'net') { scene.background = new THREE.Color(0x02040c); sky.visible = stars.visible = true; setSky(0x01020a, 0x030614, 0x050a1c); amb.color.set(0x9ab0ff); amb.intensity = 0.7; keyFrom(3, 8, 6, 3, 0, 0); key.intensity = 1.2; rim.color.set(0xC6FF3D); rim.intensity = 1.0; netL.intensity = 6;
    netL.position.set(L[0], 4, L[2] + 2); DEC9.visible = ATLB.visible = MAGN.visible = false; SAME.visible = name === 'same'; TRAILS.forEach((l, i) => drawArc(i, 'clausthal', 'clausthal', 0, 0));
    Object.values(NODES).forEach((n, i) => { n.rg.scale.setScalar(1 + 0.4 * ((t * 1.2 + i * 0.3) % 1)); n.rg.material.opacity = 0.6 * (1 - ((t * 1.2 + i * 0.3) % 1)); n.tw.scale.y = 1; });
    let clock = -1; if (name === 'fanOut') clock = p * 1.05; if (name === 'dec9') clock = 0.25 + p * 0.3; if (name === 'atlantic') clock = 1.2;
    if (clock >= 0) EDGES.forEach((E_, i) => { const q = (clock - E_[2]) / 0.2; drawArc(i, E_[0], E_[1], clamp(q, 0, 1) * (q > 0 ? 1 : 0) + (q <= 0 ? 0 : 0), 0.5 + 0.25 * E_[3]); if (q > 1) NENV[i].visible = false; });
    if (name === 'atlantic') ATL.forEach((A, j) => { const q = (p - A[2]) / 0.45; drawArc(EDGES.length + j, A[0], A[1], clamp(q), 1.2 + 0.25 * (j % 3)); if (q > 1) NENV[EDGES.length + j].visible = false; NENV[EDGES.length + j].scale.setScalar(1.3); });
    if (name === 'atlantic') { ATLB.visible = p > 0.45; pop(ATLB, (p - 0.45) / 0.12, 0.55); ATLB.position.set(-6.0, 1.9, -0.6); ATLB.lookAt(camera.position); }
    if (name === 'dec9') { const cl = NODES.clausthal; cl.tw.scale.y = 1 + 1.5 * hit(p, 0.15, 0.4) + 0.3 * Math.sin(t * 8); DEC9.visible = true; pop(DEC9, (p - 0.1) / 0.14, 0.5); DEC9.position.set(6.6, 1.95, -2.0); DEC9.lookAt(camera.position);
      MAGN.visible = true; const mq = E('power3.out', clamp(p / 0.4)); MAGN.position.set(lerp(7.8, 6.85, mq), 0.75 + 0.03 * Math.sin(t * 3), lerp(-0.6, -1.6, mq)); MAGN.lookAt(camera.position); MAGN.rotateZ(0.3); }
    if (name === 'same') { netL.position.set(0, 4, 42); netL.intensity = 8; BOOKL.visible = false; pop(CARD87, p / 0.15, 1); pop(CARD00, (p - 0.08) / 0.15, 1); CARD87.position.set(-0.85, 2.3 + 0.04 * Math.sin(t * 2), 0); CARD00.position.set(0.85, 2.3 + 0.04 * Math.sin(t * 2 + 1), 0); CARD87.rotation.z = 0.05; CARD00.rotation.z = -0.05;
      pop(SAMESTAMP, (p - 0.45) / 0.1, 1); SHK = 0.002 + 0.018 * hit(p, 0.47, 0.25); SENV.forEach((e, i) => { const q = ((p - 0.15 - (i % 5) * 0.08) / 0.3); e.visible = q > 0 && q < 1; if (!e.visible) return; const sx = i < 5 ? -0.85 : 0.85; e.position.set(lerp(sx, sx * 0.25, q) + 0.2 * Math.sin(i), lerp(1.6, 0.95, q), 0.3); e.rotation.set(0.2, t * 3 + i, 0.2); }); }
  }

  // ================= HQ (tower) =================
  if (sh.set === 'hq') { scene.background = new THREE.Color(0x0a1230); sky.visible = stars.visible = true; setSky(0x050a24, 0x101c48, 0x2a3a6a); scene.fog = new THREE.Fog(0x1a2850, 20, 70); amb.color.set(0x9aa8e0); amb.intensity = 0.9; key.color.set(0xa8c0ff); key.intensity = 1.3; keyFrom(-8, 20, 14, 0, 8, -4); rim.color.set(0x5aff7a); rim.intensity = 0.8; hqL.intensity = 18; HQSNOW.upd(t);
    TGRN.forEach(m => { m.visible = m.k < p * 1.3; }); HQENV.forEach((e, i) => { const q = ((t * 0.55 + rnd(i) * 1.0) % 1); const tx = -4.2 + (i % 9) * 1.05, ty = 1.6 + (Math.floor(i / 9) % 12) * 1.7 + 2; e.visible = true; e.position.set(lerp(-14 + rnd(i + 1) * 6, tx, q), lerp(24 + rnd(i + 2) * 8, ty, q) + 2 * Math.sin(q * Math.PI), lerp(14, -1.9, q)); e.rotation.set(t * 2 + i, t * 3, i); e.scale.setScalar(1.8); });
  }

  // ================= FLOOR (office) =================
  if (sh.set === 'floor') { scene.background = new THREE.Color(0x14161f); amb.color.set(0xe8ecff); amb.intensity = 0.9; keyFrom(2, 9, 6, 0, 1, -1); key.intensity = 1.3; rim.color.set(0x9fc8ff); rim.intensity = 0.9; fluoL.intensity = 16; floRed.intensity = 0; winL.intensity = 4; FWSNOW.upd(t);
    const alarm = name === 'hookTree' || name === 'endLoop', dark = name === 'dark'; FLUO.forEach(m => m.visible = !dark); beamF.material.opacity = 0; BEACON.dome.material.color.setRGB(alarm ? 3 : 0.6, alarm ? 0.3 : 0.1, alarm ? 0.3 : 0.1);
    if (alarm) { floRed.intensity = 10 + 8 * Math.sin(t * 9); BEACON.rotation.y = t * 9; beamF.material.opacity = 0.14; beamF.rotation.set(0, t * 9, Math.PI / 2); amb.color.set(0xffd0d0); }
    if (dark) { fluoL.intensity = 0; amb.intensity = 0.35; amb.color.set(0x8090c0); key.intensity = 0.35; winL.intensity = 6; floRed.intensity = 2; }
    QUOTE.visible = false; PAPERS.forEach(pp => pp.visible = false);
    DESKS.forEach((D, i) => { const scrn = D.tm.scr; let mode = 'mail'; if (alarm || name === 'changed' || name === 'quote') mode = 'tree'; if (dark) mode = 'off';
      if (name === 'ibmFloor') mode = (D.q + (2 - D.r) * 0.6) / 5 < p * 1.25 ? 'tree' : 'mail';
      scrn.draw(mode === 'tree' ? 'tr' + Math.floor(t * 3) : mode, (c, W, H) => mode === 'tree' ? drawTree(c, W, H, 9, t + i, 0, 1.25) : mode === 'off' ? (c.fillStyle = '#050605', c.fillRect(0, 0, W, H)) : termText(c, W, H, ['MAIL  (' + (3 + i % 4) + ')', 'MEMO  Q4 PLAN', 'REPORT  DRAFT', 'MEETING 10:30'], { fs: 50 })); scrn.bright = mode === 'off' ? 0.2 : 1.25; scrn.upd(t);
      at(D.b, -0.12, 0, -0.55, 0); const ex = mode === 'tree' && (alarm || name === 'ibmFloor') ? (alarm ? 'shock' : (i % 3 ? 'happy' : 'worry')) : dark ? (i % 2 ? 'sad' : 'angry') : 'focus';
      const up = alarm && i % 3 === 0; if (dark && i === 9) { const th = E('back.out(1.8)', clamp((p - 0.35) / 0.2)); pose(D.b, { t, sit: true, twist: 0.2, expr: p > 0.6 ? 'sad' : 'angry', look: [0.3, 0.1], armL: [lerp(-0.9, -2.2, th), -0.4], armR: [lerp(-0.9, -2.2, th), 0.4], elL: lerp(1.2, 0.4, th), elR: lerp(1.2, 0.4, th), lean: -0.06 * th }); return; }
      pose(D.b, alarm ? { t: t + i, sit: true, twist: 0.2, expr: ex, look: [0.2, 0.1], armL: up ? [-2.4, -0.3] : [-1.1, -0.3], armR: up ? [-2.4, 0.3] : [-1.1, 0.3], elL: up ? 0.4 : 1.4, elR: up ? 0.4 : 1.4, lean: -0.08, sweat: true }
        : dark ? { t: t + i, sit: true, twist: 0.2, expr: ex, look: [0.3, -0.3], armL: i % 2 ? [-0.3, -0.2] : [-1.5, -0.5], armR: i % 2 ? [-0.3, 0.2] : [-1.5, 0.5], elL: 1.2, elR: 1.2, nod: i % 2 ? 0.25 : -0.05 }
        : { t: t + i, sit: true, twist: 0.45, expr: ex, look: [0.5, -0.2], ...(mode === 'tree' ? { armL: [-0.7, -0.1], armR: [-0.7, 0.1], elL: 1.3, elR: 1.3 } : typing(t, i)) }); });
    if (alarm || dark) PAPERS.forEach((pp, i) => { const q = ((t * (0.25 + rnd(i) * 0.25) + rnd(i + 4)) % 1); pp.visible = true; pp.position.set(-4 + rnd(i) * 8 + 0.6 * Math.sin(t + i), lerp(3.6, 0.1, q) * (dark ? 1 : 1), -3.5 + rnd(i + 9) * 6); pp.rotation.set(t * (1 + rnd(i)) + i, t * 0.7 + i, t * 1.3); if (pp.position.distanceTo(camera.position) < 2.2) pp.visible = false; });
    at(RES, 4.6, 0, -1.25, -0.9); const rq = name === 'changed' ? E('back.out(1.6)', clamp((p - 0.08) / 0.3)) : 1;
    pose(RES, name === 'quote' ? { t, expr: 'worry', armL: [-0.35, -0.12], armR: [-1.0, 0.25], elR: 1.6, look: [0.0, 0.05], nod: -0.05 + 0.03 * Math.sin(t * 2), talk: 0.4, noSync: false } : { t, expr: rq > 0.5 ? 'shock' : 'focus', turn: lerp(0.9, 0, rq), look: [lerp(0.8, 0, rq), 0], armL: [-0.2, -0.1], armR: [-0.2, 0.1], lean: -0.03 });
    if (name === 'quote') { QUOTE.visible = true; pop(QUOTE, (p - 0.05) / 0.14, 0.5); QUOTE.position.set(4.35, 2.6, -1.0); QUOTE.lookAt(camera.position); }
    if (name === 'changed' || name === 'quote') { fluoL.intensity = 8; winL.intensity = 9; }
  }

  // ================= MACHINE =================
  if (sh.set === 'machine') { scene.background = new THREE.Color(0x0c1220); amb.color.set(0xc8d8ff); amb.intensity = 0.8; keyFrom(3, 8, 5, 0, 1.5, -2); key.intensity = 1.3; rim.color.set(0x3de8ff); rim.intensity = 1.1; macL.intensity = 14; macRed.intensity = 0; tubeL.intensity = 4;
    const burst = name === 'crash' || name === 'hookCrash', off = name === 'plug' ? clamp((p - 0.35) / 0.4) : 0, fill = name === 'clog' ? 0.25 + 0.75 * p : burst ? 1 : 0.2;
    CABS.forEach((C, i) => { const dead = off > 0 && (i % 5) / 5 < off * 1.1; C.lights.forEach((l, k) => { l.visible = !dead && (Math.floor(t * (name === 'clog' || burst ? 12 : 4) + k * 3 + i) % 3 !== 0); }); C.reels.forEach((r, k) => { r.rotation.z = dead ? r.rotation.z : -t * (name === 'clog' ? 9 : 3) * (k ? 1 : 1.3); }); });
    GLASS.visible = !burst || p < (name === 'hookCrash' ? 0.12 : 0.18); TENV.forEach((e, i) => { const lvl = (i / TENV.length); e.visible = lvl < fill && !(burst && p > (name === 'hookCrash' ? 0.12 : 0.18)); e.position.set(0.5 * Math.sin(i * 2.4) * (0.4 + rnd(i) * 0.6), 0.45 + lvl * 2.9 + 0.02 * Math.sin(t * 9 + i), 0.5 * Math.cos(i * 2.4) * (0.4 + rnd(i) * 0.6)); e.rotation.set(0.3 * Math.sin(i), i, 0.5 * Math.cos(i * 1.7) + (name === 'clog' ? 0.2 * Math.sin(t * 7 + i) : 0)); });
    const b0 = name === 'hookCrash' ? 0.12 : 0.18; BURST.forEach((e, i) => { const q = burst ? (p - b0) / 0.7 : -1; e.visible = q > 0; if (!e.visible) return; const a = rnd(i) * 6.283, el = rnd(i + 5) * 1.2 - 0.2, sp = 2.5 + rnd(i + 2) * 3, qq = E('expo.out', q) * sp; e.position.set(Math.cos(a) * Math.cos(el) * qq, 1.9 + Math.sin(el) * qq - 1.5 * q * q, -3.2 + Math.sin(a) * Math.cos(el) * qq); e.rotation.set(t * 5 + i, t * 3 + i, i); });
    NEEDLE.rotation.z = name === 'clog' ? lerp(1.2, -1.5, E('power2.in', p)) + 0.06 * Math.sin(t * 30) : burst ? -1.7 + 0.08 * Math.sin(t * 40) : 1.0;
    DOWN.visible = burst; if (burst) { pop(DOWN, (p - (name === 'hookCrash' ? 0.22 : 0.42)) / 0.12, 1); DOWN.position.set(0, 3.0, -0.5); DOWN.lookAt(camera.position); DOWN.rotateZ(0.08); macRed.intensity = 10 + 8 * Math.sin(t * 10); amb.color.set(0xffc8c8); SHK = 0.004 + 0.03 * hit(p, b0, 0.35);
      SPARKS.position.set(0.5, 2.6, -2.5); SPARKS.rotation.set(0, 0, 2.5); SPARKS.upd(t, 1, 1.6, 0.7, 0.25); } else SPARKS.upd(t, 0);
    if (name === 'clog') { macRed.intensity = 4 * p * (0.5 + 0.5 * Math.sin(t * 8)); SHK = 0.002 + 0.004 * p; }
    if (off > 0) { macL.intensity = lerp(14, 1.2, off); amb.intensity = lerp(0.8, 0.3, off); tubeL.intensity = lerp(4, 0, off); key.intensity = lerp(1.3, 0.4, off); }
    QLBL.visible = name !== 'plug' && !burst;
    // operator
    const pull = name === 'plug' ? antic(clamp((p - 0.08) / 0.32), 0.18) : 0; ARM.rotation.x = lerp(-0.6, 1.0, pull);
    if (name === 'plug') { at(OP, -2.25, 0, -4.2, 0.5); pose(OP, { t, expr: p < 0.35 ? 'angry' : 'worry', armR: [lerp(-2.0, -0.9, pull), lerp(0.25, 0.1, pull)], elR: lerp(0.5, 0.9, pull), armL: [lerp(-1.9, -0.8, pull), -0.3], elL: 0.6, lean: lerp(-0.05, 0.12, pull), look: [-0.4, 0.1], turn: -0.3 }); }
    else { at(OP, burst ? -1.6 : -1.5, 0, burst ? -1.6 : -1.4, burst ? 0.5 : 0.5); pose(OP, burst ? { t, expr: 'shock', armL: [-2.2, -0.5], armR: [-2.2, 0.5], elL: 0.5, elR: 0.5, lean: -0.12, look: [-0.6, 0.4], sweat: true } : { t, expr: name === 'clog' ? 'worry' : 'focus', look: [0.5, 0.6], nod: -0.25, armL: [-0.3, -0.15], armR: [-1.1, 0.3], elR: 1.5 }); }
    MOPS.forEach((b, i) => { at(b, burst ? [-2.5, 2.6][i] : [-2.0, 2.1][i], 0, burst ? [-1.2, -1.4][i] : [0.2, 0.6][i], [0.6, -0.7][i]); pose(b, burst ? { t: t + i, expr: 'shock', armL: [-1.8, -0.4], armR: [-1.8, 0.4], lean: -0.1, look: [0, 0.3] } : { t: t + i, expr: name === 'plug' ? 'sad' : 'worry', look: [0, 0.4], nod: -0.2 }); });
  }

  // ================= ADMIN =================
  if (sh.set === 'admin') { scene.background = new THREE.Color(0x2a2018); amb.color.set(0xfff0d8); amb.intensity = 1.0; keyFrom(2, 7, 6, 0, 1.4, -1); key.intensity = 1.5; rim.color.set(0xffd080); rim.intensity = 1.0; admL.intensity = 10;
    drawAMap(p); AMAP.upd(t); const pq = E('bounce.out', clamp((p - 0.5) / 0.22)); PIN.visible = p > 0.5; const [mx, my] = [(CITY.clausthal[0] + 95) / 125 * 2.6 - 1.3, (65 - CITY.clausthal[1]) / 40 * 1.7]; PIN.position.set(mx, 2.25 + 0.85 - my + lerp(0.6, 0, pq) - 0.15, -2.0); PIN.rotation.x = 0.9;
    FOUND.visible = p > 0.68; pop(FOUND, (p - 0.68) / 0.1, 1); FOUND.position.set(-0.55, 3.35, -1.95); FOUND.rotation.z = 0.12; SHK = 0.002 + 0.015 * hit(p, 0.7, 0.2);
    at(ADM, -0.75, 0, -1.1, 0.5); pose(ADM, { t, expr: p > 0.6 ? 'angry' : 'focus', armR: [lerp(-0.4, -2.0, E('back.out(1.6)', clamp((p - 0.35) / 0.2))), 0.35], elR: 0.2, pointR: p > 0.4 ? 1 : 0, armL: [-0.2, -0.15], look: [0.8, 0.4], turn: 0.35 });
    at(COLL, 1.25, 0, -0.6, -0.6); pose(COLL, { t: t + 3, expr: p > 0.65 ? 'shock' : 'worry', armL: [-1.0, -0.2], armR: [-1.0, 0.2], elL: 1.4, elR: 1.4, look: [-0.7, 0.4], turn: -0.3 });
  }

  // ================= ROOM =================
  if (sh.set === 'room') { scene.background = new THREE.Color(0x14123a); amb.color.set(0xe0d8ff); amb.intensity = 0.95; keyFrom(3, 7, 7, 0, 1.5, -1); key.intensity = 1.3; rim.color.set(0xb04aff); rim.intensity = 1.4; roomL.intensity = 7; roomP.intensity = 4; RTREE.upd(t); RSNOW.upd(t);
    at(YOU, 0.2, 0.07, -0.05, 0); PHS.visible = false; BYES.visible = BNO.visible = false; YPH.scr.material.color.set(0xffffff);
    if (name === 'youQ') { const lk = p > 0.3; pose(YOU, { t, sit: true, expr: lk ? 'smirk' : 'calm', armR: [-1.05, 0.15], elR: 1.6, armL: [-0.3, -0.15], nod: lk ? -0.02 : 0.32, look: lk ? [0, 0.05] : [0.1, -0.7], tilt: lk ? 0.1 : 0 });
      PHS.visible = true; pop(PHS, p / 0.15, 0.6); PHS.position.set(-0.12, 1.8, 0.5); PHS.lookAt(camera.position); PHS.rotateZ(0.06); PHS.draw('ph', (c, W, H) => { c.fillStyle = '#101018'; c.fillRect(0, 0, W, H); c.fillStyle = '#2a2a3a'; c.fillRect(0, 0, W, 80); c.fillStyle = '#fff'; c.font = '700 34px Inter'; c.textAlign = 'center'; c.fillText('Anna', W / 2, 52);
        c.fillStyle = '#3a8a4a'; rr(c, 24, 130, W - 70, 250, 30); c.fill(); c.fillStyle = '#fff'; c.font = '600 36px Inter'; c.textAlign = 'left'; ['Merry Christmas!', 'Open my card:', 'just type', 'CHRISTMAS'].forEach((l, i) => { c.font = i === 3 ? '700 46px Space Grotesk' : '600 36px Inter'; c.fillStyle = i === 3 ? '#ffe24a' : '#fff'; c.fillText(l, 50, 185 + i * 52); });
        c.fillStyle = '#2a2a3a'; rr(c, 24, H - 110, W - 48, 80, 40); c.fill(); c.fillStyle = '#9a9aa6'; c.font = '600 32px Inter'; c.fillText('Message…', 60, H - 60); }); PHS.upd(t); }
    if (name === 'youPick') { pose(YOU, { t, sit: true, expr: 'happy', armL: [-1.3 + 0.12 * Math.sin(t * 3), -0.45], elL: 1.0, armR: [-1.3 + 0.12 * Math.sin(t * 3 + 1), 0.45], elR: 1.0, turn: 0.25 * Math.sin(t * 2.2), look: [0, 0.1] });
      pop(BYES, (p - 0.08) / 0.15, 1); BYES.position.set(-0.1, 2.15, 0.3); BYES.rotation.z = 0.08; pop(BNO, (p - 0.28) / 0.15, 1); BNO.position.set(0.65, 1.85, 0.35); BNO.rotation.z = -0.08; }
  }

  camera.position.x += Math.sin(t * 1.7) * 0.008 + Math.sin(t * 37) * SHK; camera.position.y += Math.sin(t * 2.3 + 1) * 0.008 + Math.cos(t * 41) * SHK;
  camera.lookAt(L[0] + Math.sin(t * 37) * SHK * 0.5, L[1], L[2]); camera.updateProjectionMatrix();
  SHOOT(t, S, L, { ...GRADE[sh.set] });
}
window.FILM = { render };
window.FILM_READY = true;
