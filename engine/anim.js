// futur.efeed engine v2 — motion. GSAP eases + closed-form springs; everything is a pure function of time so frames can render in any order.
import gsap from '/render/node_modules/gsap/index.js';
const c01 = x => Math.max(0, Math.min(1, x)), cache = {};
export const E = (name, x) => (cache[name] ??= gsap.parseEase(name))(c01(x));                       // E('expo.out', p)
export const spring = (x, f = 2.2, d = 0.42) => x <= 0 ? 0 : 1 - Math.exp(-d * 2 * Math.PI * f * x) * (Math.cos(2 * Math.PI * f * Math.sqrt(1 - d * d) * x) + d / Math.sqrt(1 - d * d) * Math.sin(2 * Math.PI * f * Math.sqrt(1 - d * d) * x)); // x in SECONDS, 0 -> 1 with overshoot
export const antic = (x, a = 0.12) => { x = c01(x); return x < 0.25 ? -a * Math.sin(x / 0.25 * Math.PI / 2) : -a + (1 + a) * E('back.out(1.6)', (x - 0.25) / 0.75); }; // wind up, go, overshoot, settle
export const hit = (t, t0, d = 0.35) => t < t0 ? 0 : Math.exp(-(t - t0) / d * 4) ;                     // 1 -> 0 kick (flash, squash, shake)
export const shake = (t, amt) => [amt * (Math.sin(t * 61) + 0.5 * Math.sin(t * 97 + 1)), amt * (Math.cos(t * 53) + 0.5 * Math.sin(t * 89 + 2))];
const TL = {};
export const timeline = (key, build) => { if (!TL[key]) { const o = {}, tl = gsap.timeline({ paused: true }); build(tl, o); TL[key] = { tl, o }; } return s => { TL[key].tl.seek(Math.max(0, s), true); return TL[key].o; }; }; // const v = timeline('door', (tl,o)=>{o.a=0; tl.to(o,{a:1,duration:.5})})(local)
// film20: camera ease that never parks — 80 % antic (wind-up, overshoot, settle) + 20 % linear drift, so the lens is still moving on the last frame of a shot (review: cameras froze in the back half of shots)
export const camK = (x, a = 0.035) => { x = c01(x); return 0.8 * antic(x, a) + 0.2 * x; };
