
// ---------- shots ----------
const S = {
  floorRed:   { set: 'floor', c0: [0.5, 3.0, 8.2], c1: [0.2, 3.1, 7.2], l0: [0, 3.4, -8], l1: [0, 3.5, -8], fov: 54 },
  counterHook:{ set: 'floor', c0: [-1.0, 6.4, 5.0], c1: [-0.2, 7.0, 3.2], l0: [0, 8.1, -9], l1: [0, 8.3, -9], fov: 50 },
  rackHook:   { set: 'servers', c0: [-0.9, 1.7, 3.0], c1: [0.2, 1.65, -3.6], l0: [2.0, 1.5, -7.9], l1: [2.0, 1.5, -7.9], fov: 46 },
  zombieHook: { set: 'void', c0: [0.6, 1.4, 4.6], c1: [0.2, 1.4, 3.7], l0: [0, 1.2, 0], l1: [0, 1.3, 0], fov: 46 },
  exterior:   { set: 'street', c0: [2, 1.4, 16], c1: [0.5, 4.2, 11], l0: [0, 6.5, -10], l1: [0, 6.8, -10], fov: 50 },
  floorWide:  { set: 'floor', c0: [-6, 8.5, 7], c1: [3, 6.5, 7.5], l0: [0, 1.5, -3], l1: [0, 1.6, -3.5], fov: 52 },
  techWalk:   { set: 'servers', c0: [0.8, 1.9, -6.6], c1: [0.6, 1.85, -5.9], l0: [0, 1.25, 0], l1: [0, 1.25, -1], fov: 46 },
  install:    { set: 'servers', c0: [0.3, 3.7, 4.0], c1: [-0.2, 3.3, 2.6], l0: [0, 1.0, -5], l1: [0, 1.0, -5.5], fov: 52 },
  skipped:    { set: 'servers', c0: [-1.4, 1.6, -4.0], c1: [-0.5, 1.65, -5.9], l0: [2.0, 1.6, -7.9], l1: [2.0, 1.7, -7.9], fov: 46 },
  crate:      { set: 'void', c0: [2.2, 3.0, 5.6], c1: [1.4, 2.6, 4.6], l0: [0, 0.9, 0], l1: [0, 1.0, 0], fov: 48 },
  sleep:      { set: 'void', c0: [-0.6, 2.0, 4.2], c1: [-0.3, 1.9, 3.6], l0: [0, 1.3, 0.2], l1: [0, 1.3, 0.2], fov: 46 },
  switch:     { set: 'void', c0: [7.6, 2.4, 4.6], c1: [6.4, 2.2, 3.6], l0: [4.2, 1.9, -1.2], l1: [4.2, 1.9, -1.2], fov: 48 },
  twitch:     { set: 'void', c0: [-1.7, 2.5, 4.4], c1: [-1.2, 2.4, 3.8], l0: [0, 1.55, 0], l1: [0, 1.6, 0], fov: 46 },
  inbox:      { set: 'floor', c0: [-20.3, 1.55, 1.9], c1: [-20.4, 1.5, 1.45], l0: [-20.9, 1.45, -1.35], l1: [-20.9, 1.45, -1.35], fov: 50 },
  ignore:     { set: 'floor', c0: [-19.3, 1.9, 4.6], c1: [-19.6, 1.8, 3.8], l0: [-19.8, 1.35, -1.0], l1: [-19.8, 1.35, -1.0], fov: 48 },
  clock:      { set: 'street', c0: [0.8, 10.0, -4.2], c1: [0.2, 10.5, -5.7], l0: [0, 10.6, -8.55], l1: [0, 10.6, -8.55], fov: 40 },
  wake:       { set: 'void', c0: [0, 1.4, 6.2], c1: [0, 1.4, 4.6], l0: [0, 1.4, 0], l1: [0, 1.5, 0], fov: 50 },
  spray:      { set: 'void', c0: [-1.0, 1.6, 6.4], c1: [-0.5, 1.5, 5.4], l0: [0, 1.3, 0], l1: [0, 1.3, 0], fov: 50 },
  tickers:    { set: 'floor', c0: [1.6, 2.8, 6.5], c1: [0.8, 3.0, 5.0], l0: [0, 2.8, -9], l1: [0, 3.0, -9], fov: 52 },
  engineers:  { set: 'servers', c0: [0, 1.7, 4.2], c1: [0, 1.75, 3.0], l0: [0, 1.2, -4], l1: [0, 1.2, -4], fov: 48 },
  pull:       { set: 'servers', c0: [0.6, 4.0, 4.8], c1: [0, 3.6, 3.6], l0: [0, 1.0, -4.5], l1: [0, 1.0, -4.5], fov: 50 },
  worse:      { set: 'servers', c0: [0, 1.7, 3.2], c1: [0, 1.75, 0.6], l0: [0, 1.5, -11], l1: [0, 1.5, -11], fov: 50 },
  giant:      { set: 'void', c0: [0.5, 0.6, 9.0], c1: [-0.5, 0.5, 10.5], l0: [0, 3.6, 0], l1: [0, 3.9, 0], fov: 54 },
  money:      { set: 'floor', c0: [0, 2.2, 6.0], c1: [0.6, 2.6, 4.8], l0: [0, 2.6, -4], l1: [0, 2.9, -4], fov: 52 },
  counter:    { set: 'floor', c0: [1.2, 6.8, 4.6], c1: [0.3, 7.4, 3.2], l0: [0, 8.3, -9], l1: [0, 8.3, -9], fov: 50 },
  stops:      { set: 'void', c0: [1.6, 2.4, 6.4], c1: [1.1, 2.2, 5.4], l0: [0, 0.9, 0], l1: [0, 0.8, 0], fov: 48 },
  pile:       { set: 'floor', c0: [25, 1.2, 10], c1: [22, 2.2, 9], l0: [20, 3.8, -2], l1: [20, 4.0, -2], fov: 52 },
  sell:       { set: 'floor', c0: [19, 2.4, 8.5], c1: [20, 2.8, 7.8], l0: [20, 4.2, -2], l1: [20, 4.4, -2], fov: 52 },
  chart:      { set: 'floor', c0: [-38.4, 3.4, 7.0], c1: [-39.4, 3.7, 5.8], l0: [-40, 3.5, -2], l1: [-40, 3.6, -2], fov: 52 },
  investors:  { set: 'street', c0: [0.8, 2.4, -3.7], c1: [0.3, 2.2, -3.3], l0: [0, 1.5, 3], l1: [0, 1.5, 2], fov: 50 },
  sold:       { set: 'street', c0: [-4, 2.6, 9], c1: [-2, 3.6, 7], l0: [0, 6.2, -9], l1: [0, 6.6, -9], fov: 50 },
  lone:       { set: 'servers', c0: [1.0, 1.6, -5.8], c1: [0, 2.4, 2.5], l0: [2.2, 1.4, -7.9], l1: [2.0, 1.3, -7.9], fov: 46 },
  techSad:    { set: 'servers', c0: [-0.6, 1.8, -2.6], c1: [-0.2, 1.7, -3.1], l0: [0.7, 1.3, -7.0], l1: [0.7, 1.3, -7.0], fov: 46 },
  blame:      { set: 'void', c0: [38.2, 1.7, 5.2], c1: [41.8, 1.7, 5.2], l0: [38.4, 1.5, 0], l1: [41.6, 1.6, 0], fov: 50 },
  endLoop:    { set: 'floor', c0: [1.2, 2.8, 10.2], c1: [0.5, 3.0, 8.2], l0: [0, 3.3, -8], l1: [0, 3.4, -8], fov: 54 },
};
function shotAt(t) {
  const sh = window.SHOTS; let cur = sh[sh.length - 1], idx = sh.length - 1;
  if (t < sh[0].start) return { name: sh[0].shot, p: 0, local: 0, s: sh[0], idx: 0 };
  for (let i = 0; i < sh.length; i++) { const s = sh[i]; if (t >= s.start && t < s.start + s.dur) { cur = s; idx = i; break; } }
  return { name: cur.shot, p: clamp((t - cur.start) / cur.dur), local: t - cur.start, s: cur, idx };
}
const tStart = n => { const s = window.SHOTS.find(x => x.shot === n); return s ? s.start : 0; };
const tDur = n => { const s = window.SHOTS.find(x => x.shot === n); return s ? s.dur : 1; };
const CRASH = ['floorRed', 'counterHook', 'tickers', 'money', 'counter', 'endLoop'];

function render(t) {
  const { name, p, local } = shotAt(t);
  const sh = S[name] || S.floorRed;
  for (const k in SETS) SETS[k].visible = k === sh.set;
  const pulse = 0.5 + 0.5 * Math.sin(t * 9);
  sky.visible = stars.visible = false; scene.fog = null; scene.background = new THREE.Color(0x000000); redL.intensity = 0; warmL.intensity = 0;
  amb.color.set(0xffffff); amb.intensity = 0.85; key.color.set(0xffffff); key.intensity = 1.5; key.position.set(4, 10, 8);
  const k = name === 'blame' ? ease((p - 0.3) / 0.4) : ease(p);

  // ================= TRADING FLOOR =================
  if (sh.set === 'floor') {
    scene.background = new THREE.Color(0x0c1220);
    amb.color.set(0xc8d4ff); amb.intensity = 0.65; key.color.set(0xffe2b8); key.intensity = 1.45; key.position.set(5, 9, 10);
    const crash = CRASH.includes(name) && !(name === 'tickers' && p < 0.25);
    drawTick(crash ? 'crash' : 'norm', t);
    if (name === 'counterHook') drawCounter(460e6 * ease(Math.min(1, p * 1.4 + 0.05)), 'IN 45 MINUTES');
    else if (name === 'counter') drawCounter(lerp(190e6, 300e6, p), '$10 MILLION EVERY MINUTE');
    else if (name === 'sell') drawCounter(460e6 * ease(p * 1.3), 'TO GET OUT');
    else drawCounter(460e6, 'IN 45 MINUTES');
    CNTW.visible = !['floorWide', 'floorRed', 'endLoop'].includes(name);
    if (crash) { redL.color.set(0xff2a2a); redL.position.set(0, 5, -5); redL.distance = 22; redL.intensity = 2.2 * (0.7 + 0.3 * pulse); }
    warmL.color.set(0xffb060); warmL.position.set(0, 3.2, 4); warmL.distance = 14; warmL.intensity = 2.0;
    DESKS.forEach(d => d.mons.forEach(m => m.material.map = crash ? MON_R.t : MON_G.t));
    TRADERS.forEach((b, i) => {
      let o = { t, expr: 'focus', blinkOff: i * 0.7, armL: [-1.0 + Math.sin(t * 10 + i) * 0.12, -0.12], armR: [-1.0 + Math.cos(t * 12 + i) * 0.12, 0.12], lean: 0.08, turn: Math.sin(t * 0.9 + i) * 0.25 };
      let stand = 0;
      if (crash || name === 'money') { stand = name === 'tickers' ? ease((p - 0.3 - (i % 3) * 0.08) / 0.25) : (i % 3 !== 1 ? 1 : 0);
        const v = i % 4; const s2 = stand;
        if (v === 0) o = { t, expr: 'shock', blinkOff: i, armL: [-2.75 * s2, -0.55], armR: [-2.75 * s2, 0.55], lean: -0.08, sweat: true };
        else if (v === 1) o = { t, expr: 'worry', blinkOff: i, armL: [-1.1, -0.12], armR: [-1.1 + Math.sin(t * 16 + i) * 0.3, 0.12], lean: 0.15, talk: 0.5 + 0.5 * Math.sin(t * 13 + i), sweat: true };
        else if (v === 2) o = { t, expr: 'shock', blinkOff: i, armL: [-0.5 * s2, -0.5], armR: [-0.5 * s2, 0.5], lean: -0.12, turn: Math.sin(t * 3 + i) * 0.3 };
        else o = { t, expr: 'angry', blinkOff: i, armL: [-1.8 * s2 + Math.sin(t * 12) * 0.25, -0.3], armR: [-0.3, 0.3], talk: 0.6 + 0.4 * Math.sin(t * 15), turn: 0.2 };
        if (name === 'money') o = { t, expr: 'shock', blinkOff: i, armL: [-2.4 + Math.sin(t * 7 + i) * 0.4, -0.35], armR: [-2.6 + Math.cos(t * 8 + i) * 0.4, 0.35], lean: -0.1, turn: Math.sin(t * 2 + i) * 0.4 };
      }
      b.g.position.y = -0.35 + 0.35 * stand; b.g.position.z = -0.25 - 0.25 * stand;
      pose(b, o);
    });
    // office corner
    WORKER.g.position.set(1.0, 0, -0.4); WORKER.g.rotation.y = -0.35 + Math.sin(t * 0.8) * 0.1;
    const sip = name === 'ignore' ? Math.max(0, Math.sin(local * 2.4)) : 0;
    pose(WORKER, { t, expr: sip > 0.6 ? 'calm' : 'happy', armL: [-0.1, -0.15], armR: [-1.6 - 1.2 * sip, 0.55 + 0.2 * sip], talk: name === 'ignore' && sip < 0.3 ? 0.5 + 0.5 * Math.sin(t * 11) : 0, turn: 0.5, nod: -0.1 * sip });
    drawInbox(name === 'inbox' ? 1 + 96 * ease(p * 1.15) : 97); drawClock(8, name === 'inbox' ? 1 + p * 40 : 1 + 58 * p);
    IGLOW.intensity = (name === 'inbox' || name === 'ignore') ? 1.6 * (Math.floor(t * 3) % 2) : 0;
    // pile + selling
    PBOX.forEach(m => { const u = m.userData; let y = u.y, x = u.x, z = u.z, s = 1;
      if (name === 'pile') { const kk = ease((p * 1.6 - u.d) / 0.4); y = lerp(u.y + 12, u.y, kk); s = kk > 0 ? 1 : 0; }
      if (name === 'sell') { const kk = ease((p * 1.6 - u.r) / 0.35); y = u.y + kk * 14; x = u.x + (u.r - 0.5) * 10 * kk; s = 1 - kk; }
      m.position.set(x, y, z); m.scale.setScalar(Math.max(0.001, s)); m.rotation.set(0, (name === 'sell' ? u.r * 6 * p : 0), 0); });
    PILEL.visible = PILEL2.visible = name === 'pile' && p > 0.25; PCNT.visible = name === 'sell';
    BOSS.g.position.set(2.2, 0, 3.2); BOSS.g.rotation.y = -0.25;
    pose(BOSS, { t, expr: name === 'sell' ? 'sad' : 'shock', nod: name === 'pile' ? -0.25 : 0.05, armL: name === 'sell' ? [-2.6, -0.6] : [-0.6, -0.4], armR: name === 'sell' ? [-2.6, 0.6] : [-0.6, 0.4], lean: -0.1, sweat: true });
    // chart
    drawChart(name === 'chart' ? ease(p * 1.2) : 1);
    CHT.g.position.set(1.45, 0, 1.4); CHT.g.rotation.y = -0.35; { const kk = ease((p - 0.5) / 0.25); pose(CHT, { t, expr: kk > 0.3 ? 'shock' : 'worry', armL: [-2.75 * kk, -0.55], armR: [-0.6 - 2.15 * kk, 0.55], turn: lerp(0.9, 0.0, kk), sweat: kk > 0.5 }); }
    // cash
    BILLS.forEach((m, i) => { const u = m.userData; m.visible = name === 'money';
      if (m.visible) { const tt = (local * u.s + u.d * 3) % 3; const r = 1.0 + tt * 2.2; m.position.set(Math.cos(u.a + tt * 1.3) * r * 0.9, 0.9 + tt * 2.2, -2 + Math.sin(u.a + tt * 1.3) * r * 0.6 + tt); m.rotation.set(t * 4 * u.s + i, t * 3 + i, t * 2); } });
  }

  // ================= SERVER ROOM =================
  if (sh.set === 'servers') {
    scene.background = new THREE.Color(0x081018);
    amb.color.set(0xb8d8ff); amb.intensity = 0.7; key.color.set(0xe8f4ff); key.intensity = 1.2; key.position.set(-3, 9, 6);
    warmL.color.set(0xffc080); warmL.position.set(0, 2.6, 2); warmL.distance = 9; warmL.intensity = 1.6;
    const state = i => {
      if (name === 'rackHook') return i === 7 ? 'old' : 'idle';
      if (name === 'techWalk') return 'idle';
      if (name === 'install') return i < 7 && p > 0.1 + i * 0.12 ? 'new' : 'idle';
      if (name === 'skipped') return i < 7 ? 'new' : 'idle';
      if (name === 'engineers') return i < 7 ? 'new' : 'old';
      if (name === 'pull') return i < 7 ? (p > 0.15 + i * 0.1 ? 'off' : 'new') : 'old';
      if (name === 'worse') return i === 7 || p > 0.2 + i * 0.05 ? 'old' : 'off';
      if (name === 'lone') return i === 7 ? 'old' : 'idle';
      if (name === 'techSad') return i === 7 ? 'old' : 'idle';
      return 'idle'; };
    RACKS.forEach((r, i) => { setRack(i, state(i), t); r.n.material.color.set(i === 7 && ['rackHook', 'skipped', 'lone', 'techSad'].includes(name) ? 0xff5a4a : 0xffffff); });
    const reds = RACKS.filter(r => r.state === 'old').length;
    RACKL.position.set(1.3, 1.8, -7.9); RACKL.intensity = RACKS[7].state === 'old' ? 3 * (0.7 + 0.3 * pulse) : 0;
    if (name === 'worse') { redL.color.set(0xff2a2a); redL.position.set(0, 3.5, -4); redL.distance = 14; redL.intensity = reds / 8 * 3 * (0.6 + 0.4 * pulse); }
    NOTUPD.visible = name === 'skipped' && p > 0.3; NOTUPD.position.set(1.6, 2.4, -7.9); NOTUPD.scale.set(1.5, 0.3, 1);
    NEWC.visible = name === 'install' && p > 0.15; NEWC.position.set(0, 3.4, -3.5);
    // technician
    TECH.g.visible = ['techWalk', 'install', 'skipped', 'techSad'].includes(name); TECH.feet.forEach(f => f.visible = true);
    if (name === 'techWalk') { TECH.g.position.set(0, 0, lerp(-0.4, -2.4, p)); TECH.g.rotation.y = Math.PI; pose(TECH, { t, expr: 'calm', walk: t * 10, armL: [-1.2, -0.25], armR: [-1.2, 0.25], turn: Math.sin(t * 2) * 0.25 }); }
    if (name === 'install') { const z = lerp(-0.3, -6.6, p); TECH.g.position.set(Math.sin(p * Math.PI * 7) * 0.4, 0, z); TECH.g.rotation.y = Math.PI + Math.sin(p * Math.PI * 7) * 0.9; pose(TECH, { t, expr: 'focus', walk: t * 12, armL: [-1.2, -0.25], armR: [-1.2, 0.25] }); }
    if (name === 'skipped') { TECH.g.position.set(-0.5, 0, lerp(-5.6, -3.6, p)); TECH.g.rotation.y = 0.15; pose(TECH, { t, expr: 'happy', walk: t * 10, armL: [-1.2, -0.25], armR: [-1.2, 0.25], turn: -0.4 }); }
    if (name === 'techSad') { TECH.g.position.set(0.55, 0, -7.0); TECH.g.rotation.y = -0.25; LAPTOP.visible = false; pose(TECH, { t, expr: 'sad', nod: 0.3 - 0.1 * k, armL: [-0.15, -0.1], armR: [-0.15, 0.1], lean: 0.08, bob: Math.sin(t * 1.2) * 0.01 }); }
    else LAPTOP.visible = true;
    // engineers
    ENGS.forEach((b, i) => { b.g.visible = ['engineers', 'pull', 'worse'].includes(name); b.feet.forEach(f => f.visible = true);
      if (name === 'engineers') { b.g.position.set((i - 1) * 0.8, 0, lerp(-8.5 + i * 0.7, -1.2 - i * 0.6, ease(p * 0.9))); b.g.rotation.y = 0; pose(b, { t, expr: 'worry', walk: t * 15 + i, sweat: true, lean: 0.12 }); }
      if (name === 'pull') { const r = RACKS[[0, 3, 4][i]]; b.g.position.set(r.side * 1.2, 0, r.z + 0.3); b.g.rotation.y = r.side * Math.PI / 2; const yank = Math.max(0, Math.sin(t * 6 + i)); pose(b, { t, expr: 'focus', armL: [-1.4 - yank * 0.5, -0.1], armR: [-1.4 - yank * 0.5, 0.1], lean: 0.25 - yank * 0.3, sweat: true }); }
      if (name === 'worse') { b.g.position.set((i - 1) * 0.9, 0, -2.6 - Math.abs(i - 1) * 0.6); b.g.rotation.y = Math.PI * 0 + (i - 1) * 0.3; const kk = ease((p - 0.15) / 0.3); pose(b, { t, expr: 'shock', armL: [-2.75 * kk, -0.55], armR: [-2.75 * kk, 0.55], sweat: true, turn: Math.sin(t * 4 + i) * 0.2 }); }
    });
  }

  // ================= CODE VOID =================
  if (sh.set === 'void') {
    scene.background = new THREE.Color(0x0b0618);
    amb.color.set(0xc8b8ff); amb.intensity = 0.7; key.color.set(0xf0e8ff); key.intensity = 1.3; key.position.set(3, 9, 7);
    GLYPH.forEach((g, i) => { const u = g.userData; g.position.set(u.x, (u.y + t * u.v) % 9, u.z); });
    const awake = ['zombieHook', 'wake', 'spray', 'giant', 'stops'].includes(name);
    const inCrate = ['crate', 'sleep', 'switch', 'twitch'].includes(name);
    CRATE.visible = inCrate || name === 'wake'; CRL.visible = !(name === 'wake' && p > 0.28); ZOM.visible = inCrate || awake;
    PLANKS.forEach((pl, i) => { const h = pl.userData.home; if (name === 'wake') { const kk = clamp((p - 0.3) / 0.7); const d = V3(h[0], 0.5, h[2]).normalize();
        pl.position.set(h[0] + (d.x + Math.sign(h[0] || (i % 2 - 0.5)) * 0.6) * kk * 9, h[1] + kk * 5 - kk * kk * 6, h[2] + Math.min(0, d.z) * kk * 6 - kk * 1.5); pl.rotation.set(kk * 6 * rnd(i), kk * 4, kk * 5 * rnd(i + 1)); } else { pl.position.set(...h); pl.rotation.set(0, 0, 0); } });
    let zs = 1, zy = 0.45, open = 1, armUp = 1, tilt = 0, sway = Math.sin(t * 3) * 0.08;
    if (inCrate) { zy = 0.32; open = 0; armUp = 0; tilt = 0.12 + Math.sin(t * 1.4) * 0.04; sway = 0; }
    if (name === 'twitch') { const tw = (p > 0.45 && p < 0.62) || (p > 0.8 && p < 0.88); open = tw ? 0.6 : 0; tilt = tw ? 0.02 : 0.12; sway = tw ? Math.sin(t * 60) * 0.06 : 0; }
    if (name === 'wake') { const kk = ease((p - 0.22) / 0.3); zy = lerp(0.32, 0.45, kk) + Math.sin(clamp((p - 0.22) / 0.4) * Math.PI) * 1.2; open = kk; armUp = kk; tilt = lerp(0.12, -0.1, kk); }
    if (name === 'giant') zs = lerp(1.2, 3.0, ease(p / 0.7));
    if (name === 'stops') { const kk = ease(p / 0.45); open = 1 - kk; armUp = 1 - kk; tilt = kk * 0.7; zy = 0.45 - kk * 0.35; zs = 1 - kk * 0.15; sway = Math.sin(t * 2) * 0.12 * kk; }
    ZOM.scale.setScalar(zs); ZOM.position.set(0, zy * zs, name === 'spray' ? 0 : 0);
    ZB.rotation.set(tilt, 0, sway);
    ZARMS.forEach((a, i) => { a.rotation.set(lerp(1.35, 0.05 + Math.sin(t * 5 + i * 2) * 0.12, armUp) , 0, 0); });
    ZLEGS.forEach((l, i) => { l.position.z = awake && name !== 'stops' ? Math.sin(t * 6 + i * Math.PI) * 0.12 : 0; });
    ZEYES.forEach(({ w, p: pu, lid }, i) => { w.scale.set(1, Math.max(0.05, open), 1); pu.visible = open > 0.3; lid.visible = open < 0.3; pu.material.color.set(name === 'stops' && p > 0.4 ? 0x444444 : 0xff2a10); });
    ZGLOW.intensity = awake ? (name === 'stops' ? 2.5 * (1 - k) : 3.5 * (0.75 + 0.25 * pulse)) * zs : (name === 'twitch' ? 0.8 : 0);
    ZZZ.forEach((z, i) => { z.visible = name === 'crate' || name === 'sleep' || name === 'switch' || (name === 'twitch' && p < 0.45); const q = (t * 0.6 + i / 3) % 1; z.position.set(0.4 + q * 0.9, 1.6 + q * 1.4, 0.5); z.material.opacity = 1 - q; z.material.transparent = true; });
    // switch + bot
    const flipped = name === 'switch' ? ease((p - 0.4) / 0.15) : (inCrate && name !== 'crate' && name !== 'sleep') || awake ? 1 : 0;
    SWARM.rotation.z = lerp(0.6, -0.6, flipped); SWLAMP.material.color.set(flipped > 0.5 ? 0xff2a10 : 0x3a3a3a);
    BOT.visible = name === 'switch'; BOT.position.set(lerp(1.6, 3.55, ease(p / 0.4)), Math.abs(Math.sin(t * 9)) * 0.08 * (p < 0.4 ? 1 : 0), -0.6); BOT.rotation.y = 0.75;
    BOTARM.rotation.z = name === 'switch' ? lerp(-0.5, 0.9, ease((p - 0.3) / 0.15)) - 0.9 * flipped : 0;
    const wireOn = name === 'switch' ? clamp((p - 0.5) / 0.3) : (name === 'twitch' ? 1 : 0);
    WIRE.material.color.set(wireOn > 0 && Math.floor(t * 8) % 2 ? 0xc6ff3d : 0x333344);
    // order cubes
    ORD.forEach((m, i) => { const u = m.userData; const on = name === 'spray' || name === 'giant' || name === 'stops'; m.visible = on;
      if (!on) return; const big = name === 'giant' ? 2.2 : 1; const ph = ((local + u.s * 3) * u.sp * 0.35) % 1;
      if (name === 'stops') { const tt = clamp(p * 1.5 - u.s * 0.3); m.position.set(u.a * 2.2 + Math.sign(u.a) * 1.2, Math.max(0.21, 3 - tt * tt * 6 + u.b), -0.8 - u.s * 2); m.rotation.set(0, u.s * 6, 0); return; }
      if (i % 2 && name !== 'giant' && i > 50) { m.visible = false; return; }
      const sx = u.a < 0 ? -1 : 1; m.position.set(sx * (0.9 + Math.abs(u.a) * ph * 5) * big, (0.6 + u.b * ph * 3.5) * (name === 'giant' ? 2.2 : 1), 1.2 + ph * 6); m.rotation.set(t * 3 + i, t * 2 + i, 0); m.scale.setScalar(name === 'giant' ? 1.4 : 1); });
    // blame
    SPOTS.forEach((s, i) => s.intensity = name === 'blame' ? (i === 0 ? lerp(3, 1, k) : lerp(1, 3, k)) * 2.5 : 0);
    BTECH.g.position.set(-1.6, 0.4, 0); BTECH.g.rotation.y = 0.2; pose(BTECH, { t, expr: 'worry', armL: [-0.3, -0.9 - 0.15 * Math.sin(t * 3)], armR: [-0.3, 0.9 + 0.15 * Math.sin(t * 3)], turn: Math.sin(t * 1.5) * 0.2, sweat: true });
  }

  // ================= STREET =================
  if (sh.set === 'street') {
    sky.visible = true; setSky(0x2a6ad0, 0x7ab4ec, 0xf8e8c8); scene.fog = new THREE.Fog(0xe0e8f0, 50, 260);
    amb.color.set(0xffffff); amb.intensity = 0.9; key.color.set(0xfff0d8); key.intensity = 1.7; key.position.set(15, 25, 20);
    if (name === 'clock') { const m = lerp(29.0, 30.0, ease(p / 0.35)); drawClock(9, m); } else drawClock(9, 30);
    CARS.forEach((c, i) => { const u = c.userData; c.visible = name !== 'investors'; const x = ((t * 6 + u.off) % 60) - 30; c.position.set(x * u.dir, 0, u.lane); c.rotation.y = u.dir > 0 ? 0 : Math.PI; });
    PEDS.forEach((b, i) => { const u = b.userData; const x = ((t * 1.3 + u.off) % 30) - 15; b.g.position.set(x * u.dir, 0, u.z); b.g.rotation.y = u.dir * Math.PI / 2; pose(b, { t, expr: 'calm', walk: t * 9 + i, blinkOff: i }); });
    INV.forEach((b, i) => { b.g.visible = name === 'investors' || name === 'sold';
      if (name === 'investors') { const z = lerp(7.5 + i * 0.8, 0.8 + Math.abs(i - 1) * 0.6, ease(p * 0.95)); b.g.position.set((i - 1) * 1.3, z < -2.6 ? 0.3 : 0, z); b.g.rotation.y = Math.PI; pose(b, { t, expr: 'focus', walk: t * 12 + i, armR: [-0.2, 0.2], blinkOff: i }); }
      else { b.g.position.set((i - 1) * 1.5 + 2, 0, 2.5); b.g.rotation.y = Math.PI; pose(b, { t, expr: 'calm', armR: [-0.1, 0.2] }); }
    });
    SOLD.visible = name === 'sold'; if (name === 'sold') { const kk = clamp((p - 0.15) / 0.3); const bounce = kk < 1 ? kk * kk : 1 + Math.sin((p - 0.45) * 25) * Math.exp(-(p - 0.45) * 12) * 0.05; SOLD.position.set(0, lerp(22, 6.2, Math.min(1, bounce)), -7.6); SOLD.rotation.z = (1 - kk) * 0.3 + 0.04; }
  }

  // ----- camera -----
  camera.position.set(...lerp3(sh.c0, sh.c1, k)); camera.lookAt(...lerp3(sh.l0, sh.l1, k));
  const shakeAmt = ['wake', 'worse', 'giant', 'counterHook'].includes(name) && p > 0.25 && p < 0.65 ? 0.03 : (name === 'floorRed' || name === 'tickers' ? 0.008 : 0.003);
  camera.position.x += Math.sin(t * 1.7) * 0.01 + Math.sin(t * 37) * shakeAmt; camera.position.y += Math.sin(t * 2.3 + 1) * 0.01 + Math.cos(t * 41) * shakeAmt;
  camera.fov = sh.fov ?? 46; camera.updateProjectionMatrix();
  renderer.render(scene, camera);
}
window.FILM = { render };
Promise.all([document.fonts.load('700 40px "Space Grotesk"'), document.fonts.load('600 30px Inter'), document.fonts.load('500 20px "JetBrains Mono"')]).then(() => {
  tickKey = ''; cntKey = ''; inboxKey = -1; chartKey = -1; drawTick('crash', 0); drawCounter(460e6, 'IN 45 MINUTES'); drawInbox(97); drawChart(1); window.FILM_READY = true; });
