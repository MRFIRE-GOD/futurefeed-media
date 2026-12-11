
// ---------- shots ----------
const S = {
  ransom:    { set: 'ward', c0: [-2.75, 1.32, 1.25], c1: [-2.6, 1.3, 1.1], l0: [-1.7, 1.5, -0.2], l1: [-1.7, 1.5, -0.2], fov: 50 },
  globe:     { set: 'globe', orbit: { c: [0, 0, 0], r0: 23, r1: 20.5, a0: -0.6, a1: 0.1, h0: 4, h1: 2 }, fov: 44 },
  heroHook:  { set: 'room', c0: [0.45, 2.25, -2.45], c1: [0.2, 2.2, -2.3], l0: [0, 1.65, -0.3], l1: [0, 1.7, -0.3], fov: 64 },
  addrHook:  { set: 'net', c0: [16.2, 2.9, 8.5], c1: [15.3, 2.7, 6.6], l0: [15, 2.5, 0], l1: [15, 2.5, 0], fov: 46 },
  switchHook:{ set: 'net', c0: [32.8, 3.4, 9.0], c1: [31.2, 3.1, 7.6], l0: [30, 3.0, 0], l1: [30, 3.0, 0], fov: 46 },
  hospital:  { set: 'hospital', c0: [-8, 19, 34], c1: [-3, 4.5, 21], l0: [0, 9, -7], l1: [0, 6.5, -7], fov: 50 },
  ward:      { set: 'ward', c0: [-6.5, 2.6, 3.6], c1: [0.5, 2.3, 3.2], l0: [-4, 1.05, -0.2], l1: [2.5, 1.05, -0.2], fov: 52 },
  nurse:     { set: 'ward', c0: [3.2, 1.5, -2.7], c1: [3.15, 1.45, -2.2], l0: [2.45, 1.2, 1.05], l1: [2.45, 1.2, 1.05], fov: 44 },
  note:      { set: 'ward', c0: [-1.82, 1.2, 1.45], c1: [-1.85, 1.18, 0.95], l0: [-1.85, 1.2, -0.15], l1: [-1.86, 1.2, -0.15], fov: 50, hideNurse: 1 },
  timer:     { set: 'ward', c0: [-1.6, 1.0, 0.75], c1: [-1.8, 1.05, 0.62], l0: [-1.85, 1.05, -0.15], l1: [-1.85, 1.05, -0.15], fov: 46, hideNurse: 1 },
  staff:     { set: 'ward', c0: [1.0, 2.35, -3.9], c1: [0.9, 2.25, -3.4], l0: [0.7, 1.4, 1.3], l1: [0.7, 1.4, 1.3], fov: 52 },
  virus:     { set: 'net', c0: [1.4, 1.9, 7.6], c1: [0.4, 1.5, 6.0], l0: [0, 1.1, 3], l1: [0, 1.15, 3], fov: 44 },
  netWide:   { set: 'net', c0: [9, 10, 9], c1: [-5, 7.5, 6], l0: [0, 0, -5], l1: [0, 0, -6], fov: 52 },
  jump:      { set: 'net', c0: [3.4, 2.0, 12.0], c1: [2.8, 1.8, 10.8], l0: [0, 1.5, 6], l1: [0, 1.4, 5.4], fov: 50 },
  patch:     { set: 'net', c0: [3.6, 2.8, 7.8], c1: [2.4, 2.5, 6.8], l0: [0, 1.9, 0], l1: [0, 1.7, 0], fov: 48 },
  unpatched: { set: 'net', c0: [-7, 1.6, 4], c1: [-4, 2.4, 3], l0: [0, 0.4, -5], l1: [0, 0.4, -6], fov: 50 },
  trusts:    { set: 'net', orbit: { c: [-30, 1.0, -2.4], r0: 11.5, r1: 10.5, a0: -0.5, a1: 0.3, h0: 5.5, h1: 4.5 }, fov: 48 },
  erDoor:    { set: 'hospital', c0: [6.8, 3.0, 7.5], c1: [8.0, 3.8, 5.2], l0: [9, 4.4, -2], l1: [9, 4.7, -2], fov: 50 },
  ambulance: { set: 'hospital', c0: [1.5, 2.2, 11], c1: [3.5, 2.0, 9.5], l0: [9, 2.2, -1], l1: [11, 1.6, 2], fov: 50 },
  street:    { set: 'street', track: true, fov: 46 },
  doorIn:    { set: 'room', c0: [-2.6, 2.1, -0.2], c1: [-2.4, 1.95, 0.4], l0: [2.6, 1.5, 4.6], l1: [0.8, 1.4, 1.6], fov: 50 },
  sitDown:   { set: 'room', c0: [2.6, 2.3, 2.9], c1: [1.9, 2.1, 2.1], l0: [0, 1.4, -1.0], l1: [0, 1.5, -1.2], fov: 50 },
  screens:   { set: 'room', c0: [1.3, 3.1, 2.4], c1: [1.0, 2.95, 2.0], l0: [-0.5, 1.4, -1.85], l1: [-0.7, 1.4, -1.85], fov: 42 },
  codeZoom:  { set: 'room', c0: [-0.95, 1.56, -0.4], c1: [-1.05, 1.53, -1.0], l0: [-1.17, 1.52, -1.75], l1: [-1.17, 1.52, -1.75], fov: 52, hideHero: 1 },
  addr:      { set: 'net', c0: [14.2, 2.2, 8.2], c1: [14.8, 2.5, 6.6], l0: [15, 2.6, 0], l1: [15, 2.6, 0], fov: 46 },
  buy:       { set: 'room', c0: [0.05, 1.55, 0.1], c1: [0.0, 1.53, -0.3], l0: [0, 1.52, -1.85], l1: [0, 1.52, -1.85], fov: 56, hideHero: 1 },
  click:     { set: 'room', c0: [2.6, 1.9, 1.0], c1: [2.3, 1.85, 0.75], l0: [0.3, 1.4, -0.7], l1: [0.3, 1.45, -0.7], fov: 50 },
  trackMap:  { set: 'room', c0: [1.65, 1.58, 0.0], c1: [1.5, 1.55, -0.4], l0: [1.25, 1.52, -1.7], l1: [1.25, 1.52, -1.7], fov: 56, hideHero: 1 },
  check:     { set: 'net', c0: [19.5, 1.6, 9.5], c1: [18.5, 2.0, 8.5], l0: [14.8, 1.9, 1.8], l1: [14.8, 1.9, 1.8], fov: 50 },
  answer:    { set: 'net', c0: [16.2, 3.6, 8.4], c1: [15.6, 3.4, 7.4], l0: [15, 1.9, 0.8], l1: [15, 1.9, 0.8], fov: 50 },
  shutdown:  { set: 'net', c0: [15.6, 1.4, 7.4], c1: [15.2, 1.3, 6.6], l0: [15, 0.9, 3.5], l1: [15, 0.8, 3.5], fov: 44 },
  lever:     { set: 'net', c0: [27.4, 1.4, 8.4], c1: [28.6, 2.0, 7.2], l0: [30, 3.1, 0], l1: [30, 3.0, 0], fov: 48 },
  globeStop: { set: 'globe', orbit: { c: [0, 0, 0], r0: 19, r1: 22, a0: 0.4, a1: 0.9, h0: 1, h1: 3 }, fov: 44 },
  realize:   { set: 'room', c0: [-0.4, 2.25, -2.45], c1: [-0.15, 2.2, -2.4], l0: [0, 1.68, -0.3], l1: [0, 1.7, -0.3], fov: 62 },
  leanBack:  { set: 'room', c0: [1.2, 2.6, -2.4], c1: [1.0, 2.95, -2.45], l0: [0, 1.5, -0.3], l1: [0, 1.45, -0.3], fov: 66 },
  wardCalm:  { set: 'net', c0: [-3, 6.5, 8], c1: [3, 6.0, 7], l0: [0, 0, -5], l1: [0, 0, -5], fov: 50 },
  endNote:   { set: 'ward', c0: [-3.3, 1.45, 1.9], c1: [-2.75, 1.32, 1.25], l0: [-1.7, 1.45, -0.2], l1: [-1.7, 1.5, -0.2], fov: 50 },
};
function shotAt(t) {
  const sh = window.SHOTS; let cur = sh[sh.length - 1], idx = sh.length - 1;
  if (t < sh[0].start) return { name: sh[0].shot, p: 0, local: 0, s: sh[0], idx: 0 };
  for (let i = 0; i < sh.length; i++) { const s = sh[i]; if (t >= s.start && t < s.start + s.dur) { cur = s; idx = i; break; } }
  return { name: cur.shot, p: clamp((t - cur.start) / cur.dur), local: t - cur.start, s: cur, idx };
}
const tStart = n => { const s = window.SHOTS.find(x => x.shot === n); return s ? s.start : 0; };
const tDur = n => { const s = window.SHOTS.find(x => x.shot === n); return s ? s.dur : 1; };
const tEnd = n => tStart(n) + tDur(n);

function render(t) {
  const { name, p, local } = shotAt(t);
  const sh = S[name] || S.ward;
  for (const k in SETS) SETS[k].visible = k === sh.set;
  const pulse = 0.5 + 0.5 * Math.sin(t * 9);
  sky.visible = stars.visible = false; scene.fog = null; scene.background = new THREE.Color(0x000000); redL.intensity = 0; warmL.intensity = 0;
  amb.color.set(0xffffff); amb.intensity = 0.85; key.color.set(0xffffff); key.intensity = 1.5; key.position.set(4, 10, 8);
  // global story clocks
  const tLock0 = tStart('ward'), tLock1 = tEnd('nurse');
  const tStopped = tStart('globeStop') + tDur('globeStop') * 0.2;
  // ================= WARD =================
  if (sh.set === 'ward') {
    scene.background = new THREE.Color(0x10181c);
    amb.color.set(0xd8f0f0); amb.intensity = 0.7; key.color.set(0xf0f8ff); key.intensity = 1.0; key.position.set(-3, 8, 6);
    drawRansom(name === 'timer' ? 3 + local * 1 : t * 1);
    const pre = name === 'ward' || name === 'nurse';
    WMON.forEach((m, i) => { let red = true;
      if (name === 'ward') red = p > 0.15 + i * 0.16;
      if (name === 'nurse') red = i !== 3 || p > 0.35;
      m.scr.material.map = red ? RANSOM.t : NORM.t; });
    const anyRed = name !== 'ward' || p > 0.15;
    redL.color.set(0xff2a2a); redL.position.set(name === 'nurse' ? 2.4 : -1, 1.4, 0.6); redL.intensity = anyRed ? (name === 'nurse' ? (p > 0.35 ? 3 : 0) : 1.2) * (0.85 + 0.15 * pulse) : 0; redL.distance = 7;
    warmL.color.set(0xffb060); warmL.position.set(0, 3.5, 3); warmL.intensity = 2.5;
    NURSES.forEach(({ b, x }, i) => {
      b.g.visible = !(sh.hideNurse === 1 && i === 1) && !(name === 'ransom' || name === 'endNote') || (i !== 1 && i !== 0);
      b.g.position.set(x, -0.35, DESK_Z + 1.05); b.g.rotation.y = Math.PI; b.feet.forEach(f => f.visible = false);
      let o = { t, expr: 'focus', blinkOff: i * 0.6, armL: [-1.1 + Math.sin(t * 9 + i) * 0.1, -0.15], armR: [-1.1 + Math.cos(t * 11 + i) * 0.1, 0.15], lean: 0.1 };
      const mine = name === 'ward' ? p > 0.15 + (i) * 0.16 : true;
      if (name === 'ward' && mine) o = { t, expr: 'shock', blinkOff: i, armL: [-0.4, -0.3], armR: [-0.4, 0.3], lean: -0.15 };
      if (name === 'nurse' && i === 3) { const k = ease((p - 0.38) / 0.18); o = { t, expr: k > 0.2 ? 'shock' : 'focus', blinkOff: 0.3, armL: [-1.1 - 1.5 * k, -0.15 - 0.5 * k], armR: [-1.1 - 1.5 * k, 0.15 + 0.5 * k], lean: 0.1 - 0.35 * k, sweat: k > 0.6 };
        if (k < 0.05) { o.armL[0] += Math.sin(t * 14) * 0.15; o.armR[0] += Math.cos(t * 13) * 0.15; }
        b.g.position.z = DESK_Z + 1.05 + 0.4 * k; b.g.position.y = -0.35 + 0.35 * k; }
      if (name === 'staff') { const k = ease((p - 0.05 - i * 0.06) / 0.25); b.g.position.y = -0.35 + 0.35 * k; b.g.position.z = DESK_Z + 1.05 + 0.3 * k;
        o = { t, expr: i % 2 ? 'worry' : 'shock', blinkOff: i, armL: i === 2 ? [-2.7 * k, -0.6] : [-0.5 * k, -0.3], armR: i === 2 ? [-2.7 * k, 0.6] : i === 3 ? [-2.4 * k, 0.4] : [-0.5, 0.3], turn: Math.sin(t * 2 + i) * 0.2 * k, sweat: i === 1, talk: i === 0 ? 0.5 + 0.5 * Math.sin(t * 14) : 0 }; }
      if (name === 'ransom' || name === 'endNote') o = { t, expr: 'shock', blinkOff: i, armL: [-0.4, -0.3], armR: [-0.4, 0.3], lean: -0.1 };
      pose(b, o);
    });
    DOC.g.visible = name === 'staff' || name === 'ward';
    if (name === 'staff') { const x = lerp(3.5, -0.2, ease(p)); DOC.g.position.set(x, 0, DESK_Z + 2.6); DOC.g.rotation.y = -Math.PI / 2 + 0.6; pose(DOC, { t, expr: 'worry', walk: t * 12, talk: 0.5 + 0.5 * Math.sin(t * 12) }); }
    else { DOC.g.position.set(lerp(-7, -2, p), 0, DESK_Z + 2.4); DOC.g.rotation.y = Math.PI / 2; pose(DOC, { t, expr: 'worry', walk: t * 11 }); }
  }
  // ================= HOSPITAL EXTERIOR =================
  if (sh.set === 'hospital') {
    sky.visible = true; setSky(0x5a7aa8, 0x9ab8d8, 0xdce8f0); scene.fog = new THREE.Fog(0xc8d8e4, 60, 400);
    amb.intensity = 0.95; key.color.set(0xfff4e0); key.intensity = 1.6; key.position.set(30, 50, 40);
    HWIN.forEach((w, i) => { const red = name !== 'hospital' ? true : rnd(i + 3) < p * 1.3 - 0.1; w.material.color.set(red ? (Math.sin(t * 6 + i) > -0.3 ? 0xff3b30 : 0xb01818) : 0x8fb8d8); });
    DIVERT.visible = (name === 'ambulance' || name === 'erDoor') && Math.sin(t * 7) > -0.4;
    AMB.visible = true; const blink = Math.sin(t * 22) > 0;
    AMBL[0].material.color.set(blink ? 0x6aa0ff : 0x0a1a60); AMBL[1].material.color.set(!blink ? 0x6aa0ff : 0x0a1a60); ambLight.intensity = name !== 'hospital' ? 25 : 0;
    if (name === 'ambulance') { const k = ease(p); const a = k * 1.3; AMB.position.set(9 + Math.sin(a) * 6 * k, 0, -1 + k * 7); AMB.rotation.y = a; }
    else { AMB.position.set(9, 0, -1); AMB.rotation.y = 0.2; }
  }
  // ================= GLOBE =================
  if (sh.set === 'globe') {
    stars.visible = true; scene.background = new THREE.Color(0x02030a);
    amb.color.set(0x8aa8ff); amb.intensity = 0.7; key.color.set(0xffffff); key.intensity = 1.6; key.position.set(20, 15, 25);
    EARTH.rotation.y = -0.3 + t * 0.08;
    const spread = name === 'globe' ? 0.55 + p * 0.5 : 1.05;
    const stopK = name === 'globeStop' ? ease((p - 0.25) / 0.4) : 0;
    INF.forEach(({ m, d }, i) => { const on = d < spread; m.visible = on; if (!on) return; const age = spread - d;
      m.scale.setScalar(clamp(age * 12) * (1 + (stopK < 0.5 ? 0.3 * Math.sin(t * 8 + i) : 0)));
      m.material.color.set(new THREE.Color(0xff3b30).lerp(new THREE.Color(0xffe680), stopK)); });
    RING.visible = name === 'globeStop'; const rk = clamp((p - 0.2) / 0.6); RING.scale.setScalar(1 + rk * 0.6); RING.material.opacity = (1 - rk) * 0.9; RING.lookAt(camera.position);
    lbl150.visible = name === 'globe' && p > 0.15; lbl150.position.set(0, 5.6, 0);
    lblStop.visible = name === 'globeStop' && p > 0.3; lblStop.position.set(0, -7.0, 0);
  }
  // ================= NET =================
  if (sh.set === 'net') {
    scene.background = new THREE.Color(0x020806); scene.fog = new THREE.Fog(0x020806, 14, 55); amb.color.set(0xc8ffe0); amb.intensity = 0.9; key.intensity = 1.3;
    let spread = -1; // how far the infection has reached (grid distance units)
    if (name === 'netWide') spread = p * 6; if (name === 'unpatched') spread = 2 + p * 6; if (name === 'wardCalm') spread = 3.2;
    if (name === 'patch') spread = -1;
    NPC.forEach((c, i) => { let red = c.d < spread && !(c.patched && name !== 'netWide');
      if (name === 'patch') red = false;
      c.m.material.color.set(red ? (Math.sin(t * 10 + i) > -0.5 ? 0xff3b30 : 0xa01010) : (name === 'wardCalm' && c.d >= spread ? 0x3dff8a : 0x3dff8a));
      c.g.position.y = red && c.d > spread - 0.4 ? Math.sin(clamp((spread - c.d) / 0.4) * Math.PI) * 0.25 : 0; });
    // packets travel on links from infected to clean
    PACKETS.forEach((m, j) => { m.visible = false; if (!(name === 'netWide' || name === 'unpatched')) return; const L = LINKS[(j * 7) % LINKS.length]; let [a, b] = L; if (a.d > b.d) [a, b] = [b, a];
      if (!(a.d < spread)) return; const q = ((t * 1.6 + j * 0.37) % 1); m.visible = true; m.position.set(lerp(a.x, b.x, q), 0.25 + Math.sin(q * Math.PI) * 0.6, lerp(a.z, b.z, q)); });
    // virus creature
    VIR.visible = ['virus', 'jump', 'check', 'answer', 'shutdown', 'wardCalm', 'netWide'].includes(name);
    let vSleep = 0, vSquish = 1;
    VIR.rotation.set(0, 0, 0); VIR.scale.set(1, 1, 1);
    if (name === 'virus') { VIR.position.set(0, 1.1 + Math.abs(Math.sin(t * 5)) * 0.35, 3); VIR.rotation.y = Math.sin(t * 2) * 0.3; VIR.rotation.z = Math.sin(t * 5) * 0.1; }
    if (name === 'netWide') { const q = clamp(p * 1.1); VIR.position.set(lerp(0, 2.2, q), 0.9 + Math.abs(Math.sin(q * Math.PI * 4)) * 1.2, lerp(1, -9, q)); VIR.scale.setScalar(0.6); }
    if (name === 'jump') { const k = ease(p); VIR.position.set(0, 0.95 + Math.abs(Math.sin(k * Math.PI * 2)) * 0.4 * (1 - k), lerp(8.2, 4.4, k)); const sq = Math.exp(-Math.pow((VIR.position.z - 6) / 0.6, 2)); VIR.scale.set(1 - 0.35 * sq, 1 - 0.3 * sq, 1 + 0.4 * sq); VIR.position.y -= 0.25 * sq; VIR.rotation.x = 0.2; }
    if (name === 'check' || name === 'answer') { VIR.position.set(15, 1.0 + Math.abs(Math.sin(t * 4)) * 0.15, 3.5); VIR.rotation.x = -0.35; }
    if (name === 'shutdown') { const k = ease((p - 0.1) / 0.6); vSleep = k; VIR.position.set(15, 1.0 - 0.45 * k, 3.5); VIR.rotation.z = 0.3 * k; }
    if (name === 'wardCalm') { vSleep = 1; VIR.position.set(1.1, 0.6, -2.4); VIR.scale.setScalar(0.7); VIR.rotation.z = 0.3; }
    virBody.color.set(new THREE.Color(0xe0241c).lerp(new THREE.Color(0x5a5a60), vSleep)); virSpikeM.color.set(new THREE.Color(0xff5a3a).lerp(new THREE.Color(0x7a7a80), vSleep));
    VIR.children.forEach(c => { if (c.children[0] && c.children[0].geometry && c.children[0].geometry.type === 'ConeGeometry') c.scale.setScalar(1 - 0.45 * vSleep); });
    VEYES.forEach(({ w, p: pu, br }, i) => { const open = 1 - vSleep * 0.92; w.scale.set(1, open, 1); pu.scale.set(1, open, 1);
      pu.position.y = 0.1 + (name === 'check' || name === 'answer' ? 0.06 : 0); br.rotation.z = (i ? 1 : -1) * 0.45 * (1 - vSleep); });
    VMOUTH.scale.set(1 - 0.5 * vSleep, 1, 1);
    WALLG.visible = name === 'jump';
    FIX.visible = name === 'patch'; LATER.visible = name === 'patch' && p > 0.45;
    if (name === 'patch') { const k = ease(p / 0.5); FIX.position.set(0, lerp(3.4, 1.9, k) + (p > 0.5 ? Math.abs(Math.sin((p - 0.5) * 12)) * 0.4 * (1 - p) : 0), 0.9); FIX.rotation.y = t * 0.8; LATER.position.set(0, 1.25, 0.6); LATER.scale.set(2.6 * (1 + 0.04 * pulse), 0.52 * (1 + 0.04 * pulse), 1); }
    ADDRS.visible = ['addrHook', 'addr', 'check', 'answer', 'shutdown'].includes(name);
    ADDRS.position.set(15, 2.6, 0); ADDRS.rotation.set(0, 0, 0);
    drawAddr(name === 'addrHook' ? 'price' : name === 'addr' ? 'free' : name === 'check' ? 'q' : 'on');
    PING.visible = PINGLINE.visible = name === 'check' || name === 'answer';
    if (PING.visible) { const A = V3(15, 1.6, 3.2), B = V3(15, 2.0, 0.1); let q = name === 'check' ? clamp((p - 0.15) / 0.6) : 1 - clamp(p / 0.5);
      PING.position.copy(A.clone().lerp(B, q)); PING.material.color.set(name === 'answer' ? 0x3dff8a : 0xffd23d);
      const mid = A.clone().lerp(PING.position, 0.5); PINGLINE.position.copy(mid); PINGLINE.scale.set(1, Math.max(0.01, A.distanceTo(PING.position)), 1);
      PINGLINE.quaternion.setFromUnitVectors(V3(0, 1, 0), PING.position.clone().sub(A).normalize()); PINGLINE.material.color.set(name === 'answer' ? 0x3dff8a : 0xffd23d); }
    // lever
    const off = name === 'switchHook' ? ease((p - 0.3) / 0.25) : name === 'lever' ? ease((p - 0.35) / 0.2) : 0;
    LEVARM.rotation.x = lerp(0.6, Math.PI - 0.6, off);
    LEVLAMP.material.color.set(off > 0.5 ? 0x3dff8a : (pulse > 0.5 ? 0xff3b30 : 0x601010));
    if (name === 'switchHook' || name === 'lever') { redL.color.set(off > 0.5 ? 0x3dff8a : 0xff3b30); redL.position.set(30, 4, 2.5); redL.intensity = 5; redL.distance = 12; }
    // trust grid
    TBLD.forEach((b, i) => { const hit = b.hit && p > 0.2 + [0, 4, 8].indexOf(i) * 0.15; b.mat.color.set(hit ? (pulse > 0.4 ? 0xff3b30 : 0xb01818) : 0xd9d2c4); b.cm.color.set(hit ? 0xffffff : 0xd8241c); b.g.position.y = hit ? Math.abs(Math.sin(t * 8 + i)) * 0.08 : 0; });
    lbl13.visible = name === 'trusts' && p > 0.6;
  }
  // ================= ROOM =================
  if (sh.set === 'room') {
    scene.background = new THREE.Color(0x111622);
    amb.color.set(0xc8d4ff); amb.intensity = 0.6; key.color.set(0xfff0d8); key.intensity = 1.1; key.position.set(-8, 6, 3);
    warmL.color.set(0xffc880); warmL.position.set(1.6, 2.4, -1.4); warmL.intensity = 3; warmL.distance = 8;
    const sat = !['doorIn'].includes(name) && !(name === 'sitDown' && p < 0.55);
    screenGlow.intensity = sat ? 3.5 : 0.5;
    drawCode(t, name === 'codeZoom' ? clamp((p - 0.3) / 0.3) : name === 'screens' ? 0 : 1);
    drawBuy(name === 'buy' ? p * 0.75 : name === 'click' ? 0.6 + p * 0.4 : 1);
    drawMap(name === 'trackMap' ? 0.3 + p * 0.5 : name === 'realize' || name === 'leanBack' ? 0.85 : 0.2, name === 'realize' || name === 'leanBack');
    RMON.forEach((m, i) => { m.scr.material.color.set(sat || i === 0 ? 0xffffff : 0x222222); });
    CHAIR.position.set(0, 0, -0.25); CHAIR.rotation.y = 0;
    HERO.g.visible = !sh.hideHero; HERO.feet.forEach(f => f.visible = true);
    if (name === 'doorIn') { const k = ease(p); const P = lerp3([3.3, 0, 5.6], [0.6, 0, 0.6], k); HERO.g.position.set(...P); HERO.g.rotation.y = Math.atan2(0.6 - 3.3, 0.6 - 5.6) ;
      pose(HERO, { t, expr: 'happy', walk: t * 11, talk: 0 }); CHAIR.rotation.y = 0.6; }
    else if (name === 'sitDown') { const k = ease(p / 0.5), k2 = ease((p - 0.45) / 0.3); HERO.g.position.set(lerp(0.6, 0, k), lerp(0, 0.38, k2), lerp(0.6, -0.25, k)); HERO.g.rotation.y = lerp(-2.6, -Math.PI, k) ;
      if (k2 > 0.3) HERO.feet.forEach(f => f.visible = false); CHAIR.rotation.y = lerp(0.6, 0, k);
      pose(HERO, { t, expr: k2 > 0.5 ? 'focus' : 'happy', walk: k < 0.95 ? t * 11 : null, armL: k2 > 0.5 ? [-1.0, -0.15] : undefined, armR: k2 > 0.5 ? [-1.0, 0.15] : undefined }); }
    else { HERO.g.position.set(0, 0.38, -0.25); HERO.g.rotation.y = Math.PI; HERO.feet.forEach(f => f.visible = false);
      let o = { t, expr: 'focus', armL: [-1.1 + Math.sin(t * 10) * 0.12, -0.12], armR: [-1.1 + Math.cos(t * 12) * 0.12, 0.12], lean: 0.12 };
      if (name === 'heroHook') o = { t, expr: 'focus', armL: [-1.1 + Math.sin(t * 10) * 0.12, -0.12], armR: [-1.1 + Math.cos(t * 12) * 0.12, 0.12], lean: 0.08, nod: 0.12, turn: Math.sin(t * 1.5) * 0.08 };
      if (name === 'screens') o = { t, expr: 'focus', armL: [-1.1 + Math.sin(t * 10) * 0.12, -0.12], armR: [-1.1, 0.4], lean: 0.15, turn: 0.35, nod: 0.05 };
      if (name === 'click') { const c = Math.max(0, Math.sin(t * 9)) * (p > 0.5 ? 1 : 0); o = { t, expr: p > 0.55 ? 'happy' : 'focus', armL: [-1.0, -0.12], armR: [-1.25 + c * 0.12, 0.25], lean: 0.12, turn: 0.15, talk: 0 }; MOUSE.position.y = 1.03 - c * 0.01; }
      if (name === 'realize') { const k = ease((p - 0.15) / 0.3), g = ease((p - 0.6) / 0.25); o = { t, expr: g > 0.4 ? 'happy' : k > 0.2 ? 'shock' : 'focus', armL: [-1.0 - 1.6 * k, -0.15 - 0.4 * k], armR: [-1.0 - 1.6 * k, 0.15 + 0.4 * k], lean: 0.1 - 0.25 * k, talk: g * 0.6 }; }
      if (name === 'leanBack') { const k = ease(p / 0.5); o = { t, expr: 'happy', armL: [-2.9 * k - 0.2, -0.7 * k], armR: [-2.9 * k - 0.2, 0.7 * k], lean: -0.3 * k, nod: -0.15 * k, talk: 0 }; CHAIR.rotation.y = Math.sin(t * 1.2) * 0.25 * k; HERO.g.rotation.y = Math.PI + CHAIR.rotation.y; }
      pose(HERO, o); }
  }
  // ================= STREET =================
  if (sh.set === 'street') {
    sky.visible = true; setSky(0x3a78d0, 0x7ab4ec, 0xe0f0fa); scene.fog = new THREE.Fog(0xd0e4f2, 40, 300);
    amb.intensity = 1.0; key.color.set(0xfff0d8); key.intensity = 1.7; key.position.set(20, 30, 25);
    const k = p; const x = lerp(-11, -4.4, k); WALKER.g.position.set(x, 0.1, -1.6); WALKER.g.rotation.y = Math.PI / 2 + (k > 0.85 ? -ease((k - 0.85) / 0.15) * 1.3 : 0);
    pose(WALKER, { t, expr: 'happy', walk: t * 10.5, talk: 0 });
    street.children.forEach(c => { if (c.userData.gull != null) { const i = c.userData.gull; c.position.x = -12 + i * 5 + Math.sin(t * 0.7 + i) * 2; c.position.y = 9 + Math.sin(t * 3 + i) * 0.4; } });
  }
  // ----- camera -----
  const k = ease(p);
  if (sh.orbit) { const o = sh.orbit, a = lerp(o.a0, o.a1, k), r = lerp(o.r0, o.r1, k); camera.position.set(o.c[0] + Math.sin(a) * r, o.c[1] + lerp(o.h0, o.h1, k), o.c[2] + Math.cos(a) * r); camera.lookAt(...o.c); }
  else if (sh.track) { const wx = WALKER.g.position.x; camera.position.set(wx + 3.6 - p * 1.2, 1.9, 5.2); camera.lookAt(wx + 0.4, 1.6, -2.4); }
  else { camera.position.set(...lerp3(sh.c0, sh.c1, k)); camera.lookAt(...lerp3(sh.l0, sh.l1, k)); }
  const shakeAmt = ['nurse', 'switchHook', 'lever', 'staff'].includes(name) && p > 0.35 && p < 0.6 ? 0.02 : 0.003;
  camera.position.x += Math.sin(t * 1.7) * 0.01 + Math.sin(t * 37) * shakeAmt; camera.position.y += Math.sin(t * 2.3 + 1) * 0.01 + Math.cos(t * 41) * shakeAmt;
  camera.fov = sh.fov ?? 46; camera.updateProjectionMatrix();
  renderer.render(scene, camera);
}
window.FILM = { render };
Promise.all([document.fonts.load('700 40px "Space Grotesk"'), document.fonts.load('600 30px Inter'), document.fonts.load('500 20px "JetBrains Mono"')]).then(() => { ransomKey = ''; drawRansom(0); window.FILM_READY = true; });
