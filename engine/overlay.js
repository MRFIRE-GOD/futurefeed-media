// futur.efeed engine — the 2D card layer (film23). LESSONS film21 + film22: camera-pinned 3D cards clipped in 'insert' shots and went soft under depth of field on wide shots.
// Flat things (stamps, ID cards, quotes, name cards, speech bubbles) now live on one 2D canvas over the WebGL frame: always sharp, never clipped, never behind geometry.
// Usage: in render(t) push cards into window.CARDS = [{ kind, v, x, y, w, W, H, rot, k, op, shadow }] (x, y in -1..1 screen units, y up; w = width as a fraction of the frame width;
// W, H = the card's own canvas size; k = pop-in progress 0..1 (back-out overshoot), op = opacity). film.html calls OVERLAY(ctx, draw) after FILM.render(t), with draw = window.HUDDRAW.
(function () {
  const pool = [];
  const back = k => { if (k >= 1) return 1; const c = 1.70158, x = k - 1; return 1 + (c + 1) * x * x * x + c * x * x; };
  window.OVERLAY = function (ctx, draw) {
    ctx.clearRect(0, 0, 1080, 1920); const L = window.CARDS || [];
    L.forEach((c, i) => {
      const k = Math.max(0, Math.min(1, c.k ?? 1)); if (k <= 0 || (c.op ?? 1) <= 0) return;
      const W = c.W ?? 900, H = c.H ?? 500; let o = pool[i]; if (!o) o = pool[i] = document.createElement('canvas'); if (o.width !== W || o.height !== H) { o.width = W; o.height = H; }
      const ox = o.getContext('2d'); ox.clearRect(0, 0, W, H); draw(ox, W, H, c.kind, c.v || {});
      const w = 1080 * (c.w ?? 0.7), h = w * H / W, s = back(k);
      ctx.save(); ctx.globalAlpha = Math.min(1, k * 4) * (c.op ?? 1); ctx.translate(540 + (c.x ?? 0) * 540, 960 - (c.y ?? 0) * 960); ctx.rotate(c.rot ?? 0); ctx.scale(s, s);
      if (c.shadow !== false) { ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14; }
      ctx.drawImage(o, -w / 2, -h / 2, w, h); ctx.restore();
    });
  };
})();
