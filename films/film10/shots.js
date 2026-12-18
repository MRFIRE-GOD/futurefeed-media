// ---------- shots ----------
const BX = 8; // bus stop x
const S = {
  hookDelete:    { set: 'void', c0: [0.5, 2.3, 4.6], c1: [0.35, 2.25, 4.1], l0: [0, 2.15, 0], l1: [0, 2.1, 0], fov: 50 },
  hookPress:     { set: 'void', c0: [0.35, 2.0, 3.4], c1: [0.1, 2.15, 2.9], l0: [0, 1.95, 0], l1: [-0.2, 2.25, 0], fov: 52 },
  hanoiWide:     { set: 'room', c0: [1.9, 3.7, 4.2], c1: [1.0, 2.3, 3.3], l0: [0, 1.6, -1.6], l1: [0, 1.4, -1.2], fov: 56 },
  devTyping:     { set: 'room', c0: [-0.95, 1.6, 1.9], c1: [-0.7, 1.55, 1.5], l0: [0.15, 1.35, -0.9], l1: [0.15, 1.38, -0.9], fov: 52 },
  birdBorn:      { set: 'room', c0: [0.5, 1.6, 2.9], c1: [0.2, 1.75, 2.4], l0: [0.3, 1.5, -0.7], l1: [0.25, 1.7, -0.7], fov: 54 },
  tapFly:        { set: 'game', c0: [0.3, 2.7, 6.2], c1: [-0.2, 2.8, 5.4], l0: [0, 2.7, 0], l1: [0, 2.8, 0], fov: 52 },
  pipeCrash:     { set: 'game', c0: [-0.2, 2.5, 4.6], c1: [0.4, 2.1, 4.0], l0: [0.5, 2.4, 0], l1: [0.5, 1.8, 0], fov: 54 },
  crashLoop:     { set: 'game', c0: [0, 3.0, 5.8], c1: [0, 3.1, 5.0], l0: [0, 2.9, 0], l1: [0, 3.0, 0], fov: 52 },
  rageFace:      { set: 'street', c0: [0.35, 1.6, 2.7], c1: [0.15, 1.55, 2.25], l0: [0, 1.5, 0], l1: [0, 1.5, 0], fov: 54 },
  emptyChart:    { set: 'void', c0: [0.3, 1.45, 5.6], c1: [0, 1.4, 5.0], l0: [0, 1.5, 0], l1: [0, 1.4, 0], fov: 52 },
  devWait:       { set: 'room', c0: [1.5, 1.7, 2.7], c1: [0.8, 1.6, 2.6], l0: [0, 1.4, -1.1], l1: [0, 1.4, -1.1], fov: 54 },
  chartRise:     { set: 'void', c0: [0, 1.6, 5.8], c1: [0, 4.5, 6.6], l0: [0, 1.6, 0], l1: [0, 4.4, 0], fov: 54 },
  streetPlayers: { set: 'street', c0: [0.2, 1.7, 4.6], c1: [0, 1.65, 3.6], l0: [0, 1.4, -1], l1: [0, 1.4, -1], fov: 56 },
  busPlayers:    { set: 'street', c0: [BX + 1.2, 1.5, 2.9], c1: [BX + 0.3, 1.4, 2.6], l0: [BX, 1.1, -1.8], l1: [BX, 1.15, -1.8], fov: 56 },
  downloadCount: { set: 'void', c0: [-0.4, 2.7, 4.7], c1: [0, 2.65, 4.1], l0: [0, 2.75, 0], l1: [0, 2.7, 0], fov: 52 },
  moneyRain:     { set: 'room', c0: [0, 1.5, 3.9], c1: [0.3, 2.0, 4.6], l0: [0, 1.9, -1.2], l1: [0, 2.3, -1.2], fov: 56 },
  pressDoor:     { set: 'door', c0: [0, 1.8, 4.2], c1: [0.15, 1.7, 3.7], l0: [0, 1.45, -2], l1: [0, 1.5, -2], fov: 56 },
  inboxFlood:    { set: 'room', c0: [-0.3, 1.6, 2.6], c1: [0.1, 1.65, 2.1], l0: [0, 1.6, -1.1], l1: [0, 1.65, -1.1], fov: 54 },
  devHide:       { set: 'room', c0: [1.2, 1.1, 2.4], c1: [0.7, 1.2, 2.0], l0: [0, 1.25, -1.1], l1: [0, 1.25, -1.1], fov: 56 },
  tweetBoard:    { set: 'void', c0: [0, 2.8, 4.3], c1: [0, 2.8, 3.5], l0: [0, 2.8, 0], l1: [0, 2.8, 0], fov: 52 },
  devSad:        { set: 'room', c0: [-0.9, 1.45, 2.2], c1: [-0.6, 1.5, 1.9], l0: [0, 1.45, -1.2], l1: [0, 1.45, -1.2], fov: 54 },
  countdownTweet:{ set: 'void', c0: [0.9, 2.4, 4.4], c1: [0.2, 3.0, 4.2], l0: [0, 3.1, 0], l1: [0, 3.15, 0], fov: 54, roll: 0.06 },
  countdownClock:{ set: 'void', c0: [0, 3.0, 5.4], c1: [0, 3.0, 4.6], l0: [0, 3.0, 0], l1: [0, 3.0, 0], fov: 52 },
  worldWatch:    { set: 'street', c0: [0, 1.4, 7.2], c1: [0, 1.6, 6.4], l0: [0, 3.2, -2], l1: [0, 3.4, -2], fov: 62 },
  clockZero:     { set: 'void', c0: [0, 3.0, 4.6], c1: [0, 2.8, 5.6], l0: [0, 3.0, 0], l1: [0, 2.9, 0], fov: 52 },
  auction:       { set: 'auction', c0: [0.6, 2.3, -0.9], c1: [-0.2, 2.1, -0.7], l0: [0, 1.6, 3.5], l1: [0, 1.7, 3.5], fov: 56 },
  bidBoard:      { set: 'auction', c0: [0, 2.3, 3.9], c1: [0, 2.4, 3.3], l0: [0, 2.5, -1.4], l1: [0, 2.6, -1.4], fov: 54 },
  whyClose:      { set: 'room', c0: [-0.25, 1.3, 1.4], c1: [-0.1, 1.35, 1.15], l0: [0, 1.5, -1.2], l1: [0, 1.5, -1.2], fov: 54 },
  addictive:     { set: 'street', c0: [-3.6, 1.8, 2.6], c1: [-3.9, 1.6, 2.2], l0: [-6, 1.4, -0.3], l1: [-6, 1.4, -0.2], fov: 56 },
  question:      { set: 'void', c0: [0, 2.9, 5.4], c1: [0, 2.9, 4.7], l0: [0, 2.9, 0], l1: [0, 2.9, 0], fov: 52 },
  endLoop:       { set: 'void', c0: [0.2, 2.3, 4.8], c1: [0.5, 2.3, 4.6], l0: [0, 2.1, 0], l1: [0, 2.15, 0], fov: 50 },
};
function shotAt(t) {
  const sh = window.SHOTS; let cur = sh[sh.length - 1], idx = sh.length - 1;
  if (t < sh[0].start) return { name: sh[0].shot, p: 0, local: 0, s: sh[0], idx: 0 };
  for (let i = 0; i < sh.length; i++) { const s = sh[i]; if (t >= s.start && t < s.start + s.dur) { cur = s; idx = i; break; } }
  return { name: cur.shot, p: clamp((t - cur.start) / cur.dur), local: t - cur.start, s: cur, idx };
}
const camV = new THREE.Vector3();
function faceCam(m) { m.quaternion.copy(camera.quaternion); }
const hms = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = s % 60; return [h, m, x].map(v => String(v).padStart(2, '0')).join(':'); };
const PH0 = V3(0, 2.6, 0);
// gap centres for the scrolling pipes
const gapY = i => 2.2 + rnd(i * 7.7 + 1) * 1.3;

function render(t) {
  const { name, p, local } = shotAt(t);
  const sh = S[name] || S.hookDelete;
  for (const k in SETS) SETS[k].visible = k === sh.set;
  sky.visible = stars.visible = false; scene.fog = null; scene.background = new THREE.Color(0x000000); redL.intensity = 0; warmL.intensity = 0;
  amb.color.set(0xffffff); amb.intensity = 0.85; key.color.set(0xffffff); key.intensity = 1.5; key.position.set(4, 10, 8);
  const k = ease(p);
  const cpos = lerp3(sh.c0, sh.c1, k), clook = lerp3(sh.l0, sh.l1, k);
  camera.position.set(...cpos); camera.lookAt(...clook); camera.fov = sh.fov ?? 50; camera.updateProjectionMatrix();
  if (sh.roll) camera.rotateZ(sh.roll * (1 - k));
  camera.updateMatrixWorld();
  camV.set(...cpos);
  BIRD.g.visible = false; BIRD.g.scale.setScalar(1); BIRD.g.rotation.set(0, 0, 0);

  // ================= VOID =================
  if (sh.set === 'void') {
    VOID.add(BIRD.g);
    scene.background = new THREE.Color(0x0a0c1a); amb.color.set(0xd8e0ff); amb.intensity = 0.9; key.intensity = 1.3;
    const phoneShot = ['hookDelete', 'hookPress', 'endLoop'].includes(name);
    PH.visible = phoneShot; FING.visible = phoneShot; PH.position.copy(PH0);
    FEATH.forEach(f => f.visible = false);
    if (phoneShot) {
      // finger: hovers over DELETE, then (hookPress) slowly presses it — a tight, slow 2-shot (LESSONS film9)
      let press = 0, hover = 0.55 + 0.06 * Math.sin(t * 3);
      if (name === 'hookPress') { press = ease((p - 0.08) / 0.32) * (1 - ease((p - 0.55) / 0.2)); hover = lerp(0.5, 0, ease((p - 0.08) / 0.32)); if (p > 0.55) hover = ease((p - 0.55) / 0.2) * 0.8; }
      if (name === 'endLoop') hover = lerp(1.2, 0.55, ease(p * 1.5));
      const bp = PH0.clone().add(DELPOS);
      FING.scale.setScalar(0.6); FING.position.set(bp.x + 0.02 + hover * 0.5, bp.y - 0.02 - hover * 0.45, bp.z + 0.2 + hover * 0.6); FING.rotation.set(0.42, 0.45, 0);
      const mode = name === 'hookPress' ? (p < 0.3 ? 'delete' : p < 0.55 ? 'pressed' : 'gone') : 'delete';
      drawPhone(mode, 0, t);
      if (name === 'hookPress' && p > 0.5) { const u = (p - 0.5) / 0.5; const ic = PH0.clone().add(ICONPOS);
        FEATH.forEach((f, i) => { f.visible = u < 0.95; const a = f.userData.seed * Math.PI * 2, b = rnd(i + 4) * 1.2 - 0.6; f.position.set(ic.x + Math.cos(a) * u * 1.4, ic.y + Math.sin(a) * u * 1.1 - u * u * 0.8, ic.z + 0.2 + (0.3 + b) * u); f.rotation.set(t * 5 + i, t * 3, a); }); }
      rainBills(VBILLS, t, { on: true, x0: 0, w: 7, top: 6.5, bot: -0.3, z0: -2.6, d: 2.2, speed: 0.3 });
      VLIGHT.color.set(0xff3b30); VLIGHT.intensity = 1.2 + 0.3 * Math.sin(t * 6);
    } else rainBills(VBILLS, t, { on: name === 'question', x0: -1.8, w: 1.0, top: 5.5, bot: 0, z0: -1.5, d: 1.0, speed: 0.25 });
    // rank cards
    const chart = ['emptyChart', 'chartRise'].includes(name);
    RANKS.forEach((m, i) => { m.visible = chart; }); MYC.visible = chart;
    const slotY = i => 4.6 - i * 0.72;
    if (chart) {
      const r = name === 'chartRise' ? ease((p - 0.05) / 0.55) : 0;
      RANKS.forEach((m, i) => { const sh2 = name === 'chartRise' ? ease((r - 0.85) * 6.6) * 0.72 : 0; m.position.set(0, slotY(i) - sh2, 0); });
      const myY = lerp(0.62, slotY(0) + 0.05, r); MYC.position.set(0, myY, 0.12); MYC.scale.setScalar(1 + (name === 'chartRise' && r > 0.98 ? 0.06 * Math.sin(t * 10) : 0));
      const rk = name === 'emptyChart' ? 1287 : Math.max(1, Math.round(1287 * Math.pow(1 - r, 2.2)));
      drawMyCard('#' + fmt(rk));
      MYC.material.opacity = name === 'emptyChart' ? 0.55 : 1;
    }
    NO1A.visible = NO1B.visible = name === 'chartRise';
    if (name === 'chartRise') { NO1A.position.set(0, 5.75, 0.3); NO1B.position.set(0, 5.2, 0.3); NO1A.scale.setScalar(Math.max(0.01, ease((p - 0.62) * 6))); NO1B.scale.setScalar(Math.max(0.01, ease((p - 0.8) * 6))); }
    VBOARD.visible = ['downloadCount', 'countdownClock', 'clockZero'].includes(name); VBOARD.position.set(0, name === 'downloadCount' ? 2.75 : 3.0, 0);
    if (name === 'downloadCount') { const n = lerp(0, 50000000, ease(p / 0.8)); drawCB('OVER', p > 0.8 ? '50,000,000' : fmt(n), 'DOWNLOADS', '#C6FF3D'); }
    if (name === 'countdownClock') drawCB('TAKEDOWN IN', hms(lerp(22 * 3600, 3 * 3600 + 17, ease(p))), 'TIME LEFT', '#ff3b30');
    if (name === 'clockZero') drawCB('TAKEDOWN IN', hms(lerp(4, 0, clamp(p / 0.35))), p > 0.4 ? 'GONE.' : 'TIME LEFT', '#ff3b30');
    TWB.visible = ['tweetBoard', 'countdownTweet'].includes(name); TWB.position.set(0, 2.8, 0); drawTwt(name === 'tweetBoard' ? 'hate' : 'down');
    TWB.scale.setScalar(name === 'countdownTweet' ? 0.85 : Math.max(0.01, ease(p * 4)));
    QA.visible = QB.visible = name === 'question';
    if (name === 'question') { QA.position.set(0, 4.15, 0.3); QB.position.set(0, 3.45, 0.3); QA.scale.setScalar(Math.max(0.01, ease(p * 3)) * (1 + 0.03 * Math.sin(t * 7))); QB.scale.setScalar(Math.max(0.01, ease(p * 3 - 0.6)) * (1 + 0.03 * Math.sin(t * 7 + 2))); }
    // the bird
    if (name === 'emptyChart') { BIRD.g.visible = true; BIRD.g.position.set(0.75, 1.3, 0.6); BIRD.g.scale.setScalar(0.55); poseBird(BIRD, t, { flap: 0.15, flapSpeed: 4, turn: -0.4, tilt: 0.15, expr: 'happy' }); BIRD.eyes.forEach(({ p: pp }) => pp.position.y = -0.04); }
    if (name === 'downloadCount') { BIRD.g.visible = true; const a = t * 1.6; BIRD.g.position.set(Math.cos(a) * 1.15, 3.9 + Math.sin(a * 2) * 0.2, 0.4 + Math.sin(a) * 0.3); BIRD.g.scale.setScalar(0.45); poseBird(BIRD, t, { turn: -Math.sin(a) * 1.2, expr: 'happy' }); }
    if (name === 'countdownClock' || (name === 'clockZero' && p < 0.42)) { BIRD.g.visible = true; BIRD.g.position.set(0.25, 4.32 + Math.abs(Math.sin(t * 9)) * 0.03, 0.1); BIRD.g.scale.setScalar(0.5); poseBird(BIRD, t, { flap: 0.3, expr: 'shock', tilt: Math.sin(t * 20) * 0.05 }); }
    if (name === 'clockZero' && p >= 0.4) { const u = (p - 0.4) / 0.6;
      FEATH.forEach((f, i) => { f.visible = u < 0.95; const a = f.userData.seed * Math.PI * 2; f.position.set(0.25 + Math.cos(a) * (0.3 + u * 1.8), 4.6 + Math.abs(Math.sin(a)) * u * 1.4 - u * u * 0.8, -0.4 - rnd(i + 2) * u); f.rotation.set(t * 5 + i, t * 3, a); f.scale.set(1, 0.4, 2); }); }
    if (name === 'question') { BIRD.g.visible = true; BIRD.g.position.set(0, 1.95, 0.4); BIRD.g.scale.setScalar(0.62); poseBird(BIRD, t, { flap: 0.4, turn: Math.sin(t * 1.5) * 0.8, expr: 'happy' }); }
    if (!['emptyChart'].includes(name)) BIRD.eyes.forEach(({ p: pp }) => pp.position.y = 0);
    if (!phoneShot) { VLIGHT.color.set(['countdownClock', 'clockZero', 'tweetBoard', 'countdownTweet'].includes(name) ? 0xff3b30 : name === 'emptyChart' ? 0x6a7ab8 : 0xC6FF3D); VLIGHT.intensity = 1.2; }
  }

  // ================= GAME =================
  if (sh.set === 'game') {
    GAME.add(BIRD.g); BIRD.g.visible = true;
    scene.background = new THREE.Color(0x6a4ab8); setSky(0x3a2a8a, 0x8a5ab8, 0xff9a6a); sky.visible = true; amb.intensity = 1.0; key.color.set(0xfff0e0); key.intensity = 1.3;
    let speed = 2.4, scroll = t * speed, birdX = 0, by = 2.6, tilt = 0, expr = 'happy', flap = 1, crashed = false, tap = -1;
    // pipe i sits at x = i*3.4 - scroll (wrapped over 5 pipes)
    const SP = 3.4, NP = 5;
    if (name === 'tapFly') { // fly through the gaps
      const xs = scroll / SP; const i0 = Math.floor(xs), f = xs - i0; by = lerp(gapY(i0), gapY(i0 + 1), ease(f)) + Math.abs(Math.sin(t * 4.2)) * 0.3 - 0.15; tilt = Math.cos(t * 4.2) * 0.25; tap = (t * 4.2 / Math.PI) % 1; }
    let frozen = null;
    if (name === 'pipeCrash') { // pipe arrives, bird smacks into it at p = 0.45, falls
      const hit = 0.45; const pt = (t - local) + hit * (S.pipeCrash ? (window.SHOTS.find(s => s.shot === 'pipeCrash').dur) : 1);
      const sc0 = pt * speed; frozen = p > hit ? sc0 : null; scroll = frozen ?? scroll;
      if (p < hit) { by = 2.5 + Math.sin(t * 5) * 0.15; tilt = 0.15; tap = (t * 4 / Math.PI) % 1; }
      else { const u = (p - hit) / (1 - hit); by = Math.max(0.5, 2.5 - u * u * 5); tilt = -1.2 * ease(u * 3); expr = 'dizzy'; flap = 0; crashed = true; }
    }
    if (name === 'crashLoop') { const cyc = (local / 0.7); const ci = Math.floor(cyc), u = cyc - ci; drawTry(47 + ci); scroll = (ci * 7 + u * 1.2) * SP; birdX = 0;
      if (u < 0.45) { by = 3.0 + Math.sin(u * 9) * 0.2; tilt = 0.2; tap = (u * 3) % 1; } else { const v = (u - 0.45) / 0.55; by = Math.max(0.5, 3.0 - v * v * 4); tilt = -1.3 * ease(v * 3); expr = 'dizzy'; flap = 0; crashed = true; } }
    if (name === 'pipeCrash' || name === 'crashLoop') { // one pipe reaches the bird exactly at the hit
      const left = name === 'pipeCrash' ? Math.max(0, 0.45 - p) * window.SHOTS.find(s => s.shot === 'pipeCrash').dur * speed : Math.max(0, 0.45 - ((local / 0.7) % 1)) * 0.7 * speed * 1.6;
      PIPES.forEach((P, i) => { const x = (i - 1) * SP + 1.05 + left; const gy = i === 1 ? (name === 'pipeCrash' ? 4.4 : 1.3) : gapY(i + 3); P.lo.position.set(x, gy - 1.05, 0); P.hi.position.set(x, gy + 1.05, 0); }); }
    if (name === 'tapFly') PIPES.forEach((P, i) => { const idx = Math.floor(scroll / SP) + i - 1; const x = idx * SP - scroll; const gy = gapY(idx); P.lo.position.set(x, gy - 1.05, 0); P.hi.position.set(x, gy + 1.05, 0); });
    BIRD.g.position.set(birdX, by, 0); BIRD.g.rotation.y = Math.PI / 2 - 0.35; BIRD.g.scale.setScalar(0.75); poseBird(BIRD, t, { tilt: 0, pitch: 0, expr, flap });
    BIRD.g.rotation.z = tilt;
    GROUND.userData.strip.t.offset.x = scroll * 0.25; GAME.userData.hills.material.map.offset.x = scroll * 0.01;
    CLOUDS.forEach((c, i) => c.position.x = ((i - 5) * 6 - scroll * 0.3) % 30 + (((i - 5) * 6 - scroll * 0.3) % 30 < -15 ? 30 : 0));
    TAPR.visible = tap >= 0 && !crashed; if (TAPR.visible) { TAPR.position.set(birdX - 0.1, by - 0.1, 0.6); TAPR.scale.setScalar(0.6 + tap * 2.2); TAPR.material.opacity = 1 - tap; faceCam(TAPR); }
    SCOREM.visible = name !== 'crashLoop'; SCOREM.position.set(cpos[0], 4.7, 0.5); drawScore(String(name === 'tapFly' ? Math.floor(scroll / SP) % 7 : 0));
    GOVER.visible = name === 'pipeCrash' && p > 0.6; GOVER.position.set(0.45, 3.0, 0.8); GOVER.scale.setScalar(0.55 * Math.max(0.01, ease((p - 0.6) * 6)));
    TRYM.visible = name === 'crashLoop'; TRYM.position.set(0, 4.75, 0.6);
    BONK.forEach((s, i) => { const u = crashed ? (name === 'crashLoop' ? ((local / 0.7) % 1 - 0.45) / 0.3 : (p - 0.45) / 0.2) : -1; s.visible = u > 0 && u < 1;
      if (s.visible) { const a = s.userData.seed * Math.PI * 2; s.position.set(0.5 + Math.cos(a) * u * 0.8, (name === 'crashLoop' ? 3.0 : 2.5) + Math.sin(a) * u * 0.8, 0.5); } });
  }

  // ================= ROOM =================
  if (sh.set === 'room') {
    ROOM.add(BIRD.g);
    scene.background = new THREE.Color(0x05060c); amb.color.set(0x9ab0d0); amb.intensity = 0.55; key.intensity = 0.6; key.position.set(-3, 6, 6);
    LAMP.intensity = 1.4; LGLOW.intensity = 0.6; FAN.rotation.y = t * 5;
    DEV.g.position.set(0, 0, -1.3); DEV.g.rotation.y = -0.35; DEV.g.visible = true; STOOL.position.set(0, 0.25, -1.3);
    const lapMode = { devTyping: 'code', hanoiWide: 'code', birdBorn: 'sky', devWait: 'flat', whyClose: 'off', devSad: 'off', devHide: 'off', inboxFlood: 'flat', moneyRain: 'sky' }[name] || 'code';
    drawLap(lapMode, name === 'devTyping' ? p : 1); LGLOW.color.set(lapMode === 'off' ? 0x000000 : lapMode === 'flat' ? 0xff6a5a : 0x7df9ff); LGLOW.intensity = lapMode === 'off' ? 0 : 0.6;
    LAP.rotation.y = -1.75;
    const typing = { t, expr: 'focus', armL: [-1.15 + Math.sin(t * 14) * 0.12, 0.1], armR: [-1.15 + Math.cos(t * 15) * 0.12, -0.25], lean: 0.1, turn: 0.35, nod: 0.12 };
    DEV.phone.visible = ['devWait', 'devSad', 'whyClose'].includes(name);
    if (name === 'hanoiWide' || name === 'devTyping') pose(DEV, typing);
    else if (name === 'birdBorn') pose(DEV, { t, expr: p < 0.4 ? 'shock' : 'happy', armL: p < 0.4 ? [-0.5, -0.2] : [-2.7, -0.5], armR: p < 0.4 ? [-0.5, 0.2] : [-2.7, 0.5], turn: 0.4, nod: -0.25, talk: p > 0.4 ? 0.6 : 0 });
    else if (name === 'devWait') pose(DEV, { t, expr: 'sad', armR: [-1.3, 0.3], armL: [-0.2, -0.1], nod: 0.3, sway: Math.sin(t * 0.8) * 0.03 });
    else if (name === 'moneyRain') pose(DEV, { t, expr: 'happy', armL: [-2.8 + Math.sin(t * 8) * 0.2, -0.6], armR: [-2.8 + Math.sin(t * 8 + 1) * 0.2, 0.6], nod: -0.35, bob: Math.abs(Math.sin(t * 7)) * 0.08, talk: 0.7 });
    else if (name === 'inboxFlood') pose(DEV, { t, expr: 'shock', armL: [-1.6, -0.6], armR: [-1.6, 0.6], lean: -0.15, sweat: true, turn: 0.2 });
    else if (name === 'devHide') pose(DEV, { t, expr: 'sad', armL: [-2.5, 0.75], armR: [-2.5, -0.75], nod: 0.35, lean: 0.25 });
    else if (name === 'devSad') pose(DEV, { t, expr: 'sad', armR: [-1.25, 0.35], armL: [-0.15, -0.1], nod: 0.25, turn: 0.1 });
    else if (name === 'whyClose') pose(DEV, { t, expr: 'worry', armR: [-1.0, 0.35], armL: [-0.15, -0.1], nod: 0.05, turn: 0.15 + Math.sin(t * 0.7) * 0.05 });
    if (DEV.phone.visible) DEV.phone.scr.material.color.set(name === 'whyClose' ? 0x15151c : name === 'devWait' ? 0x8ad8ff : 0x8ad8ff);
    // bird hatching out of the laptop
    if (name === 'birdBorn') { const u = ease((p - 0.15) / 0.4); BIRD.g.visible = u > 0.01; BIRD.g.position.set(lerp(0.5, 0.35, u), lerp(1.2, 2.05, u), lerp(-0.6, -0.3, u)); BIRD.g.scale.setScalar(Math.max(0.01, u * 0.5 * (1 + 0.15 * Math.sin(clamp(u) * Math.PI)))); poseBird(BIRD, t, { expr: 'happy', turn: 0.3 }); }
    // money rain: behind the board + low in front (LESSONS film7/9: never across the board's numbers)
    RBOARD.visible = name === 'moneyRain'; RBOARD.position.set(0, 3.55, -1.9); RBOARD.scale.setScalar(Math.max(0.01, ease((p - 0.15) * 4)));
    if (name === 'moneyRain') drawCB('ABOUT', '$50,000', 'A DAY', '#C6FF3D');
    RBILLS.forEach((m, i) => { m.visible = name === 'moneyRain'; if (!m.visible) return; const s = m.userData.seed; const u = (t * 0.32 + s) % 1; const back = i % 2 === 0;
      m.position.set(back ? (rnd(i + 2) - 0.5) * 4 : (i % 4 === 1 ? 1 : -1) * (0.85 + rnd(i + 2) * 0.6), back ? lerp(5.0, 0.2, u) : lerp(2.4, 0.1, u), back ? -2.7 - rnd(i + 3) * 0.3 : -0.1 + rnd(i + 3) * 0.9); m.rotation.set(t * 2.2 + i, t * 1.7 + i * 2, Math.sin(t * 3 + i) * 0.6); });
    // angry messages flood out of the laptop
    RANG.forEach((m, i) => { m.visible = name === 'inboxFlood' || name === 'devHide'; if (!m.visible) return; const s = m.userData.seed;
      if (name === 'inboxFlood') { const u = (t * 0.6 + s) % 1; const a = (i / RANG.length) * Math.PI * 2; m.position.set(0.55 + Math.cos(a) * (0.4 + u * 1.4), 2.3 + Math.sin(a) * u * 0.8 + u * 0.9, -1.9 - u * 0.4 - (i % 3) * 0.2); m.scale.setScalar(0.35 + u * 0.5); }
      else { m.visible = i < 6; const a = i * 1.05 + t * 0.4; m.position.set(Math.cos(a) * 1.5, 2.4 + Math.sin(a * 1.3) * 0.35, -1.9 + Math.sin(a) * 0.3); m.scale.setScalar(0.55); }
      faceCam(m); });
    NOTIF.forEach((n, i) => { n.visible = name === 'devHide'; if (n.visible) { n.position.set(0.45 + (i % 3) * 0.13 - 0.13, 1.02 + Math.floor(i / 3) * 0.12 + ((t * 3 + i * 0.3) % 1) * 0.15, -0.35); faceCam(n); n.scale.setScalar(0.4 + 0.2 * Math.sin(t * 12 + i)); } });
    if (name === 'devHide') { LAP.position.y = 0.9 + Math.abs(Math.sin(t * 40)) * 0.006; }
  }

  // ================= STREET =================
  if (sh.set === 'street') {
    const dusk = name === 'addictive';
    scene.background = new THREE.Color(dusk ? 0xff9a7a : 0x8ec8f0); amb.color.set(dusk ? 0xffd0c0 : 0xffffff); amb.intensity = dusk ? 0.8 : 0.95; key.color.set(dusk ? 0xffb080 : 0xfff0d8); key.intensity = dusk ? 1.1 : 1.5;
    const scr = 0x8ad8ff;
    if (name === 'worldWatch') drawCB('TAKEDOWN IN', hms(lerp(3 * 3600 + 17, 9, ease(p))), 'TIME LEFT', '#ff3b30');
    else drawCB('#1', 'FLAPPY', 'BIRD', '#C6FF3D');
    BIGS.visible = name !== 'busPlayers';
    WALKERS.forEach((b, i) => { b.g.visible = true; b.phone.scr.material.color.set(scr); let x, z, ry = 0, walk = null, ex = 'focus', armL = [-0.3, -0.15], nod = 0.35;
      if (name === 'streetPlayers') { x = [-1.1, 0.9, -0.2, 1.4, -1.6, 0.3, -0.8, 1.9][i]; z = -4 + ((t * 0.7 + i * 1.1) % 5.5) - (i % 2) * 0.4; walk = t * 7 + i; }
      else if (name === 'worldWatch') { x = [-1.2, 0, 1.2, -0.6, 0.6, -1.8, 1.8, 0][i]; z = [0.6, 0.9, 0.6, -0.4, -0.4, -0.6, -0.6, -1.3][i]; ry = -x * 0.08; nod = 0.4; ex = 'worry'; }
      else if (name === 'rageFace') { x = i === 0 ? 0 : [-2.2, 2.2, -1.5, 1.6, -2.8, 2.8, 0.8, -0.8][i]; z = i === 0 ? 0 : -4 - (i % 3); }
      else if (name === 'addictive') { x = -6 + [0.4, -1.4, 1.2, -0.8, 1.9, -2.2, 0.6, 2.4][i]; z = [-3, -2.5, -3.5, -5, -4.5, -6, -6, -5.5][i]; walk = t * 6 + i; ry = 0;
        if (i === 0) { const u = clamp((local) / 1.0); z = lerp(-2.2, 0.1, u); x = -6 + 0.05; if (u >= 1) walk = null; }
        if (i === 1 || i === 2) { const u = clamp(local / 1.1); x = -6 + (i === 1 ? lerp(-1.6, -0.55, u) : lerp(1.4, 0.4, u)); z = -1.6; ry = i === 1 ? 1.2 : -1.2; walk = u < 1 ? t * 6 + i : null; } }
      else { x = 0; z = -20; b.g.visible = false; }
      b.g.position.set(x, 0, z); b.g.rotation.y = ry;
      if (Math.hypot(cpos[0] - x, cpos[2] - z) < 2.0 && !(name === 'rageFace' && i === 0)) b.g.visible = false;
      const phoneArm = [-1.25 + Math.sin(t * 2 + i) * 0.05, 0.35];
      if (name === 'rageFace' && i === 0) { pose(b, { t, expr: 'angry', armR: [-1.4 + Math.sin(t * 30) * 0.06, 0.35], armL: [-2.6 + Math.sin(t * 9) * 0.3, -0.7], talk: 0.8 + 0.2 * Math.sin(t * 20), lean: -0.08, nod: 0.05 }); b.phone.rotation.z = Math.sin(t * 40) * 0.1; }
      else if (name === 'addictive' && i === 0 && local > 1.0) { const v = clamp((local - 1.0) / 0.4); pose(b, { t, expr: 'shock', armR: phoneArm, armL: [-0.5, -0.4], lean: -0.3 * Math.sin(v * Math.PI), nod: -0.2 }); b.g.position.z -= 0.15 * Math.sin(v * Math.PI); }
      else if (name === 'addictive' && (i === 1 || i === 2) && local > 1.1) pose(b, { t, expr: 'shock', armR: phoneArm, armL: [-0.6, -0.3], lean: -0.15 });
      else pose(b, { t: t + i, expr: ex, armR: phoneArm, armL, walk, nod, blinkOff: i, sway: walk == null ? Math.sin(t * 2 + i) * 0.03 : undefined });
      if (name !== 'rageFace') b.phone.rotation.z = 0; });
    SITTERS.forEach((b, i) => { b.g.position.set(-0.9 + i * 0.9, 0.1, -0.2); b.g.rotation.y = 0; b.g.visible = name === 'busPlayers'; b.phone.scr.material.color.set(scr);
      const rage = i === 1 && p > 0.5; pose(b, { t: t + i, expr: rage ? 'angry' : 'focus', armR: rage ? [-2.8, 0.6] : [-1.25, 0.35], armL: rage ? [-2.8, -0.6] : [-1.0 + Math.sin(t * 12 + i) * 0.1, -0.1], nod: rage ? -0.2 : 0.35, talk: rage ? 0.9 : 0, bob: rage ? Math.abs(Math.sin(t * 14)) * 0.05 : 0, blinkOff: i }); });
    RAGEB.forEach((m, i) => { m.visible = name === 'rageFace' && p > 0.2; if (!m.visible) return; const u = ((t - 0) * 0.8 + i / 6) % 1; const a = -0.4 + (i % 2 ? 1 : -1) * (0.9 + (i % 3) * 0.25); m.position.set(Math.cos(a) * (0.8 + u * 0.7) * (i % 2 ? 1 : -1) * 0.9, 1.9 + u * 0.9, -0.6 - u * 0.3); m.scale.setScalar(0.5 * Math.sin(u * Math.PI)); faceCam(m); });
    SBONK.forEach((s, i) => { const u = name === 'addictive' ? (local - 1.0) / 0.6 : -1; s.visible = u > 0 && u < 1; if (s.visible) { const a = i / 6 * Math.PI * 2 + t * 4; s.position.set(-6 + Math.cos(a) * 0.45, 2.1, 0.25 + Math.sin(a) * 0.2); } });
  }

  // ================= DOOR =================
  if (sh.set === 'door') {
    scene.background = new THREE.Color(0x06070e); amb.color.set(0xa0b0e0); amb.intensity = 1.1; key.intensity = 1.1; key.position.set(-3, 6, 6);
    const fl = Math.max(0, Math.sin(t * 23) * Math.sin(t * 7.3)); FLASHL.intensity = fl > 0.6 ? 3.5 : 0;
    REPS.forEach((b, i) => { const x = [-1.1, 0.0, 1.1, -0.55, 0.6, 1.7][i], z0 = [-1.0, -0.6, -1.0, -2.4, -2.3, -3.0][i]; const z = z0 - 1.2 - 1.6 * (1 - ease(p * 1.3)); b.g.position.set(x, 0, z); b.g.rotation.y = -x * 0.12;
      const camUp = i % 2 === 0; pose(b, { t: t + i, expr: i % 2 ? 'focus' : 'shock', armR: camUp ? [-1.4, 0.15] : [-1.35, 0.25], armL: i % 2 ? [-1.45, -0.2] : [-0.3, -0.2], walk: p < 0.6 ? t * 8 + i : null, talk: i % 2 ? 0.5 + 0.5 * Math.sin(t * 13 + i) : 0, blinkOff: i });
      CAMS[i].flash.visible = Math.sin(t * (17 + i * 3) + i * 2) > 0.85; });
  }

  // ================= AUCTION =================
  if (sh.set === 'auction') {
    scene.background = new THREE.Color(0x0a0406); amb.color.set(0xffd8c8); amb.intensity = 0.6; key.intensity = 0.8; key.color.set(0xffe0c0);
    APH.rotation.y = Math.sin(t * 0.8) * 0.4;
    AUCT.g.position.set(1.05, 0, -2.1); AUCT.g.rotation.y = -0.35; POD.position.set(1.0, 0.55, -1.55); POD.rotation.y = -0.35;
    const slam = name === 'bidBoard' && p > 0.82 ? Math.sin(clamp((p - 0.82) / 0.1) * Math.PI) : 0;
    pose(AUCT, { t, expr: name === 'bidBoard' && p > 0.82 ? 'happy' : 'focus', armR: [-1.6 - slam * 0.8 + (name === 'auction' ? Math.sin(t * 6) * 0.2 : 0), 0.3], armL: [-0.9, -0.5], talk: 0.6 + 0.4 * Math.sin(t * 15) });
    BIDDERS.forEach((b, i) => { const x = [-1.2, 0, 1.2, -0.6, 0.6][i], z = [3.4, 3.6, 3.4, 4.5, 4.5][i]; b.g.position.set(x, 0, z); b.g.rotation.y = Math.PI + x * 0.15;
      const up = name === 'auction' ? p > 0.1 + i * 0.15 : i === 1; const ph = (t * 3 + i) % 1;
      pose(b, { t: t + i, expr: up ? 'happy' : 'focus', armR: up ? [-2.9 + Math.sin(t * 6 + i) * 0.1, 0.2] : [-0.3, 0.2], armL: [-0.3, -0.2], bob: up ? Math.abs(Math.sin(t * 6 + i)) * 0.05 : 0, talk: up ? 0.5 : 0, blinkOff: i });
      b.pad.visible = true; });
    ABOARD.visible = name === 'bidBoard'; ABOARD.position.set(0, 3.55, -1.8);
    if (name === 'bidBoard') { const v = p < 0.75 ? lerp(1499, 90000, ease(p / 0.75)) : 90000; drawCB('TOP BID', '$' + fmt(Math.round(v / 100) * 100 - (p < 0.02 ? 1 : 0)), 'USED PHONE\nWITH THE GAME', '#C6FF3D'); }
  }

  // ----- camera shake / handheld -----
  const shakeAmt = ['hookPress', 'pipeCrash', 'rageFace', 'pressDoor'].includes(name) && p > 0.3 && p < 0.6 ? 0.016 : 0.003;
  camera.position.x += Math.sin(t * 1.7) * 0.01 + Math.sin(t * 37) * shakeAmt; camera.position.y += Math.sin(t * 2.3 + 1) * 0.01 + Math.cos(t * 41) * shakeAmt;
  renderer.render(scene, camera);
}
const tStart = n => { const s = window.SHOTS.find(x => x.shot === n); return s ? s.start : 0; };
window.FILM = { render };
phsKey = ''; twtKey = ''; cbKey = ''; lsKey = ''; myKey = ''; scoreKey = ''; tryKey = '';
window.FILM_READY = true;
