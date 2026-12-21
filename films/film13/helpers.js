// =====================================================================
// film9 — "The internet broke Microsoft's AI in 16 hours" (Tay, 23–24 March 2016)
// =====================================================================
await Promise.all([document.fonts.load('700 40px "Space Grotesk"'), document.fonts.load('600 30px Inter'), document.fonts.load('500 20px "JetBrains Mono"')]);
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const box = (w, h, d, c, k = 1.02, parent) => inked(new THREE.BoxGeometry(w, h, d), toon(c), k, parent);
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
const plane = (w, h, mat, parent) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); if (parent) parent.add(m); return m; };
const texMat = (T, extra = {}) => new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false, ...extra });
function labelPlane(text, color, size, w, h, W, H, bg, border) { const L = canvasTex(w, h); const c = L.x;
  if (bg) { c.fillStyle = bg; rr(c, 6, 6, w - 12, h - 12, 26); c.fill(); c.lineWidth = 10; c.strokeStyle = border || '#07070c'; c.stroke(); }
  c.font = `700 ${size}px Space Grotesk, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
  const lines = text.split('\n'); lines.forEach((ln, i) => { const y = h / 2 + (i - (lines.length - 1) / 2) * size * 1.05;
    c.lineWidth = 10; c.strokeStyle = '#07070c'; if (color !== '#111118') c.strokeText(ln, w / 2, y); c.fillStyle = color; c.fillText(ln, w / 2, y); });
  return new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: L.t, transparent: true, toneMapped: false })); }
const fmt = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
function mkFloor(parent, w, d, c) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), toon(c)); m.rotation.x = -Math.PI / 2; parent.add(m); return m; }
function mkWall(parent, w, h, x, y, z, ry, c) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), toon(c)); m.position.set(x, y, z); m.rotation.y = ry; parent.add(m); return m; }
function heart(c, x, y, s, col) { c.fillStyle = col; c.beginPath(); c.moveTo(x, y + s * 0.35); c.bezierCurveTo(x, y, x - s * 0.5, y - s * 0.1, x - s * 0.5, y + s * 0.3);
  c.bezierCurveTo(x - s * 0.5, y + s * 0.6, x, y + s * 0.8, x, y + s); c.bezierCurveTo(x, y + s * 0.8, x + s * 0.5, y + s * 0.6, x + s * 0.5, y + s * 0.3); c.bezierCurveTo(x + s * 0.5, y - s * 0.1, x, y, x, y + s * 0.35); c.fill(); }
const PHONEGEO = new THREE.BoxGeometry(0.13, 0.26, 0.025);
function phoneIn(b, side = 1, scr = 0x7ab8ff) { const p = new THREE.Group(); b.arms[side].add(p); p.position.set(0, -0.6, 0.08);
  p.add(new THREE.Mesh(PHONEGEO, toon(0x15151a))); const s = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.22), flat(scr)); s.position.z = 0.016; p.add(s); p.scr = s; return p; }
function hood(b, c) { const h = inked(new THREE.SphereGeometry(0.56, 24, 16, Math.PI / 2 + 1.0, Math.PI * 2 - 2.0, 0, Math.PI / 1.7), toon(c), 1.03, b.head); h.position.set(0, 0.0, -0.1); h.children[0].material.side = THREE.DoubleSide; h.scale.set(1.08, 1.04, 1.0); return h; }
function glasses(b) { const g = new THREE.Group(); b.head.add(g);
  for (const sx of [-1, 1]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.022, 8, 24), flat(0x1b1b22)); r.position.set(sx * 0.15, 0.19, 0.47); r.rotation.y = sx * 0.3; g.add(r); } return g; }
function badge(b, col = 0xffffff) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.2), flat(col)); m.position.set(0.22, 1.05, 0.49); m.rotation.y = 0.35; b.torso.add(m); return m; }

// counter board (portrait)
const CB = canvasTex(640, 760); let cbKey = '';
function drawCB(top, n, bottom, col) { const key = top + n + bottom + col; if (key === cbKey) return; cbKey = key; const c = CB.x;
  c.fillStyle = '#0a0a0e'; rr(c, 4, 4, 632, 752, 40); c.fill(); c.strokeStyle = col; c.lineWidth = 16; rr(c, 10, 10, 620, 740, 36); c.stroke(); c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  c.font = '700 68px Space Grotesk, sans-serif'; c.fillStyle = '#ffffff'; c.fillText(top, 320, 130);
  let fs = 200; c.font = `700 ${fs}px Space Grotesk, sans-serif`; while (c.measureText(n).width > 580) { fs -= 6; c.font = `700 ${fs}px Space Grotesk, sans-serif`; } c.fillStyle = col; c.fillText(n, 320, 420);
  c.font = '700 64px Space Grotesk, sans-serif'; c.fillStyle = '#b8b8c4'; bottom.split('\n').forEach((l, k) => c.fillText(l, 320, 570 + k * 76)); CB.t.needsUpdate = true; }
const CBM = texMat(CB);
function mkBoard(parent, w, h) { const g = new THREE.Group(); parent.add(g); box(w + 0.1, h + 0.1, 0.06, 0x07070c, 1.0, g); const m = plane(w, h, CBM, g); m.position.z = 0.06; return g; }

