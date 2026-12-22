// futur.efeed engine v2 — picture pipeline. Import from common.js, then call PIPE.render(scene, camera, opts) instead of renderer.render.
// One lit HDR pass -> contact shadows (AO) -> glow (bloom) -> depth of field -> camera motion blur / whip -> colour grade + grain.
import * as THREE from '/render/node_modules/three/build/three.module.js';
const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
export function makePipe(renderer, W, H) {
  const rt = (w, h, o = {}) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, ...o });
  const main = rt(W, H, { samples: 4, depthBuffer: true }); main.depthTexture = new THREE.DepthTexture(W, H, THREE.UnsignedIntType); main.depthTexture.minFilter = main.depthTexture.magFilter = THREE.NearestFilter;
  const w2 = W >> 1, h2 = H >> 1, w4 = W >> 2, h4 = H >> 2, w8 = W >> 3, h8 = H >> 3;
  const ao0 = rt(w2, h2), ao1 = rt(w2, h2), b4a = rt(w4, h4), b4b = rt(w4, h4), b8a = rt(w8, h8), b8b = rt(w8, h8), d4a = rt(w4, h4), d4b = rt(w4, h4);
  const cam2 = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), sc2 = new THREE.Scene(), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false; sc2.add(quad);
  const mat = (fs, u) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: 'precision highp float; varying vec2 vUv;\n' + fs, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false });
  const U = v => ({ value: v });
  const DEPTH = `uniform sampler2D tD; uniform float near, far; float lin(vec2 u){ float z = texture2D(tD, u).x; return near * far / (far - z * (far - near)); }`;
  const M = {
    ao: mat(`${DEPTH} uniform vec2 px, tanF; uniform float radius;
      vec3 vp(vec2 u){ float d = lin(u); return vec3((u * 2.0 - 1.0) * tanF * d, -d); }
      void main(){ vec3 p = vp(vUv); if (-p.z > 60.0) { gl_FragColor = vec4(1.0); return; }
        vec3 dx1 = vp(vUv + vec2(px.x, 0.0)) - p, dx2 = p - vp(vUv - vec2(px.x, 0.0)), dy1 = vp(vUv + vec2(0.0, px.y)) - p, dy2 = p - vp(vUv - vec2(0.0, px.y));
        vec3 dx = abs(dx1.z) < abs(dx2.z) ? dx1 : dx2, dy = abs(dy1.z) < abs(dy2.z) ? dy1 : dy2; vec3 n = normalize(cross(dx, dy));
        float rp = min(radius / (tanF.y * -p.z) * 0.5, 0.12), a = 6.2831 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))), o = 0.0;
        for (int i = 0; i < 10; i++) { float f = (float(i) + 0.5) / 10.0, an = a + f * 14.7; vec2 q = vUv + vec2(cos(an) * tanF.y / tanF.x, sin(an)) * rp * f;
          vec3 v = vp(q) - p; float l = length(v); o += max(0.0, dot(n, v) / (l + 1e-4) - 0.12) * smoothstep(radius * 1.6, radius * 0.3, l); }
        gl_FragColor = vec4(vec3(clamp(1.0 - o / 10.0 * 2.0, 0.0, 1.0)), 1.0); }`, { tD: U(null), near: U(0), far: U(0), px: U(new THREE.Vector2(1 / w2, 1 / h2)), tanF: U(new THREE.Vector2()), radius: U(0.42) }),
    aoBlur: mat(`uniform sampler2D tA; uniform vec2 px; void main(){ float s = 0.0; for (int x = 0; x < 4; x++) for (int y = 0; y < 4; y++) s += texture2D(tA, vUv + (vec2(float(x), float(y)) - 1.5) * px).r; gl_FragColor = vec4(vec3(s / 16.0), 1.0); }`, { tA: U(null), px: U(new THREE.Vector2(1 / w2, 1 / h2)) }),
    bright: mat(`uniform sampler2D tC; uniform vec2 px; uniform float th; void main(){ vec3 c = vec3(0.0); for (int i = 0; i < 4; i++) { vec4 s = texture2D(tC, vUv + px * vec2(i < 2 ? -1.0 : 1.0, i == 0 || i == 2 ? -1.0 : 1.0)); c += min(s.rgb, vec3(6.0)) * smoothstep(0.55, 0.95, s.a); } // painted (toon) surfaces write alpha 0.4: only light sources glow
 c *= 0.25;
      float m = max(c.r, max(c.g, c.b)), mi = min(c.r, min(c.g, c.b)), sat = (m - mi) / (m + 1e-3); float k = smoothstep(th, th + 0.5, m * (0.28 + 1.0 * sat)); gl_FragColor = vec4(c * k, 1.0); }`, { tC: U(null), px: U(new THREE.Vector2(1 / W, 1 / H)), th: U(0.62) }),
    blur: mat(`uniform sampler2D tC; uniform vec2 dir; void main(){ vec4 s = texture2D(tC, vUv) * 0.1964; s += (texture2D(tC, vUv + dir * 1.411) + texture2D(tC, vUv - dir * 1.411)) * 0.2969; s += (texture2D(tC, vUv + dir * 3.294) + texture2D(tC, vUv - dir * 3.294)) * 0.0945; s += (texture2D(tC, vUv + dir * 5.176) + texture2D(tC, vUv - dir * 5.176)) * 0.0104; gl_FragColor = s; }`, { tC: U(null), dir: U(new THREE.Vector2()) }),
    coc: mat(`${DEPTH} uniform sampler2D tC; uniform vec2 px; uniform float focus, ap; void main(){ vec4 s = vec4(0.0); for (int i = 0; i < 4; i++) { vec2 u = vUv + px * vec2(i < 2 ? -1.0 : 1.0, i == 0 || i == 2 ? -1.0 : 1.0); float d = lin(u), c = clamp(abs(d - focus) / d * ap - 0.25, 0.0, 1.0) + 0.002; s += vec4(min(texture2D(tC, u).rgb, vec3(4.0)) * c, c); } gl_FragColor = s * 0.25; }`, { tC: U(null), tD: U(null), near: U(0), far: U(0), px: U(new THREE.Vector2(1 / W, 1 / H)), focus: U(4), ap: U(1) }),
    out: mat(`${DEPTH} uniform sampler2D tC, tA, tB4, tB8, tS; uniform float focus, ap, aoK, blK, t, whip, sat, con, vig, grain, expo, warm; uniform mat4 reproj; uniform float mb; uniform vec2 px; uniform vec3 shTint, hiTint;
      vec3 srgb(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
      float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      vec3 base(vec2 u){ vec3 c = texture2D(tC, u).rgb; float d = lin(u); c *= mix(vec3(1.0), mix(vec3(0.20, 0.13, 0.27), vec3(1.0), texture2D(tA, u).r), aoK * smoothstep(60.0, 25.0, d));
        if (ap > 0.0) { float k = clamp(abs(d - focus) / d * ap - 0.25, 0.0, 1.0); vec4 s = texture2D(tS, u); c = mix(c, s.rgb / max(s.a, 1e-3), smoothstep(0.0, 0.5, k)); } return c; }
      void main(){ vec2 u = vUv, v = vec2(0.0);
        if (mb > 0.0) { float z = texture2D(tD, u).x; vec4 q = reproj * vec4(vec3(u, z) * 2.0 - 1.0, 1.0); v = clamp((u - (q.xy / q.w * 0.5 + 0.5)) * mb, -0.05, 0.05); }
        v += vec2(whip, 0.0); vec3 c;
        if (dot(v, v) > 4e-6) { c = vec3(0.0); float j = h(gl_FragCoord.xy) - 0.5; for (int i = 0; i < 9; i++) c += base(clamp(u + v * ((float(i) + j) / 8.0 - 0.5), 0.001, 0.999)); c /= 9.0; } else c = base(u);
        c += (texture2D(tB4, u).rgb * 0.45 + texture2D(tB8, u).rgb * 0.75) * blK; c *= expo;
        { float m = max(c.r, max(c.g, c.b)); vec3 a = c / (1.0 + max(vec3(0.0), c - 0.75) * 0.6), b = c * (m > 0.75 ? (0.75 + 0.25 * (1.0 - exp(-(m - 0.75) / 0.45))) / m : 1.0); c = mix(a, b, 0.8); } // filmic knee that keeps the hue: skin stays skin
 c = srgb(clamp(c, 0.0, 1.0));
        float l = dot(c, vec3(0.299, 0.587, 0.114)); c = mix(vec3(l), c, sat); c = mix(c, c * c * (3.0 - 2.0 * c), con);
        c += shTint * (1.0 - smoothstep(0.0, 0.55, l)) + hiTint * smoothstep(0.45, 1.0, l); c *= vec3(1.0 + warm, 1.0, 1.0 - warm);
        vec2 e = (vUv - vec2(0.5, 0.52)) * vec2(0.85, 1.0); c *= 1.0 - vig * smoothstep(0.28, 0.78, length(e));
        c += (h(gl_FragCoord.xy + fract(t * 7.13) * 911.0) - 0.5) * grain * (1.0 - 0.6 * l); gl_FragColor = vec4(c, 1.0); }`,
      { tC: U(null), tA: U(null), tB4: U(null), tB8: U(null), tS: U(null), tD: U(null), near: U(0), far: U(0), focus: U(4), ap: U(0), aoK: U(0.85), blK: U(0.55), t: U(0), whip: U(0), sat: U(1.1), con: U(0.35), vig: U(0.42), grain: U(0.045), expo: U(1), warm: U(0), reproj: U(new THREE.Matrix4()), mb: U(0), px: U(new THREE.Vector2(1 / W, 1 / H)), shTint: U(new THREE.Vector3(0.0, 0.008, 0.028)), hiTint: U(new THREE.Vector3(0.02, 0.008, -0.012)) }),
  };
  const pass = (m, target) => { quad.material = m; renderer.setRenderTarget(target); renderer.render(sc2, cam2); };
  const DEF = { ao: 0.85, bloom: 0.55, bloomTh: 0.62, focus: null, aperture: 0, sat: 1.1, contrast: 0.35, vignette: 0.42, grain: 0.045, exposure: 1, warm: 0, whip: 0, motionBlur: 0.6 };
  const prev = { vp: new THREE.Matrix4(), t: -9, cut: null }, vp = new THREE.Matrix4(), inv = new THREE.Matrix4();
  function render(scene, camera, o = {}) {
    const q = { ...DEF, ...o }; camera.updateMatrixWorld(); camera.updateProjectionMatrix();
    renderer.setRenderTarget(main); renderer.clear(); renderer.render(scene, camera);
    const tf = Math.tan(camera.fov * Math.PI / 360), D = main.depthTexture;
    for (const k of ['ao', 'coc', 'out']) { const u = M[k].uniforms; u.tD.value = D; u.near.value = camera.near; u.far.value = camera.far; }
    if (q.ao > 0) { M.ao.uniforms.tanF.value.set(tf * camera.aspect, tf); pass(M.ao, ao0); M.aoBlur.uniforms.tA.value = ao0.texture; pass(M.aoBlur, ao1); }
    const bl = (src, a, b, w, h, s = 1) => { M.blur.uniforms.tC.value = src; M.blur.uniforms.dir.value.set(s / w, 0); pass(M.blur, a); M.blur.uniforms.tC.value = a.texture; M.blur.uniforms.dir.value.set(0, s / h); pass(M.blur, b); };
    M.bright.uniforms.tC.value = main.texture; M.bright.uniforms.th.value = q.bloomTh; pass(M.bright, b4a); bl(b4a.texture, d4b, b4b, w4, h4); bl(b4b.texture, b8a, b8b, w8, h8); bl(b8b.texture, b8a, b8b, w8, h8, 2.2);
    if (q.aperture > 0) { const u = M.coc.uniforms; u.tC.value = main.texture; u.focus.value = q.focus ?? 4; u.ap.value = q.aperture; pass(M.coc, d4a); bl(d4a.texture, d4b, d4a, w4, h4, 1.0); }
    const u = M.out.uniforms; u.tC.value = main.texture; u.tA.value = ao1.texture; u.tB4.value = b4b.texture; u.tB8.value = b8b.texture; u.tS.value = d4a.texture;
    u.focus.value = q.focus ?? 4; u.ap.value = q.aperture; u.aoK.value = q.ao; u.blK.value = q.bloom; u.t.value = q.t ?? 0; u.whip.value = q.whip; u.sat.value = q.sat; u.con.value = q.contrast; u.vig.value = q.vignette; u.grain.value = q.grain; u.expo.value = q.exposure; u.warm.value = q.warm;
    vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); const cont = q.t != null && q.t > prev.t && q.t - prev.t < 0.05 && q.cut === prev.cut;
    u.mb.value = cont ? q.motionBlur : 0; if (cont) u.reproj.value.multiplyMatrices(prev.vp, inv.copy(vp).invert());
    prev.vp.copy(vp); prev.t = q.t ?? -9; prev.cut = q.cut;
    pass(M.out, null);
  }
  return { render };
}
