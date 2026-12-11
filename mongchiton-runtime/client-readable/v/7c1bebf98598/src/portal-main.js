import {
  b as c,
  c as d,
  f as e,
  g,
  h,
  i,
  j as k,
  k as l,
  l as n,
  m as o,
  n as p,
  o as q,
} from "./chunk-75BPVTPC.js";
import { a as r } from "./chunk-25DKH2CB.js";
import { b as s, d as t, e as u } from "./chunk-VX66INII.js";
import { b as v, e as x, h as y, i as A, j as C } from "./chunk-7L5GGQ6D.js";
import "./chunk-2FIECZBC.js";
import "./chunk-JFBACHMP.js";
import { c as E, d as G } from "./chunk-FNXCZQBV.js";
import { N as L } from "./chunk-DIDV7LM4.js";
import "./chunk-AW75MBJ3.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import { g as M, h as N, i as P, j as R } from "./chunk-ZLX4FFQG.js";
import { f as S } from "./chunk-NP2TEURA.js";
import { b as T, c as V, d as a0, f as a1, o as a2 } from "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import {
  A as a3,
  f as a4,
  g as a5,
  h as a6,
  j as a7,
  k as a8,
  l as a9,
  r as aa,
  s as ab,
  t as ac,
} from "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var eo = new URL("../vendor/three/three.module.min.js", import.meta.url).href,
  _e = 26,
  oo = 90,
  F = ["shaolin", "taohua", "quanzhen", "gumu"],
  no = { shaolin: 1026 / 1389, taohua: 762 / 1218, quanzhen: 1063 / 1180, gumu: 903 / 1278 },
  so = { shaolin: 0.9, taohua: 1, quanzhen: 1, gumu: 0.9 },
  Pe = { shaolin: 0.04, taohua: 0, quanzhen: 0, gumu: 0.04 },
  lt = { shaolin: 0, gumu: 0, taohua: 1, quanzhen: 1 },
  Fe = { shaolin: 0.7, gumu: 0.7, taohua: 1, quanzhen: 1 },
  Be = { wide: 0.38, tall: 0.5 },
  io = 1.06,
  ao = 1.3,
  ro = 64,
  co = {
    shaolin: { rim: [1, 0.78, 0.48], glow: [1, 0.62, 0.32] },
    quanzhen: { rim: [0.86, 0.94, 1], glow: [0.62, 0.82, 1] },
    gumu: { rim: [1, 0.8, 0.5], glow: [1, 0.58, 0.36] },
    taohua: { rim: [1, 0.86, 0.9], glow: [1, 0.62, 0.72] },
  },
  lo = (ad) => a3("img/brand/" + ad),
  nt = {
    bg: { pc: "web-bg-pc", mobile: "web-bg-mobile", formats: ["avif", "webp", "jpg"] },
    cloud: "web-cloud",
    hero: (ad, af) => "web-hero-" + ad + (af ? "-m" : ""),
    title: (ad) => "web-title-" + ad,
    face: (ad) => "web-face-" + ad,
  };
function uo(ad = {}) {
  let af = !!ad.touch || Math.min(ad.width || 1920, ad.height || 1080) < 600,
    ag = (ad.cores > 0 && ad.cores <= 4) || (ad.memGB > 0 && ad.memGB <= 3),
    ah = ad.dpr || 1,
    ai;
  return (
    ad.force === "low" || (af && ag)
      ? (ai = {
          tier: "low",
          pixelRatio: Math.min(ah, 1.25),
          petals: 36,
          motes: 18,
          mist: 1,
          rays: !1,
          cloud: !1,
        })
      : ad.force === "mid" || af || ag
        ? (ai = {
            tier: "mid",
            pixelRatio: Math.min(ah, 2),
            petals: 70,
            motes: 30,
            mist: 2,
            rays: !0,
            cloud: !0,
          })
        : (ai = {
            tier: "high",
            pixelRatio: Math.min(ah, 2),
            petals: 130,
            motes: 56,
            mist: 2,
            rays: !0,
            cloud: !0,
          }),
    (ai.small = ai.tier === "low" || Math.max(ad.width || 1920, ad.height || 1080) * ah < 1300),
    (ai.animate = !ad.reducedMotion),
    ai.animate || ((ai.petals = 0), (ai.motes = 0)),
    ai
  );
}
var Dt = (ad) => Math.max(0, Math.min(1, ad)),
  Bt = (ad) => 1 - Math.pow(1 - Dt(ad), 3),
  ho = (ad) => {
    let af = Dt(ad);
    return af < 0.5 ? 4 * af * af * af : 1 - Math.pow(-2 * af + 2, 3) / 2;
  },
  Ot = (ad, af, ag) => ad + (af - ad) * ag,
  It = (ad, af, ag) => [Ot(ad[0], af[0], ag), Ot(ad[1], af[1], ag), Ot(ad[2], af[2], ag)],
  ct = { fade: 1.3, dolly: 3.4, hero: 0.5, title: 1.7 },
  po = 1.25,
  fo = 1.1,
  Oe = 0.15,
  Y = class {
    constructor(ad, af = "") {
      ((this.q = ad),
        (this.t = 0),
        (this.introAt = null),
        (this.phase = 0),
        (this.phaseTo = 0),
        (this.burst = 0),
        (this.pointer = { x: 0, y: 0, tx: 0, ty: 0, active: !1 }),
        (this.favorite = F.includes(af) ? af : ""),
        (this.heroes = F.map((ag, ah) => ({ key: ag, delay: ah * Oe, enter: 0 }))),
        (this.titles = F.map((ag, ah) => ({ key: ag, delay: ah * Oe, enter: 0 }))),
        (this.ready = new Set()),
        (this.sway = !1));
    }
    ["start"]() {
      if (
        this.introAt === null &&
        ((this.introAt = this.q.animate ? this.t : this.t - 10), !this.q.animate)
      ) {
        for (let ad of [...this.heroes, ...this.titles]) ad.enter = 1;
      }
    }
    get ["intro"]() {
      return this.introAt === null ? 0 : this.t - this.introAt;
    }
    ["setPointer"](ad, af) {
      ((this.pointer.tx = Math.max(-1, Math.min(1, ad))),
        (this.pointer.ty = Math.max(-1, Math.min(1, af))),
        (this.pointer.active = !0));
    }
    ["update"](ad) {
      this.t += ad;
      let af = this.pointer,
        ag = 1 - Math.exp(-ad * 2.2),
        ah = af.active || !this.sway ? 0 : 1,
        ai = af.tx + ah * 0.35 * Math.sin(this.t * 0.11),
        aj = af.ty + ah * 0.2 * Math.sin(this.t * 0.083 + 1.3);
      ((af.x += (ai - af.x) * ag),
        (af.y += (aj - af.y) * ag),
        (this.phase += (this.phaseTo - this.phase) * (1 - Math.exp(-ad * 1.1))),
        (this.burst *= Math.exp(-ad * 1.8)));
      let ak = this.intro,
        al = this.introAt !== null;
      for (let am of [this.heroes, this.titles]) {
        let an = am === this.titles,
          ap = an ? ct.title : ct.hero;
        for (let aq of am)
          al &&
            this.ready.has(aq.key) &&
            ak >= ap + aq.delay &&
            (aq.enter = Math.min(1, aq.enter + ad / (an ? fo : po)));
      }
    }
    get ["busy"]() {
      let ad = this.pointer,
        af = (ag) => this.ready.has(ag.key) && ag.enter < 1;
      return (
        this.intro < ct.dolly + 0.2 ||
        Math.abs(this.phaseTo - this.phase) > 0.002 ||
        this.burst > 0.01 ||
        this.heroes.some(af) ||
        this.titles.some(af) ||
        Math.abs(ad.tx - ad.x) > 0.002 ||
        Math.abs(ad.ty - ad.y) > 0.002
      );
    }
    ["camera"]() {
      let ad = this.intro,
        af = ho(this.phase),
        ag = Bt(ad / ct.dolly);
      return {
        zoom: 1 + 0.12 * (1 - ag) + 0.045 * af + 0.03 * this.burst,
        tilt: -0.07 * (1 - ag) + 0.025 * af,
        fade: this.introAt === null ? 1 : 1 - Bt(ad / ct.fade),
        phase: af,
      };
    }
    static ["look"](ad, af) {
      let ag = af ? Dt(ad.enter) : Bt(ad.enter);
      return {
        alpha: af ? Math.min(1, ad.enter * 3) : ag,
        blur: (1 - ag) * (af ? 0 : 4.5),
        dx: af ? 0 : -(1 - ag) * 0.09,
        scale: af ? 1 : 1.035 - 0.035 * ag,
        reveal: af ? ag : 1,
      };
    }
  };
function mo(ad, af = {}, ag = "") {
  if (ad.hidden)
    return F.map((ap) => {
      let aq = { x: ad.x, y: ad.y + ad.h, w: 0, h: 0 };
      return {
        key: ap,
        ...aq,
        title: null,
        glow: { ...aq },
        layer: lt[ap],
        depth: Fe[ap],
        favorite: !1,
      };
    });
  let ah = ad.portrait ? Be.tall : Be.wide,
    ai = F.map((ap) => {
      let aq = so[ap] * (ap === ag ? io : 1),
        ar = (af.heroes && af.heroes[ap]) || no[ap];
      return { key: ap, h: aq, w: aq * ar, aspect: ar };
    }),
    aj = Array.isArray(ad.zones) && ad.zones.length === 2,
    ak = aj ? ad.zones : [ad],
    al = (aj ? [ai.slice(0, 2), ai.slice(2)] : [ai]).map((ap, aq) => {
      let ar = [ap[0].w / 2];
      for (let au = 1; au < ap.length; au++)
        ar.push(ar[au - 1] + ((ap[au - 1].w + ap[au].w) / 2) * (1 - ah));
      let as = ar[ar.length - 1] + ap[ap.length - 1].w / 2,
        at = Math.max(...ap.map((av) => av.h + Pe[av.key]));
      return { g: ap, centers: ar, total: as, fit: Math.min(ak[aq].h / at, ak[aq].w / as) };
    }),
    am = Math.max(1, Math.min(...al.map((ap) => ap.fit))),
    an = [];
  if (
    (al.forEach((ap, aq) => {
      let ar = ak[aq],
        as = ar.x + (ar.w - ap.total * am) / 2,
        at = ar.y + ar.h;
      ap.g.forEach((au, av) => {
        let aw = au.h * am,
          ax = au.w * am,
          ay = as + ap.centers[av] * am - ax / 2,
          az = at - Pe[au.key] * am - aw,
          aA = (af.titles && af.titles[au.key]) || 3.4,
          aB = Math.min(ax * (1 - ah) * 0.95, 320),
          aC = { x: ay + ax / 2 - aB / 2, y: az + aw - aB / aA - aw * 0.01, w: aB, h: aB / aA },
          aD = { x: ay + ax / 2 - aw * 0.62, y: az + aw - aw * 1.02, w: aw * 1.24, h: aw };
        an.push({
          key: au.key,
          x: ay,
          y: az,
          w: ax,
          h: aw,
          title: aC,
          glow: aD,
          layer: lt[au.key],
          depth: Fe[au.key],
          favorite: au.key === ag,
        });
      });
    }),
    an.some((ap) => ap.title.w < ro))
  ) {
    for (let ap of an) ap.title = null;
  }
  return an;
}
function Wt(ad, af, ag, ah, ai) {
  let aj = ad.w,
    ak = ad.h,
    al = !!af.portrait,
    am = 1.1,
    an = ag.bg || 1.22,
    ap = aj * am,
    aq = ap / an;
  (aq < ak * am && ((aq = ak * am), (ap = aq * an)), (ap *= ah.zoom), (aq *= ah.zoom));
  let ar = (al ? 0.5 : 0.47) + ah.tilt,
    as = al ? 0.5 : 0.5 + 0.02 * ah.phase,
    at = aj / 2 - as * ap - ai.x * aj * 0.008,
    au = ak / 2 - ar * aq + ai.y * ak * 0.006;
  ((at = Math.min(0, Math.max(aj - ap, at))), (au = Math.min(0, Math.max(ak - aq, au))));
  let av = { x: at, y: au, w: ap, h: aq },
    aw = mo(af, ag, ag.favorite || ""),
    ax = Math.min(...aw.map((aE) => aE.x)),
    ay = Math.max(...aw.map((aE) => aE.x + aE.w)),
    az = Math.min(...aw.map((aE) => aE.y)),
    aA = Math.max(...aw.map((aE) => aE.y + aE.h)),
    aB = { x: ax, y: az, w: ay - ax, h: aA - az },
    aC = aj * 1.35,
    aD = al
      ? { x: -aj * 0.18 - ai.x * aj * 0.03, y: af.y + af.h - aC * 0.22, w: aC, h: aC * 0.427 }
      : {
          x: -aj * 0.15 - ai.x * aj * 0.03,
          y: ak - aC * 0.19 + ai.y * ak * 0.01,
          w: aC,
          h: aC * 0.427,
        };
  return { bg: av, heroes: aw, group: aB, cloud: aD, portrait: al };
}
function Ie(ad, af, ag) {
  return { x: ag.x * ad.w * 0.012 * af.depth, y: -ag.y * ad.h * 0.008 * af.depth };
}
function zt(ad, af, ag, ah) {
  let ai = {},
    aj = {};
  for (let [ak, al] of af) ai[ak] = al.aspect;
  for (let [am, an] of ag) aj[am] = an.aspect;
  return { bg: ad, heroes: ai, titles: aj, favorite: ah };
}
var X = "";
function go(ad, af, ag, ah) {
  let ai = X && ag.includes(X) ? [X, ...ag.filter((aj) => aj !== X)] : ag;
  return new Promise((aj, ak) => {
    let al = 0,
      am = () => {
        if (al >= ai.length) {
          ak(new Error("không nạp được " + af));
          return;
        }
        let an = ai[al++],
          ap = new Image();
        ((ap.crossOrigin = "anonymous"),
          (ap.decoding = "async"),
          ah && (ap.fetchPriority = ah),
          (ap.onload = () => {
            !X && an !== "jpg" && (X = an);
            let aq = () => aj(ap);
            typeof ap.decode == "function" ? ap.decode().then(aq, aq) : aq();
          }),
          (ap.onerror = am),
          (ap.src = lo(af + "." + an)));
      };
    am();
  });
}
var Nt = class {
    constructor(ad, af) {
      ((this.doc = ad), (this.q = af), (this.cache = new Map()));
    }
    ["get"](ad, af = ["avif", "webp"], ag = "") {
      if (!this.cache.has(ad)) {
        let ah = go(this.doc, ad, af, ag);
        (ah.catch(() => {}), this.cache.set(ad, ah));
      }
      return this.cache.get(ad);
    }
    ["bg"](ad) {
      let af = nt.bg;
      return this.get(ad ? af.mobile : af.pc, af.formats, "high");
    }
    ["hero"](ad, af) {
      return this.get(nt.hero(ad, this.q.small), void 0, af);
    }
    ["title"](ad, af) {
      return this.get(nt.title(ad), void 0, af);
    }
  },
  vo =
    "\nuniform vec4 uRect;\nuniform vec2 uView;\nvarying vec2 vUv;\nvarying vec2 vScr;\nvoid main() {\nvUv = uv;\nvec2 p = vec2(uRect.x + uv.x * uRect.z, uRect.y + (1.0 - uv.y) * uRect.w);\nvScr = vec2(p.x / uView.x, 1.0 - p.y / uView.y);\ngl_Position = vec4(vScr * 2.0 - 1.0, 0.0, 1.0);\n}",
  wo =
    "\nprecision highp float;\nuniform sampler2D uMap;\nuniform sampler2D uNoise;\nuniform vec2 uPointer, uSun, uAspect;\nuniform float uTime, uPhase, uPar, uRays, uBurst;\nuniform vec3 uSunColor;\nvarying vec2 vUv;\nvarying vec2 vScr;\nvoid main() {\nvec2 uv = vUv;\nfloat lumB = dot(texture2D(uMap, uv, 6.0).rgb, vec3(0.3, 0.59, 0.11));\nfloat side = pow(abs(uv.x - 0.5) * 2.0, 2.0);\nfloat depth = clamp(0.5 * (1.0 - uv.y) + 0.3 * side + 1.1 * (0.76 - lumB), 0.0, 1.0);\nuv += uPointer * (depth - 0.35) * uPar;\nvec3 c = texture2D(uMap, uv, 0.35 + depth * 0.8).rgb;\nfloat l = dot(c, vec3(0.299, 0.587, 0.114));\nc = mix(vec3(l), c, 1.1);\nc = (c - 0.5) * 1.18 + 0.43;\nvec3 shade = mix(vec3(0.84, 0.94, 1.0), vec3(0.9, 0.82, 0.95), uPhase);\nvec3 light = mix(vec3(1.07, 1.0, 0.86), vec3(1.12, 0.9, 0.74), uPhase);\nc *= mix(shade, light, smoothstep(0.15, 0.85, l));\nc *= 0.95 - 0.1 * uPhase;\nvec2 d = (vScr - uSun) * uAspect;\nfloat r = length(d);\nfloat far = 1.0 - depth * 0.7;\nc += uSunColor * (0.1 * exp(-r * 3.0) + 0.09 * exp(-r * 10.0)) * far * (1.0 + uBurst * 2.5);\nfloat ang = atan(d.y, d.x) / 6.2832 * 7.0;\nfloat ray = texture2D(uNoise, vec2(ang, uTime * 0.012)).r * texture2D(uNoise, vec2(ang * 1.7 + 0.3, -uTime * 0.008)).g;\nc += uSunColor * smoothstep(0.2, 0.55, ray) * exp(-r * 2.2) * far * uRays * 0.13;\ngl_FragColor = vec4(c, 1.0);\n}",
  yo =
    "\nprecision highp float;\nuniform sampler2D uNoise;\nuniform float uTime, uAlpha, uSpeed, uSeed;\nuniform vec3 uColor;\nvarying vec2 vUv;\nvoid main() {\nvec2 p = vec2(vUv.x * 1.6 + uTime * uSpeed + uSeed, vUv.y * 0.55 + uSeed * 0.37);\nfloat n = texture2D(uNoise, p).r * 0.62 + texture2D(uNoise, p * 2.1 + vec2(uTime * uSpeed * 1.6, uSeed)).g * 0.38;\nfloat edge = smoothstep(0.0, 0.45, vUv.y) * smoothstep(1.0, 0.5, vUv.y) * smoothstep(0.0, 0.1, vUv.x) * smoothstep(1.0, 0.9, vUv.x);\nfloat a = smoothstep(0.32, 0.78, n) * edge * uAlpha;\ngl_FragColor = vec4(uColor * a, a);\n}",
  xo =
    "\nprecision highp float;\nuniform vec3 uColor;\nuniform float uPower;\nvarying vec2 vUv;\nvoid main() {\nvec2 q = (vUv - vec2(0.5, 0.55)) * vec2(2.0, 2.2);\nfloat d = dot(q, q);\nfloat a = (exp(-d * 2.4) * 0.8 + exp(-d * 9.0) * 0.4) * uPower;\ngl_FragColor = vec4(uColor * a, 0.0);\n}",
  bo =
    "\nprecision highp float;\nuniform sampler2D uMap;\nuniform float uAlpha, uBlur, uBreath;\nuniform vec2 uTexel, uLight;\nuniform vec3 uRim;\nvarying vec2 vUv;\nvoid main() {\nvec4 c = texture2D(uMap, vUv, uBlur);\nif (c.a < 0.003) { discard; }\nfloat aL = texture2D(uMap, vUv + uLight * uTexel * 3.5, uBlur).a;\nfloat rim = smoothstep(0.15, 0.9, c.a - aL) * c.a;\nvec3 col = c.rgb;\nfloat l = dot(col, vec3(0.299, 0.587, 0.114));\ncol = mix(col, col * vec3(1.03, 0.99, 0.93), 0.7);\ncol = (col - 0.5 * c.a) * 1.04 + 0.5 * c.a;\ncol += uRim * rim * 0.32;\ncol *= mix(0.86, 1.04, smoothstep(0.0, 0.7, vUv.y));\ngl_FragColor = vec4(col, c.a) * uAlpha;\n}",
  ko =
    "\nprecision highp float;\nuniform sampler2D uMap;\nuniform float uAlpha, uReveal, uTime;\nvarying vec2 vUv;\nvoid main() {\nvec4 c = texture2D(uMap, vUv);\nfloat x = vUv.x + (vUv.y - 0.5) * 0.12;\nfloat m = smoothstep(uReveal * 1.25 + 0.02, uReveal * 1.25 - 0.16, x);\nfloat g = smoothstep(0.08, 0.0, abs(x - fract(uTime * 0.12) * 3.0 + 1.0));\nvec3 col = c.rgb + vec3(1.0, 0.9, 0.6) * g * 0.35 * c.a;\ngl_FragColor = vec4(col, c.a) * m * uAlpha;\n}",
  So =
    "\nprecision highp float;\nuniform sampler2D uMap;\nuniform float uAlpha, uTime;\nuniform vec3 uTint;\nvarying vec2 vUv;\nvoid main() {\nvec2 uv = vUv + vec2(sin(uTime * 0.05) * 0.03, sin(uTime * 0.07 + 1.0) * 0.01);\nvec4 c = texture2D(uMap, uv);\nfloat edge = smoothstep(0.0, 0.08, uv.x) * smoothstep(1.0, 0.92, uv.x);\ngl_FragColor = vec4(c.rgb * uTint, c.a) * uAlpha * edge;\n}",
  Ao =
    "\nprecision highp float;\nuniform vec2 uAspect;\nuniform float uVignette, uFade, uFlash;\nvarying vec2 vUv;\nvoid main() {\nvec2 q = (vUv - 0.5) * vec2(uAspect.x / max(uAspect.x, uAspect.y), uAspect.y / max(uAspect.x, uAspect.y)) * 2.0;\nfloat v = smoothstep(0.55, 1.45, length(q)) * uVignette;\nfloat a = clamp(1.0 - (1.0 - v) * (1.0 - uFade), 0.0, 1.0);\nvec3 dark = vec3(0.13, 0.07, 0.04);\nfloat f = uFlash;\ngl_FragColor = vec4(dark * a * (1.0 - f) + vec3(1.0, 0.94, 0.82) * f, 1.0 - (1.0 - a) * (1.0 - f));\n}",
  Mo =
    "\nattribute vec4 aSeed;\nuniform vec2 uView, uPointer;\nuniform float uTime, uPR, uScale, uRise, uFade;\nvarying float vRot, vFlip, vAlpha, vSoft;\nvoid main() {\nfloat z = aSeed.x;\nfloat pad = 80.0 * uScale;\nfloat W = uView.x + pad * 2.0;\nfloat H = uView.y + pad * 2.0;\nfloat t = uTime + aSeed.w * 97.0;\nfloat fall = mix(16.0, 62.0, z) * uScale;\nfloat wind = mix(10.0, 44.0, z) * uScale * (1.0 - uRise);\nfloat x = mod(aSeed.y * W + t * wind + sin(t * (0.5 + aSeed.z) + aSeed.w * 6.0) * 28.0 * uScale, W) - pad;\nfloat y = mod(aSeed.z * H + t * fall, H) - pad;\ny = mix(y, uView.y - y, uRise);\nx += uPointer.x * mix(6.0, 46.0, z * z) * uScale;\ny -= uPointer.y * mix(3.0, 24.0, z * z) * uScale;\ngl_Position = vec4(x / uView.x * 2.0 - 1.0, 1.0 - y / uView.y * 2.0, 0.0, 1.0);\nfloat size = mix(6.0, 22.0, z * z) * uScale;\nvSoft = mix(0.1, 0.03, z);\nif (z > 0.94) { size *= 2.4; vSoft = 0.32; }\ngl_PointSize = size * uPR;\nvRot = t * (0.7 + aSeed.z * 1.4) + aSeed.w * 6.28;\nvFlip = cos(t * (1.1 + aSeed.y) + aSeed.z * 6.0);\nvAlpha = mix(0.5, 0.95, z) * uFade * (0.75 + 0.25 * sin(t * 2.3 + aSeed.y * 9.0));\n}",
  Lo =
    "\nprecision highp float;\nvarying float vRot, vFlip, vAlpha, vSoft;\nvoid main() {\nvec2 p = gl_PointCoord - 0.5;\nfloat cs = cos(vRot), sn = sin(vRot);\np = mat2(cs, -sn, sn, cs) * p;\np.x /= max(0.22, abs(vFlip));\nvec2 q = p * vec2(2.5, 1.55);\nfloat d = length(q + vec2(0.0, 0.08));\nfloat notch = smoothstep(0.07, 0.0, abs(p.x)) * smoothstep(0.18, 0.34, p.y);\nfloat a = smoothstep(0.5, 0.5 - vSoft - 0.04, d) * (1.0 - notch) * vAlpha;\nif (a < 0.004) { discard; }\nvec3 col = mix(vec3(0.98, 0.66, 0.76), vec3(1.0, 0.93, 0.95), smoothstep(0.45, 0.0, d));\ncol *= 0.88 + 0.12 * abs(vFlip);\ngl_FragColor = vec4(col * a, a);\n}",
  To =
    "\nprecision highp float;\nuniform vec3 uColor;\nvarying float vRot, vFlip, vAlpha, vSoft;\nvoid main() {\nfloat d = length(gl_PointCoord - 0.5) * 2.0;\nfloat a = (smoothstep(1.0, 0.0, d) * 0.5 + smoothstep(0.35, 0.0, d) * 0.7) * vAlpha;\ngl_FragColor = vec4(uColor * a, 0.0);\n}";
function Ne(ad) {
  let af = ad >>> 0 || 1;
  return () => (
    (af ^= af << 13),
    (af ^= af >>> 17),
    (af ^= af << 5),
    ((af >>> 0) % 100000) / 100000
  );
}
function Co(ad = 128) {
  let af = new Uint8Array(ad * ad * 4),
    ag = (aj) => {
      let ak = Ne(aj),
        al = [4, 8, 16, 32].map((an) => ({ n: an, v: Array.from({ length: an * an }, ak) })),
        am = new Float32Array(ad * ad);
      for (let an = 0; an < ad; an++)
        for (let ap = 0; ap < ad; ap++) {
          let aq = 0,
            ar = 0.5,
            as = 0;
          for (let at of al) {
            let au = (ap / ad) * at.n,
              av = (an / ad) * at.n,
              aw = Math.floor(au),
              ax = Math.floor(av),
              ay = au - aw,
              az = av - ax,
              aA = ay * ay * (3 - 2 * ay),
              aB = az * az * (3 - 2 * az),
              aC = (aF, aG) => at.v[(aG % at.n) * at.n + (aF % at.n)],
              aD = aC(aw, ax) + (aC(aw + 1, ax) - aC(aw, ax)) * aA,
              aE = aC(aw, ax + 1) + (aC(aw + 1, ax + 1) - aC(aw, ax + 1)) * aA;
            ((aq += ar * (aD + (aE - aD) * aB)), (as += ar), (ar *= 0.5));
          }
          am[an * ad + ap] = aq / as;
        }
      return am;
    },
    ah = ag(7),
    ai = ag(29);
  for (let aj = 0; aj < ad * ad; aj++)
    ((af[aj * 4] = Math.round(ah[aj] * 255)),
      (af[aj * 4 + 1] = Math.round(ai[aj] * 255)),
      (af[aj * 4 + 3] = 255));
  return { data: af, size: ad };
}
var Ht = class {
    constructor(ad, af, ag, ah, ai) {
      ((this.T = ad),
        (this.q = ag),
        (this.dir = ah),
        (this.art = ai),
        (this.view = { w: 1, h: 1 }),
        (this.box = null),
        (this.disposables = []),
        (this.heroTex = new Map()),
        (this.titleTex = new Map()),
        (this.frames = 0),
        (this.renderer = new ad.WebGLRenderer({
          canvas: af,
          antialias: !1,
          alpha: !1,
          depth: !1,
          stencil: !1,
          powerPreference: "high-performance",
        })),
        "outputColorSpace" in this.renderer &&
          ad.LinearSRGBColorSpace &&
          (this.renderer.outputColorSpace = ad.LinearSRGBColorSpace),
        this.renderer.setPixelRatio(ag.pixelRatio),
        this.renderer.setClearColor(new ad.Color(2759184), 1),
        (this.scene = new ad.Scene()),
        (this.camera = new ad.OrthographicCamera(-1, 1, 1, -1, 0, 1)),
        this.build());
    }
    ["track"](ad) {
      return (this.disposables.push(ad), ad);
    }
    ["texture"](ad, af) {
      let ag = this.T,
        ah = this.track(new ag.Texture(ad));
      return (
        (ah.premultiplyAlpha = !!af),
        (ah.generateMipmaps = !0),
        (ah.minFilter = ag.LinearMipmapLinearFilter),
        (ah.magFilter = ag.LinearFilter),
        (ah.anisotropy = Math.min(4, this.renderer.capabilities.getMaxAnisotropy())),
        (ah.needsUpdate = !0),
        this.renderer.initTexture(ah),
        ah
      );
    }
    ["rect"](ad, af, ag, ah = {}) {
      let ai = this.T,
        aj = { uRect: { value: new ai.Vector4(0, 0, 1, 1) }, uView: this.viewU, ...af },
        ak = this.track(
          new ai.ShaderMaterial({
            vertexShader: vo,
            fragmentShader: ad,
            uniforms: aj,
            transparent: ah.opaque !== !0,
            depthTest: !1,
            depthWrite: !1,
            blending: ah.additive ? ai.AdditiveBlending : ai.NormalBlending,
            premultipliedAlpha: !0,
          }),
        ),
        al = new ai.Mesh(this.geo, ak);
      return (
        (al.frustumCulled = !1),
        (al.renderOrder = ag),
        this.scene.add(al),
        { mesh: al, u: aj }
      );
    }
    ["build"]() {
      let ad = this.T,
        af = this.q;
      ((this.geo = this.track(new ad.PlaneGeometry(1, 1))),
        (this.viewU = { value: new ad.Vector2(1, 1) }));
      let ag = Co(128),
        ah = this.track(new ad.DataTexture(ag.data, ag.size, ag.size, ad.RGBAFormat));
      ((ah.wrapS = ad.RepeatWrapping),
        (ah.wrapT = ad.RepeatWrapping),
        (ah.magFilter = ad.LinearFilter),
        (ah.minFilter = ad.LinearMipmapLinearFilter),
        (ah.generateMipmaps = !0),
        (ah.needsUpdate = !0),
        (this.noise = ah));
      let ai = this.texture(this.art.bg, !1);
      ((this.bgAspect = this.art.bg.naturalWidth / this.art.bg.naturalHeight),
        (this.bg = this.rect(
          wo,
          {
            uMap: { value: ai },
            uNoise: { value: ah },
            uPointer: { value: new ad.Vector2() },
            uSun: { value: new ad.Vector2(0.6, 0.8) },
            uAspect: { value: new ad.Vector2(1, 1) },
            uTime: { value: 0 },
            uPhase: { value: 0 },
            uPar: { value: 0.022 },
            uRays: { value: af.rays ? 1 : 0 },
            uBurst: { value: 0 },
            uSunColor: { value: new ad.Vector3(1, 0.86, 0.62) },
          },
          0,
          { opaque: !0 },
        )),
        (this.mists = []));
      let aj = [
        { order: 1, alpha: 0.42, speed: 0.006, seed: 1.3, far: !0 },
        { order: 5, alpha: 0.5, speed: 0.011, seed: 4.1, far: !1 },
      ];
      for (let ak of aj.slice(0, af.mist)) {
        let al = this.rect(
          yo,
          {
            uNoise: { value: ah },
            uTime: { value: 0 },
            uAlpha: { value: ak.alpha },
            uSpeed: { value: ak.speed },
            uSeed: { value: ak.seed },
            uColor: { value: new ad.Vector3(1, 0.95, 0.86) },
          },
          ak.order,
        );
        ((al.def = ak), this.mists.push(al));
      }
      ((this.glowSlots = F.map((am) =>
        this.rect(
          xo,
          { uColor: { value: new ad.Vector3(1, 0.7, 0.4) }, uPower: { value: 0.5 } },
          2 + 0.01 * lt[am],
          { additive: !0 },
        ),
      )),
        (this.heroSlots = F.map((am, an) =>
          this.rect(
            bo,
            {
              uMap: { value: null },
              uAlpha: { value: 0 },
              uBlur: { value: 0 },
              uBreath: { value: 0 },
              uTexel: { value: new ad.Vector2(0.001, 0.001) },
              uLight: { value: new ad.Vector2(0.7, 0.7) },
              uRim: { value: new ad.Vector3(1, 0.8, 0.5) },
            },
            3 + lt[am] * 0.2 + an * 0.01,
          ),
        )),
        (this.titleSlots = F.map((am, an) =>
          this.rect(
            ko,
            {
              uMap: { value: null },
              uAlpha: { value: 0 },
              uReveal: { value: 0 },
              uTime: { value: 0 },
            },
            4 + an * 0.01,
          ),
        )),
        (this.cloud = null),
        af.cloud &&
          this.art.cloud &&
          (this.cloud = this.rect(
            So,
            {
              uMap: { value: this.texture(this.art.cloud, !0) },
              uAlpha: { value: 0.5 },
              uTime: { value: 0 },
              uTint: { value: new ad.Vector3(1, 0.97, 0.9) },
            },
            6,
          )),
        (this.petals = this.particles(af.petals, Lo, !1, 11)),
        (this.motes = this.particles(af.motes, To, !0, 23, {
          uColor: { value: new ad.Vector3(1, 0.8, 0.42) },
        })),
        (this.shade = this.rect(
          Ao,
          {
            uAspect: { value: new ad.Vector2(1, 1) },
            uVignette: { value: 0.42 },
            uFade: { value: 1 },
            uFlash: { value: 0 },
          },
          9,
        )),
        this.shade.u.uRect.value.set(0, 0, 1, 1));
      for (let am of [...this.glowSlots, ...this.heroSlots, ...this.titleSlots])
        am.mesh.visible = !1;
    }
    ["particles"](ad, af, ag, ah, ai = {}) {
      if (!ad) return null;
      let aj = this.T,
        ak = Ne(ah * 131 + ad),
        al = this.track(new aj.BufferGeometry());
      al.setAttribute("position", new aj.BufferAttribute(new Float32Array(ad * 3), 3));
      let am = new Float32Array(ad * 4);
      for (let ar = 0; ar < ad; ar++) am.set([ak(), ak(), ak(), ak()], ar * 4);
      al.setAttribute("aSeed", new aj.BufferAttribute(am, 4));
      let an = {
          uView: this.viewU,
          uPointer: { value: new aj.Vector2() },
          uTime: { value: 0 },
          uPR: { value: 1 },
          uScale: { value: 1 },
          uRise: { value: ag ? 1 : 0 },
          uFade: { value: 1 },
          ...ai,
        },
        ap = this.track(
          new aj.ShaderMaterial({
            vertexShader: Mo,
            fragmentShader: af,
            uniforms: an,
            transparent: !0,
            depthTest: !1,
            depthWrite: !1,
            blending: ag ? aj.AdditiveBlending : aj.NormalBlending,
            premultipliedAlpha: !0,
          }),
        ),
        aq = new aj.Points(al, ap);
      return (
        (aq.frustumCulled = !1),
        (aq.renderOrder = ag ? 7.5 : 7),
        this.scene.add(aq),
        { pts: aq, u: an, clock: 0 }
      );
    }
    ["setBg"](ad) {
      let af = this.bg.u.uMap.value;
      ((this.bg.u.uMap.value = this.texture(ad, !1)),
        (this.bgAspect = ad.naturalWidth / ad.naturalHeight),
        af && af.dispose());
    }
    ["addHero"](ad, af) {
      this.heroTex.has(ad) ||
        this.heroTex.set(ad, {
          tex: this.texture(af, !0),
          aspect: af.naturalWidth / af.naturalHeight,
          w: af.naturalWidth,
          h: af.naturalHeight,
        });
    }
    ["addTitle"](ad, af) {
      this.titleTex.has(ad) ||
        this.titleTex.set(ad, {
          tex: this.texture(af, !0),
          aspect: af.naturalWidth / af.naturalHeight,
        });
    }
    ["resize"](ad, af, ag) {
      ((this.view = { w: Math.max(1, ad), h: Math.max(1, af) }),
        (this.box = ag),
        this.renderer.setSize(this.view.w, this.view.h, !1),
        this.viewU.value.set(this.view.w, this.view.h),
        this.shade.u.uAspect.value.set(this.view.w, this.view.h),
        this.bg.u.uAspect.value.set(this.view.w / this.view.h, 1));
      let ah = this.renderer.getPixelRatio();
      for (let ai of [this.petals, this.motes])
        ai &&
          ((ai.u.uPR.value = ah),
          (ai.u.uScale.value = Math.max(
            0.7,
            Math.min(1.6, Math.min(this.view.w, this.view.h * 1.4) / 900),
          )));
    }
    ["frame"](ad) {
      let af = this.dir;
      af.update(ad);
      let ag = af.t,
        ah = af.camera(),
        ai = this.box || { x: 0, y: 0, w: this.view.w * 0.6, h: this.view.h },
        aj = Wt(
          this.view,
          ai,
          zt(this.bgAspect, this.heroTex, this.titleTex, af.favorite),
          ah,
          af.pointer,
        ),
        ak = (aq, ar) => aq.u.uRect.value.set(ar.x, ar.y, ar.w, ar.h),
        al = ah.phase;
      ak(this.bg, aj.bg);
      let am = this.bg.u;
      (am.uPointer.value.set(af.pointer.x, af.pointer.y),
        (am.uTime.value = ag),
        (am.uPhase.value = al),
        (am.uBurst.value = af.burst),
        am.uSun.value.set(
          aj.portrait ? 0.62 : 0.66 - 0.06 * al,
          aj.portrait ? 0.86 : 0.84 - 0.1 * al,
        ),
        am.uSunColor.value.set(...It([1, 0.86, 0.62], [1, 0.62, 0.4], al)));
      let an = It([1, 0.95, 0.86], [1, 0.84, 0.76], al);
      for (let aq of this.mists) {
        let ar = aq.def.far,
          as = this.view.w,
          at = this.view.h,
          au = ar
            ? {
                x: -as * 0.2 - af.pointer.x * as * 0.01,
                y: at * (aj.portrait ? 0.22 : 0.36),
                w: as * 1.4,
                h: at * 0.42,
              }
            : {
                x: -as * 0.2 - af.pointer.x * as * 0.025,
                y: aj.group.y + aj.group.h * 0.72,
                w: as * 1.4,
                h: Math.max(at * 0.34, aj.group.h * 0.4),
              };
        (ak(aq, au), (aq.u.uTime.value = ag), aq.u.uColor.value.set(...an));
      }
      (aj.heroes.forEach((av, aw) => {
        let ax = af.heroes[aw],
          ay = this.heroTex.get(av.key),
          az = this.heroSlots[aw],
          aA = this.glowSlots[aw],
          aB = this.titleTex.get(av.key),
          aC = this.titleSlots[aw],
          aD = !!(ay && ax.enter > 0);
        if (((az.mesh.visible = aD), (aA.mesh.visible = aD), (aC.mesh.visible = !1), !aD)) return;
        let aE = Y.look(ax, !1),
          aF = Ie(this.view, av, af.pointer),
          aG = av.h * aE.scale,
          aH = av.w * aE.scale,
          aI = av.x + av.w / 2 + aF.x + aE.dx * aH,
          aJ = Math.sin(ag * 1.25 + aw) * 0.004,
          aK = av.y + av.h + aF.y - aG * (1 + aJ) + Math.sin(ag * 0.7 + aw) * aG * 0.004;
        (az.u.uRect.value.set(aI - aH / 2, aK, aH, aG * (1 + aJ)),
          (az.u.uMap.value = ay.tex),
          (az.u.uAlpha.value = aE.alpha),
          (az.u.uBlur.value = aE.blur),
          az.u.uTexel.value.set(1 / ay.w, 1 / ay.h),
          az.u.uLight.value.set(aj.portrait ? 0.4 : 0.75, 0.8));
        let aL = co[av.key];
        if (
          (az.u.uRim.value
            .set(aL.rim[0], aL.rim[1], aL.rim[2])
            .multiplyScalar(av.favorite ? ao : 1),
          aA.u.uRect.value.set(av.glow.x + aF.x, av.glow.y + aF.y, av.glow.w, av.glow.h),
          aA.u.uColor.value.set(...aL.glow),
          (aA.u.uPower.value =
            aE.alpha *
            (0.22 + 0.05 * Math.sin(ag * 1.1 + aw) + 0.2 * af.burst) *
            (av.favorite ? 1.3 : 1)),
          aB && av.title && af.titles[aw].enter > 0)
        ) {
          let aM = Y.look(af.titles[aw], !0),
            aN = av.title.w / aB.aspect;
          ((aC.mesh.visible = !0),
            aC.u.uRect.value.set(
              av.title.x + aF.x,
              av.title.y + av.title.h - aN + aF.y,
              av.title.w,
              aN,
            ),
            (aC.u.uMap.value = aB.tex),
            (aC.u.uAlpha.value = aM.alpha),
            (aC.u.uReveal.value = aM.reveal),
            (aC.u.uTime.value = ag));
        }
      }),
        this.cloud &&
          (ak(this.cloud, aj.cloud),
          (this.cloud.u.uTime.value = ag),
          (this.cloud.u.uAlpha.value = (aj.portrait ? 0.32 : 0.5) * (1 - ah.fade)),
          this.cloud.u.uTint.value.set(...It([1, 0.97, 0.9], [1, 0.86, 0.78], al))));
      for (let av of [this.petals, this.motes])
        av &&
          ((av.clock += ad * (1 + 2.6 * af.burst)),
          (av.u.uTime.value = av.clock),
          av.u.uPointer.value.set(af.pointer.x, af.pointer.y),
          (av.u.uFade.value = 1 - ah.fade));
      let ap = this.shade.u;
      ((ap.uFade.value = ah.fade),
        (ap.uFlash.value = Math.min(0.55, af.burst * 0.6)),
        (ap.uVignette.value = 0.4 + 0.12 * al),
        this.shade.u.uRect.value.set(0, 0, this.view.w, this.view.h),
        this.renderer.render(this.scene, this.camera),
        this.frames++);
    }
    ["dispose"]() {
      for (let ad of this.disposables) ad && typeof ad.dispose == "function" && ad.dispose();
      ((this.disposables = []),
        this.renderer.dispose(),
        typeof this.renderer.forceContextLoss == "function" && this.renderer.forceContextLoss());
    }
  },
  Vt = class {
    constructor(ad, af) {
      ((this.doc = ad),
        (this.root = ad.createElement("div")),
        (this.root.className = "pt-still"),
        this.root.setAttribute("aria-hidden", "true"));
      let ag = (ah, ai) => {
        let aj = ad.createElement(ah);
        return ((aj.className = ai), this.root.appendChild(aj), aj);
      };
      ((this.bg = ag("img", "pt-still-bg")),
        (this.glows = F.map(() => ag("div", "pt-still-glow"))),
        (this.heroes = F.map((ah) => {
          let ai = ag("img", "pt-still-hero");
          return ((ai.dataset.sect = ah), (ai.style.zIndex = String(1 + lt[ah])), ai);
        })),
        (this.titles = F.map((ah) => {
          let ai = ag("img", "pt-still-title");
          return ((ai.dataset.sect = ah), (ai.style.zIndex = "3"), ai);
        })));
      for (let ah of [this.bg, ...this.heroes, ...this.titles])
        ((ah.alt = ""), (ah.draggable = !1), (ah.style.opacity = "0"));
      (af.insertBefore(this.root, af.firstChild),
        (this.heroImg = new Map()),
        (this.titleImg = new Map()),
        (this.bgAspect = 0));
    }
    ["setBg"](ad) {
      ((this.bg.src = ad.src),
        (this.bgAspect = ad.naturalWidth / ad.naturalHeight),
        this.root.classList.add("on"));
    }
    ["render"](ad, af, ag) {
      if (!this.bgAspect) return;
      let ah = ad.camera(),
        ai = Wt(
          af,
          ag,
          zt(this.bgAspect, this.heroImg, this.titleImg, ad.favorite),
          ah,
          ad.pointer,
        ),
        aj = (al, am, an = "") => {
          ((al.style.left = am.x.toFixed(1) + "px"),
            (al.style.top = am.y.toFixed(1) + "px"),
            (al.style.width = am.w.toFixed(1) + "px"),
            (al.style.height = am.h.toFixed(1) + "px"),
            (al.style.transform = an));
        };
      (aj(this.bg, ai.bg), (this.bg.style.opacity = (1 - ah.fade).toFixed(3)));
      let ak = ah.phase;
      ((this.bg.style.filter =
        "saturate(1.1) contrast(1.1) sepia(" +
        (0.06 + 0.12 * ak).toFixed(3) +
        ") brightness(" +
        (1 - 0.08 * ak).toFixed(3) +
        ")"),
        ai.heroes.forEach((al, am) => {
          let an = this.heroes[am],
            ap = this.glows[am],
            aq = ad.heroes[am],
            ar = this.heroImg.get(al.key);
          if (!ar || aq.enter <= 0) {
            ((an.style.opacity = "0"),
              (ap.style.opacity = "0"),
              (this.titles[am].style.opacity = "0"));
            return;
          }
          an.dataset.loaded !== al.key && ((an.src = ar.img.src), (an.dataset.loaded = al.key));
          let as = Y.look(aq, !1),
            at = Ie(af, al, ad.pointer),
            au = al.h * as.scale,
            av = al.w * as.scale,
            aw = al.x + al.w / 2 + at.x + as.dx * av;
          (aj(an, { x: aw - av / 2, y: al.y + al.h + at.y - au, w: av, h: au }),
            (an.style.opacity = as.alpha.toFixed(3)),
            (an.style.filter = as.blur > 0.05 ? "blur(" + (as.blur * 1.6).toFixed(1) + "px)" : ""),
            aj(ap, { x: al.glow.x + at.x, y: al.glow.y + at.y, w: al.glow.w, h: al.glow.h }),
            (ap.style.opacity = (as.alpha * 0.7 * (al.favorite ? 1.25 : 1)).toFixed(3)));
          let ax = this.titles[am],
            ay = this.titleImg.get(al.key),
            az = ad.titles[am];
          if (ay && al.title && az.enter > 0) {
            ax.dataset.loaded !== al.key && ((ax.src = ay.img.src), (ax.dataset.loaded = al.key));
            let aA = Y.look(az, !0),
              aB = al.title.w / ay.aspect;
            (aj(ax, {
              x: al.title.x + at.x,
              y: al.title.y + al.title.h - aB + at.y,
              w: al.title.w,
              h: aB,
            }),
              (ax.style.opacity = aA.alpha.toFixed(3)));
            let aC = ((1 - aA.reveal) * 100).toFixed(1);
            ax.style.clipPath = aA.reveal < 1 ? "inset(0 " + aC + "% 0 0)" : "";
          } else ax.style.opacity = "0";
        }));
    }
  };
function Ro(ad) {
  try {
    let af = /[?&]login3d=(high|mid|low|off)(?![\w-])/.exec(ad.location.search || "");
    return af ? af[1] : "";
  } catch {
    return "";
  }
}
function Eo(ad) {
  try {
    let af = ad.createElement("canvas"),
      ag = af.getContext && af.getContext("webgl2");
    if (!ag) return !1;
    let ah = a2(ag),
      ai = ag.getExtension && ag.getExtension("WEBGL_lose_context");
    return (ai && ai.loseContext(), ah ? "soft" : !0);
  } catch {
    return !1;
  }
}
function He(ad, af = {}) {
  let ag = af.win || window,
    ah = af.doc || document,
    ai = Ro(ag),
    aj = ag.navigator || {},
    ak = uo({
      dpr: ag.devicePixelRatio || 1,
      width: ag.innerWidth,
      height: ag.innerHeight,
      touch: (aj.maxTouchPoints || 0) > 0,
      cores: aj.hardwareConcurrency || 0,
      memGB: aj.deviceMemory || 0,
      force: ai,
      reducedMotion: !!(ag.matchMedia && ag.matchMedia("(prefers-reduced-motion: reduce)").matches),
    }),
    al = F.includes(af.party) ? af.party : "",
    am = new Y(ak, al),
    an = new Nt(ah, ak),
    ap = new Vt(ah, ad),
    aq = ah.createElement("canvas");
  ((aq.className = "pt-canvas"), aq.setAttribute("aria-hidden", "true"), ad.appendChild(aq));
  let ar = {
      mode: "loading",
      scene: null,
      raf: 0,
      last: 0,
      slow: 0,
      fps: 0,
      frames: 0,
      step: "login",
      disposed: !1,
      reason: "",
      bg: null,
      cloud: null,
      ready: !1,
      three: null,
      t0: (ag.performance || Date).now(),
    },
    as = () => ({ w: Math.max(1, ag.innerWidth), h: Math.max(1, ag.innerHeight) }),
    au = () => {
      let aL = as(),
        aM = null;
      try {
        aM = af.heroBox ? af.heroBox() : null;
      } catch {
        aM = null;
      }
      return (
        aM ||
        (aL.h > aL.w
          ? { x: 0, y: aL.h * 0.16, w: aL.w, h: aL.h * 0.3, portrait: !0 }
          : { x: 0, y: aL.h * 0.2, w: aL.w * 0.6, h: aL.h * 0.78 })
      );
    },
    av = au(),
    aw = (aL, aM = "") => {
      ((ar.mode = aL), (ar.reason = aM), af.onMode && af.onMode(aL, aM));
    },
    ax = (aL, aM = "low") =>
      Promise.all([an.hero(aL, aM), an.title(aL, aM).catch(() => null)]).then(
        ([aN, aO]) => (
          ap.heroImg.has(aL) ||
            ap.heroImg.set(aL, { img: aN, aspect: aN.naturalWidth / aN.naturalHeight }),
          aO &&
            !ap.titleImg.has(aL) &&
            ap.titleImg.set(aL, { img: aO, aspect: aO.naturalWidth / aO.naturalHeight }),
          ar.scene && (ar.scene.addHero(aL, aN), aO && ar.scene.addTitle(aL, aO)),
          am.ready.add(aL),
          aE(),
          aL
        ),
      ),
    ay = an
      .bg(as().h > as().w)
      .then(
        (aL) => (
          (ar.bg = aL),
          (ar.bgPortrait = as().h > as().w),
          (ar.stillAt = Math.round(performance.now())),
          ap.setBg(aL),
          am.start(),
          aE(),
          aL
        ),
      );
  ay.catch(() => aw("static", "không nạp được tranh nền"));
  let az = al || "taohua";
  (ax(az, "high").catch(() => {}),
    ay.then(
      () => {
        for (let aL of F) aL !== az && ax(aL).catch(() => {});
      },
      () => {},
    ));
  let aA = ak.cloud
      ? ay
          .then(() => an.get(nt.cloud, void 0, "low"))
          .then(
            (aL) => ((ar.cloud = aL), aL),
            () => null,
          )
      : Promise.resolve(null),
    aB = (aL) => {
      if (ar.scene) {
        try {
          ar.scene.dispose();
        } catch {}
        ar.scene = null;
      }
      (aq.remove(),
        ap.root.classList.remove("pt-still-off"),
        ap.render(am, as(), av),
        aw("static", aL),
        aE());
    },
    aC = () => {
      ((av = au()), ar.scene && ar.scene.resize(ag.innerWidth, ag.innerHeight, av));
      let aL = ag.innerHeight > ag.innerWidth;
      (ar.bg &&
        aL !== ar.bgPortrait &&
        ((ar.bgPortrait = aL),
        an.bg(aL).then(
          (aM) => {
            ar.disposed ||
              ar.bgPortrait !== aL ||
              aM === ar.bg ||
              ((ar.bg = aM), ap.setBg(aM), ar.scene && ar.scene.setBg(aM), aE());
          },
          () => {},
        )),
        aE());
    },
    aD = (aL) => {
      if (((ar.raf = 0), ar.disposed)) return;
      if (ah.hidden) {
        ar.last = 0;
        return;
      }
      let aM = ak.animate ? (ar.last ? Math.min(0.1, (aL - ar.last) / 1000) : 1 / 60) : 0;
      ar.last = aL;
      let aN = performance.now();
      if (ar.scene) {
        try {
          ar.scene.frame(aM);
        } catch (aP) {
          aB("lỗi khi vẽ: " + (aP && aP.message));
          return;
        }
        ar.ready ||
          ((ar.ready = !0),
          (ar.readyAt = Math.round(performance.now())),
          aq.classList.add("on"),
          ag.setTimeout(() => {
            ar.scene && ap.root.classList.add("pt-still-off");
          }, 900));
      } else (am.update(aM), ap.render(am, as(), av));
      let aO = performance.now() - aN;
      if (
        (ar.frames++,
        (ar.fps = ar.fps * 0.95 + (aM > 0 ? 1 / aM : 60) * 0.05),
        ar.scene && !ai && (aM * 1000 > _e || aO > _e))
      ) {
        if (++ar.slow > oo) {
          ar.slow = 0;
          let aQ = ar.scene.renderer.getPixelRatio();
          aQ > 0.76 && (ar.scene.renderer.setPixelRatio(Math.max(0.75, aQ - 0.25)), aC());
        }
      } else ar.slow = Math.max(0, ar.slow - 1);
      ak.animate && (ar.scene || am.busy) && (ar.raf = ag.requestAnimationFrame(aD));
    };
  function aE() {
    !ar.raf &&
      !ar.disposed &&
      !ah.hidden &&
      (ar.scene || ar.bg) &&
      (ar.raf = ag.requestAnimationFrame(aD));
  }
  let aF = (aL) => {
      aL.pointerType !== "touch" &&
        (am.setPointer(
          (aL.clientX / ag.innerWidth) * 2 - 1,
          -((aL.clientY / ag.innerHeight) * 2 - 1),
        ),
        aE());
    },
    aG = (aL) => {
      aL.gamma !== null &&
        aL.beta !== null &&
        aL.gamma !== void 0 &&
        (am.setPointer((aL.gamma || 0) / 25, ((aL.beta || 0) - 50) / -30), aE());
    },
    aH = () => {
      (ah.hidden && (am.burst = 0), aE());
    };
  (ag.addEventListener("resize", aC),
    ag.addEventListener("pointermove", aF, { passive: !0 }),
    ag.addEventListener("deviceorientation", aG, { passive: !0 }),
    ah.addEventListener("visibilitychange", aH));
  let aI = ai === "off" ? !1 : Eo(ah),
    aJ = aI === "soft" && !ai;
  if (!aI || aJ)
    aB(ai === "off" ? "?login3d=off" : aJ ? "máy vẽ bằng phần mềm" : "không có WebGL2");
  else {
    let aL = (af.loadThree || (() => import(eo)))();
    Promise.all([aL, ay, aA]).then(
      ([aM, aN, aO]) => {
        if (!ar.disposed) {
          try {
            ((ar.scene = new Ht(aM, aq, ak, am, { bg: aN, cloud: aO })), (am.sway = !0));
            for (let [aP, aQ] of ap.heroImg) ar.scene.addHero(aP, aQ.img);
            for (let [aR, aS] of ap.titleImg) ar.scene.addTitle(aR, aS.img);
            (ar.scene.resize(ag.innerWidth, ag.innerHeight, av),
              aq.addEventListener(
                "webglcontextlost",
                (aT) => {
                  (aT.preventDefault(), aB("mất ngữ cảnh WebGL"));
                },
                { once: !0 },
              ));
          } catch (aT) {
            aB("không dựng được cảnh 3D: " + (aT && aT.message));
            return;
          }
          (aw("3d"), aE(), ak.animate || ar.scene.frame(0));
        }
      },
      (aM) => {
        !ar.disposed &&
          ar.mode === "loading" &&
          aB("không nạp được three.js: " + (aM && aM.message));
      },
    );
  }
  let aK = () =>
    Wt(as(), av, zt(ap.bgAspect || 1.22, ap.heroImg, ap.titleImg, am.favorite), am.camera(), {
      x: 0,
      y: 0,
    }).heroes.map((aM, aN) => ({
      key: aM.key,
      x: aM.x,
      y: aM.y,
      w: aM.w,
      h: aM.h,
      enter: am.heroes[aN].enter,
      ready: am.ready.has(aM.key),
      favorite: aM.favorite,
      title: aM.title ? { x: aM.title.x, y: aM.title.y, w: aM.title.w, h: aM.title.h } : null,
    }));
  return {
    get mode() {
      return ar.mode;
    },
    get scene() {
      return ar.scene;
    },
    setStep(aM) {
      aM === ar.step ||
        (aM !== "login" && aM !== "servers") ||
        ((ar.step = aM),
        (am.phaseTo = aM === "servers" ? 1 : 0),
        ak.animate || (am.phase = am.phaseTo),
        ag.setTimeout(aC, 50),
        aE(),
        ak.animate ||
          ag.setTimeout(() => (ar.scene ? ar.scene.frame(0) : ap.render(am, as(), av)), 400));
    },
    burst() {
      ak.animate && ((am.burst = 1), aE());
    },
    relayout() {
      aC();
    },
    stats() {
      return {
        mode: ar.mode,
        reason: ar.reason,
        tier: ak.tier,
        fps: Math.round(ar.fps),
        frames: ar.frames,
        ready: ar.ready,
        pixelRatio: ar.scene ? ar.scene.renderer.getPixelRatio() : 0,
        step: ar.step,
        favorite: am.favorite,
        small: ak.small,
        heroes: aK(),
        petals: ak.petals,
        motes: ak.motes,
        format: X,
        stillAt: ar.stillAt || 0,
        readyAt: ar.readyAt || 0,
      };
    },
    dispose() {
      ((ar.disposed = !0),
        ar.raf && ag.cancelAnimationFrame(ar.raf),
        ag.removeEventListener("resize", aC),
        ag.removeEventListener("pointermove", aF),
        ag.removeEventListener("deviceorientation", aG),
        ah.removeEventListener("visibilitychange", aH),
        ar.scene && (ar.scene.dispose(), (ar.scene = null)));
    },
  };
}
var pt = "vlcm_last_account",
  J = "vlcm_remember",
  dt = "vlcm_saved_login",
  $e = "vlcm_last_game_server",
  ut = "vlcm_play_mobile",
  _o = "vlcm_last_party",
  Ve = "vlcm_wl_acct";
function At(ad) {
  try {
    document.cookie = ad
      ? a4(Ve) +
        "=" +
        encodeURIComponent(String(ad).toLowerCase()) +
        "; path=/; max-age=31536000; SameSite=Lax"
      : a4(Ve) + "=; path=/; max-age=0; SameSite=Lax";
  } catch {}
}
var Po = 64,
  Fo = 128,
  Bo = "••••••••",
  Q = document,
  Z = window.VLCM_WL || {
    moc() {},
    bao() {},
    xong() {},
    loi() {
      return !1;
    },
  },
  _ = (() => {
    try {
      return a5(window.localStorage);
    } catch {
      return null;
    }
  })();
function I(ad) {
  try {
    return (_ && _.getItem(ad)) || "";
  } catch {
    return "";
  }
}
function st(ad, af) {
  try {
    _ && _.setItem(ad, String(af));
  } catch {}
}
function z(ad) {
  try {
    _ && _.removeItem(ad);
  } catch {}
}
function f(ad, af, ag, ah) {
  let ai = Q.createElement(ad);
  return (
    af && (ai.className = af),
    ah !== void 0 && (ai.textContent = ah),
    ag && ag.appendChild(ai),
    ai
  );
}
function je(ad, af) {
  if (!qt) return null;
  let ag = f("button", ("pt-btn pt-btn-soft pt-discord " + af).trim(), ad);
  ag.type = "button";
  let ah = f("img", "pt-discord-mark", ag);
  return (
    (ah.alt = ""),
    (ah.draggable = !1),
    (ah.src = a3("img/brand/discord-mark.svg")),
    ag.append(Q.createTextNode("Discord")),
    ag.addEventListener("click", () => G(qt, { ui: Q.body })),
    ag
  );
}
function Ke(ad, af, ag, ah) {
  let ai = f("img", ag, ah);
  return (
    (ai.alt = af),
    (ai.decoding = "async"),
    (ai.draggable = !1),
    ad.length > 1 &&
      ai.setAttribute("srcset", ad.map(([aj, ak]) => aj + "\x20" + ak + "w").join(",\x20")),
    (ai.src = ad[0][0]),
    ai
  );
}
function ft() {
  let ad = null;
  try {
    ad = JSON.parse(I(dt) || "null");
  } catch {
    ad = null;
  }
  return !ad ||
    typeof ad.account != "string" ||
    !ad.account ||
    typeof ad.token != "string" ||
    !/^[0-9a-f]{64}$/.test(ad.token) ||
    (typeof ad.expires == "number" && ad.expires * 1000 <= Date.now())
    ? null
    : ad;
}
var U = f("div", "pt-root", Q.body),
  De = f("div", "pt-stage", U),
  H = f("div", "pt-layout", U),
  Xt = f("header", "pt-brand", H),
  tt = Ke(L.logo.set, L.logo.alt, "pt-logo", Xt);
tt.setAttribute(
  "sizes",
  "(orientation: landscape) and (max-height: 560px) 120px, (max-width: 700px) 130px, (orientation: portrait) 130px, 240px",
);
var mt = Ke(L.age.set, L.age.alt, "pt-age", Xt);
(mt.setAttribute("role", "note"), f("h1", "pt-title", Xt, "Võ Lâm Chân Mệnh"));
var w = f("main", "pt-card", H),
  it = f("div", "pt-toast hidden", U);
(it.setAttribute("role", "status"), it.setAttribute("aria-live", "polite"));
var We = s(window)
    ? new t(U, window, {
        asset: a3,
        say: (ad, af) =>
          Yt(
            "Tải Launcher",
            [ad],
            [...(af ? [{ label: "Vẫn tải", primary: !0, onClick: af }] : []), { label: "Đóng" }],
          ),
      })
    : null,
  ze = (ad) => {
    let af = ad && ad.getBoundingClientRect();
    return af && af.width > 0 && af.height > 0
      ? { left: af.left, top: af.top, right: af.right, bottom: af.bottom }
      : null;
  };
function Oo() {
  let ad = Q.documentElement.classList.contains("vl-touch"),
    af = { w: U.offsetWidth || window.innerWidth, h: U.offsetHeight || window.innerHeight },
    ag = w.offsetWidth
      ? {
          left: w.offsetLeft,
          top: w.offsetTop,
          right: w.offsetLeft + w.offsetWidth,
          bottom: w.offsetTop + w.offsetHeight,
        }
      : null,
    ah = ad ? [] : [ze(tt), ze(mt), ag].filter(Boolean);
  We && We.update(!a9() && !!B, af, ah, ad);
}
var Mt = () => requestAnimationFrame(() => requestAnimationFrame(Oo));
(window.addEventListener("resize", Mt),
  tt.addEventListener("load", Mt),
  typeof ResizeObserver == "function" && new ResizeObserver(Mt).observe(w));
var Ue = 0;
function O(ad, af = "info", ag = 6000) {
  if (D) {
    D.bao(ad, af, ag);
    return;
  }
  ((it.textContent = ad),
    (it.className = "pt-toast pt-toast-" + af),
    clearTimeout(Ue),
    ag > 0 && (Ue = setTimeout(() => it.classList.add("hidden"), ag)));
}
function Yt(ad, af, ag) {
  let ah = f("div", "pt-shade", U),
    ai = f("div", "pt-dialog", ah);
  (ai.setAttribute("role", "dialog"),
    ai.setAttribute("aria-modal", "true"),
    f("h2", "pt-dialog-title", ai, ad));
  for (let am of af) f("p", "pt-dialog-text", ai, am);
  let aj = f("div", "pt-dialog-actions", ai),
    ak = () => ah.remove();
  for (let an of ag) {
    let ap = an.href
      ? f("a", "pt-btn " + (an.primary ? "pt-btn-main" : "pt-btn-soft"), aj, an.label)
      : f("button", "pt-btn " + (an.primary ? "pt-btn-main" : "pt-btn-soft"), aj, an.label);
    (an.href
      ? ((ap.href = an.href), (ap.target = "_blank"), (ap.rel = "noopener"))
      : (ap.type = "button"),
      ap.addEventListener("click", () => {
        (ak(), an.onClick && an.onClick());
      }));
  }
  ah.addEventListener("click", (aq) => {
    aq.target === ah && ak();
  });
  let al = aj.querySelector("a, button");
  return (al && al.focus(), ak);
}
var W = null;
function Io(ad) {
  return Math.min(880, Math.max(ad - 520, 640), ad - 36);
}
var No = 153;
function Jt() {
  let ad = (af) => typeof window.matchMedia == "function" && window.matchMedia(af).matches;
  return ad("(orientation: portrait), (max-width: 700px)")
    ? "portrait"
    : ad("(orientation: landscape) and (max-height: 560px)")
      ? "landscape"
      : "pc";
}
var bt = (ad) => {
    let af = ad.getBoundingClientRect();
    return af.height > 0 ? af.bottom : 0;
  },
  Ge = (ad) => {
    let af = ad.getBoundingClientRect();
    return af.width > 0 ? af.right : 0;
  };
function Xe() {
  (H.classList.remove("pt-grid2", "pt-pack"), Ut());
  let ad = w.querySelector(".pt-grid");
  if (Jt() !== "pc" || !w.offsetWidth || !ad || !w.classList.contains("pt-card-servers")) return;
  let af = () =>
    ad.scrollHeight > ad.clientHeight + 1 ||
    [...ad.querySelectorAll(".pt-server")].some((ag) => ag.scrollHeight > ag.clientHeight + 1);
  (af() && (H.classList.add("pt-grid2"), Ut()), af() && (H.classList.add("pt-pack"), Ut()));
}
function qe() {
  return w.scrollHeight + (w.offsetHeight - w.clientHeight);
}
function Ut() {
  if (
    ((w.style.top = ""),
    (w.style.maxHeight = ""),
    w.classList.remove("pt-card-scroll"),
    H.classList.remove("pt-tight", "pt-tight2"),
    Jt() !== "pc" || !w.offsetWidth)
  )
    return;
  let ad = window.innerHeight,
    af = () => ({ clear: Math.max(bt(tt), bt(mt)) + 8, right: Math.max(Ge(tt), Ge(mt)) + 8 }),
    { clear: ag, right: ah } = af(),
    ai = H.classList.contains("pt-pack") ? 70 : 0,
    aj = () => Math.max(ai, w.offsetLeft < ah && w.offsetTop < ag ? ag : 0);
  if (w.offsetTop >= aj()) return;
  for (let an of ["pt-tight", "pt-tight2"]) {
    if (qe() <= ad - 14 - aj() + 1) break;
    if ((H.classList.add(an), ({ clear: ag, right: ah } = af()), w.offsetTop >= aj())) return;
  }
  let ak = aj(),
    al = ad - 14 - ak;
  (qe() > al + 1 && w.classList.add("pt-card-scroll"),
    w.offsetHeight > al && (w.style.maxHeight = Math.max(260, al) + "px"));
  let am = ak - w.offsetTop;
  am > 0 && (w.style.top = am + "px");
}
function Ho() {
  Xe();
  let ad = window.innerWidth,
    af = window.innerHeight,
    ag = { left: w.offsetLeft, top: w.offsetTop, width: w.offsetWidth, height: w.offsetHeight };
  if (!ag.width) return null;
  let ah = Math.max(bt(tt), bt(mt), af * 0.1) + 6,
    ai = ad * 0.014,
    aj = Jt(),
    ak = aj === "portrait",
    al = aj === "landscape";
  if (ak) return { x: ai, y: ah, w: ad - ai * 2, h: Math.max(80, ag.top - ah - 4), portrait: !0 };
  if (!al) {
    let am = Math.max(ag.width, Io(ad)) / 2;
    if (ad / 2 - am - 12 - ai < No) {
      if (w.classList.contains("pt-card-servers"))
        return {
          x: ai,
          y: ah,
          w: Math.max(60, ad - ai * 2),
          h: Math.max(80, af - ah - af * 0.012),
          portrait: !1,
          hidden: !0,
        };
      am = ag.width / 2;
    }
    let an = {
        x: ai,
        y: ah,
        w: Math.max(60, ad / 2 - am - 12 - ai),
        h: Math.max(80, af - ah - af * 0.012),
      },
      ap = { x: ad / 2 + am + 12, y: ah, w: Math.max(60, ad - ai - (ad / 2 + am + 12)), h: an.h };
    return { x: an.x, y: ah, w: ap.x + ap.w - an.x, h: an.h, portrait: !1, zones: [an, ap] };
  }
  return {
    x: ai,
    y: ah,
    w: Math.max(120, ag.left - 8 - ai * 2),
    h: Math.max(80, af - ah - af * 0.012),
    portrait: !1,
  };
}
function Vo() {
  ((W = He(De, {
    onMode: (af) => De.classList.toggle("pt-static", af === "static"),
    heroBox: Ho,
    party: I(_o),
  })),
    (window.vlcmPortalScene = W));
  let ad = () => {
    (Xe(), W && W.relayout());
  };
  (tt.addEventListener("load", ad),
    window.addEventListener("resize", ad),
    typeof ResizeObserver == "function" && new ResizeObserver(ad).observe(w));
}
function Ye(ad) {
  (Mt(), W && W.setStep(ad));
}
var B = null,
  qt = "",
  m = {
    session: "",
    account: "",
    wallet: 0,
    servers: [],
    last: 0,
    picked: null,
    busy: !1,
    version: "",
  };
function kt(ad, ...af) {
  m.busy = ad;
  for (let ag of af) ag && ((ag.disabled = ad), ag.classList.toggle("pt-busy", ad));
}
var $t = !1,
  St = !1,
  jt = null;
function Qt(ad) {
  a9() &&
    jt &&
    jt
      .then((af) =>
        a8(window.parent, a7(location.origin, af && af.frameOrigins), {
          lenh: "trang-thai",
          ...(m.session && m.account ? { taiKhoan: m.account } : {}),
          ...ad,
        }),
      )
      .catch(() => {});
}
function Lt(ad = "", af = "") {
  Ye("login");
  let ag = $t && !ad && I(J) === "1" ? ft() : null;
  if ((($t = !1), ag)) {
    Kt(ag.account, "", !0, ag, () => {}).then((aw) => {
      aw.ok ||
        (Qt({ man: "web-login", maHet: aw.forget === !0 }),
        Lt(aw.error || "Đăng nhập thất bại, vui lòng thử lại sau."));
    });
    return;
  }
  if (((St = !1), D)) {
    D.hienDangNhap(ad, af);
    return;
  }
  (w.replaceChildren(),
    (w.className = "pt-card pt-card-login"),
    f("h2", "pt-card-title", w, "Đăng nhập"),
    f("p", "pt-card-sub", w, "Dùng tài khoản game của bạn để vào Võ Lâm Chân Mệnh."),
    af && f("p", "pt-note", w, af));
  let ah = f("form", "pt-form", w);
  ((ah.noValidate = !0), ah.setAttribute("autocomplete", "on"));
  let ai = (aw, ax, ay, az, aA) => {
      let aB = f("label", "pt-field", ah);
      f("span", "pt-label", aB, aw);
      let aC = f("input", "pt-input", aB);
      return (
        (aC.type = ax),
        (aC.name = ay),
        (aC.autocomplete = az),
        (aC.maxLength = aA),
        (aC.spellcheck = !1),
        aC.setAttribute("autocapitalize", "none"),
        aC.setAttribute("autocorrect", "off"),
        aC
      );
    },
    aj = ai("Tài khoản", "text", "username", "username", Po),
    ak = ai("Mật khẩu", "password", "password", "current-password", Fo),
    al = I(J) === "1",
    am = al ? ft() : null;
  aj.value = m.account || (al ? I(pt) : "");
  let an = () =>
      !!am && am.account.toLowerCase() === aj.value.trim().toLowerCase() && ak.value === "",
    ap = () => {
      ak.placeholder =
        an() || (am && am.account.toLowerCase() === aj.value.trim().toLowerCase()) ? Bo : "";
    },
    aq = f("div", "pt-row", ah),
    ar = f("button", "pt-check", aq);
  ((ar.type = "button"),
    ar.setAttribute("role", "checkbox"),
    f("span", "pt-check-box", ar).setAttribute("aria-hidden", "true"),
    f("span", "pt-check-text", ar, "Lưu mật khẩu"));
  let as = () => {
    (ar.setAttribute("aria-checked", al ? "true" : "false"), ar.classList.toggle("on", al));
  };
  (as(),
    ar.addEventListener("click", () => {
      ((al = !al), as(), Je(al), al || (am = null), ap());
    }));
  let at = f("p", "pt-error", ah, ad);
  at.setAttribute("role", "alert");
  let au = f("button", "pt-btn pt-btn-main pt-btn-wide", ah, "Đăng nhập");
  ((au.type = "submit"), ah.insertBefore(au, aq));
  let av = f("a", "pt-btn pt-btn-soft pt-btn-wide pt-register", ah, "Đăng ký");
  ((av.href = d),
    (av.target = "_blank"),
    (av.rel = "noopener noreferrer"),
    je(ah, "pt-btn-wide"),
    aj.addEventListener("input", ap),
    ak.addEventListener("input", ap),
    ap(),
    ah.addEventListener("submit", async (aw) => {
      if ((aw.preventDefault(), m.busy)) return;
      let ax = aj.value.trim(),
        ay = ak.value,
        az = an();
      if (!ax) {
        ((at.textContent = p.noAccount), aj.focus());
        return;
      }
      if (!ay && !az) {
        ((at.textContent = p.noPassword), ak.focus());
        return;
      }
      ((at.textContent = ""), kt(!0, au), (au.textContent = "Đang đăng nhập..."));
      let aA = await Kt(ax, ay, al, az ? am : null, () => {
        (kt(!1, au), (au.textContent = "Đăng nhập"));
      });
      aA.ok ||
        (az && aA.forget && ((am = null), ap()),
        (at.textContent = aA.error || "Đăng nhập thất bại, vui lòng thử lại sau."),
        aA.httpStatus !== 429 && (ak.value = ""),
        ak.focus());
    }),
    (aj.value ? ak : aj).focus());
}
async function Kt(ad, af, ag, ah, ai) {
  let aj = !!ah,
    ak = aj ? await B.loginSaved(ad, ah.token) : await B.login(ad, af, ag);
  if ((ai(), !ak.ok)) return (aj && ak.forget && z(dt), ak);
  if (ag) {
    (st(J, "1"), st(pt, ad));
    let al = ak.remember;
    if (!aj && al && typeof al.token == "string" && /^[0-9a-f]{64}$/.test(al.token)) {
      let am = ft();
      (st(dt, JSON.stringify({ account: ad, token: al.token, expires: Number(al.expires) || 0 })),
        am && am.token !== al.token && B.forget(am.token));
    }
    aj || Do(ad, af);
  } else (z(J), z(pt));
  return (
    (m.session = ak.session),
    (m.account = (ak.account && ak.account.name) || ad),
    (m.wallet = 0),
    /^[0-9a-f]{32}$/.test(ak.session)
      ? N(_, { session: ak.session, account: m.account }, ak.keep === !0)
      : R(_),
    At(ak.keep === !0 ? m.account : ""),
    B.wallet(m.session).then((an) => {
      an &&
        an.ok &&
        an.enabled &&
        an.wallet &&
        Number(an.wallet.tpoint) > 0 &&
        (m.wallet = Number(an.wallet.tpoint));
    }),
    gt(!0),
    ak
  );
}
function Je(ad) {
  if (ad) {
    st(J, "1");
    return;
  }
  (z(J), z(pt));
  let af = ft();
  (z(dt), af && B && B.forget(af.token));
}
function Do(ad, af) {
  try {
    let ag = window.PasswordCredential;
    typeof ag == "function" &&
      navigator.credentials &&
      typeof navigator.credentials.store == "function" &&
      navigator.credentials.store(new ag({ id: ad, password: af, name: ad })).catch(() => {});
  } catch {}
}
function Qe(ad) {
  ((m.session = ""), R(_), At(""), Lt("", ad || n));
}
async function gt(ad = !1) {
  let af = await B.servers(m.session);
  if (!af.ok) {
    if (af.httpStatus === 401) Qe(af.error);
    else {
      let aj = af.error || "Không lấy được danh sách máy chủ, hãy thử lại";
      Z.loi(aj) || O(aj, "error");
    }
    return;
  }
  (P(_), Qt({ man: "web-login" }), (m.servers = Array.isArray(af.servers) ? af.servers : []));
  let ag = af.last || Number(I($e)) || 0,
    ah = m.servers.find((ak) => ak.id === ag);
  m.last = ah ? ah.id : 0;
  let ai = m.picked && m.servers.find((ak) => ak.id === m.picked.id);
  if (((m.picked = ai || l(m.servers, m.last)), zo(af.notice || ""), St)) {
    St = !1;
    let ak = aa(_).sv;
    if (
      ((m.picked = m.servers.find((al) => al.id === ak) || m.picked), m.picked && h(m.picked).open)
    ) {
      ht(m.picked, null);
      return;
    }
  }
  (ad && O(p.success, "ok", 2500),
    af.clientVersion &&
      ab.version &&
      af.clientVersion !== ab.version &&
      O("Trang đã có bản mới. Hãy tải lại trang để cập nhật.", "info", 0),
    Ye("servers"));
}
function Zt() {
  u(Wo);
}
function Wo() {
  (B.logout(m.session), z(dt), R(_), At(""), (m.session = ""), (m.picked = null), Lt());
}
function zo(ad) {
  if (D) {
    D.hienMayChu(ad);
    return;
  }
  (w.replaceChildren(), (w.className = "pt-card pt-card-servers"));
  let af = f("div", "pt-head", w),
    ag = f("div", "pt-who", af);
  (f("span", "pt-who-label", ag, "Tài khoản"), f("strong", "pt-who-name", ag, m.account));
  let ah = f("button", "pt-link", af, "Đổi tài khoản");
  ((ah.type = "button"),
    ah.addEventListener("click", Zt),
    f("h2", "pt-card-title", w, "Chọn máy chủ"),
    ad && f("p", "pt-notice", w, ad));
  let ai = f("div", "pt-list pt-grid", w);
  (ai.setAttribute("role", "listbox"), ai.setAttribute("aria-label", "Danh sách máy chủ"));
  let aj = e(m.servers),
    ak = aj.length,
    al = Math.max(
      0,
      aj.findIndex((aB) =>
        aB.some((aC) => aC.may.some((aD) => !!m.picked && aD.id === m.picked.id)),
      ),
    ),
    am = [],
    an = f("div", "pt-pager", w),
    ap = f("button", "pt-btn pt-btn-soft pt-page-btn", an, "Trang trước"),
    aq = f("span", "pt-page-label", an);
  aq.setAttribute("aria-live", "polite");
  let ar = f("button", "pt-btn pt-btn-soft pt-page-btn", an, "Trang sau");
  ((ap.type = "button"), (ar.type = "button"), an.classList.toggle("hidden", ak <= 1));
  let as = f("div", "pt-row pt-mobile-row hidden", w),
    at = f("button", "pt-check", as);
  ((at.type = "button"),
    at.setAttribute("role", "checkbox"),
    f("span", "pt-check-box", at).setAttribute("aria-hidden", "true"),
    f("span", "pt-check-text", at, "Chơi bằng điện thoại"));
  let au = () => {
    let aB = I(ut) === "1";
    (at.setAttribute("aria-checked", aB ? "true" : "false"), at.classList.toggle("on", aB));
  };
  (au(),
    at.addEventListener("click", () => {
      (I(ut) === "1" ? z(ut) : st(ut, "1"), au());
    }));
  let av = f("div", "pt-actions", w),
    aw = f("button", "pt-btn pt-btn-soft", av, "Làm mới");
  ((aw.type = "button"), aw.addEventListener("click", () => gt()), je(av, ""));
  let ax = f("button", "pt-btn pt-btn-main pt-btn-enter", av, "Vào game");
  ((ax.type = "button"), ax.addEventListener("click", () => ht(m.picked, ax)));
  let ay = () => {
      for (let aD of am) {
        let aE = !!m.picked && aD.sv.id === m.picked.id;
        (aD.node.classList.toggle("on", aE),
          aD.node.setAttribute("aria-selected", aE ? "true" : "false"));
      }
      let aB = m.picked ? h(m.picked) : null;
      ((ax.disabled = !aB || (!aB.open && !aB.soon)),
        (ax.textContent = m.picked ? "Vào " + (m.picked.label || "game") : "Vào game"));
      let aC = m.picked;
      (as.classList.add("hidden"),
        to(A(aC)).then((aF) => as.classList.toggle("hidden", !aF || m.picked !== aC)),
        (aq.textContent = al + 1 + "/" + ak),
        (ap.disabled = al <= 0),
        (ar.disabled = al >= ak - 1));
    },
    az = () => {
      (ai.replaceChildren(), (am = []));
      for (let aB of aj[al]) {
        let aC = ai;
        if (aB.gop || aB.moi) {
          let aD = f("section", aB.moi ? "pt-cum pt-cum-moi" : "pt-cum", ai),
            aE = f("div", "pt-cum-dau", aD);
          (aB.gop &&
            (aE.innerHTML =
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><path d="M6.5 10v4.5a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2V10"/></svg>'),
            f("b", "", aE, aB.tieuDe),
            f("span", "pt-cum-phu", aE, " · " + aB.phu),
            (aC = f("div", "pt-cum-luoi", aD)));
        }
        for (let aF of aB.may) am.push(Uo(aC, aF));
      }
      m.servers.length === 0 && f("p", "pt-empty", ai, "Chưa có máy chủ nào mở.");
      for (let aG of am)
        (aG.node.addEventListener("click", () => {
          ((m.picked = aG.sv), ay(), h(aG.sv).soon && te(aG.sv));
        }),
          aG.node.addEventListener("dblclick", () => ht(aG.sv, ax)),
          aG.node.addEventListener("keydown", (aH) => {
            aH.key === "Enter" && (aH.preventDefault(), ht(aG.sv, ax));
          }));
      ay();
    };
  (ap.addEventListener("click", () => {
    ((al = Math.max(0, al - 1)), az());
  }),
    ar.addEventListener("click", () => {
      ((al = Math.min(ak - 1, al + 1)), az());
    }),
    az());
  let aA = am.find((aB) => m.picked && aB.sv.id === m.picked.id);
  aA && typeof aA.node.scrollIntoView == "function" && aA.node.scrollIntoView({ block: "nearest" });
}
function Ze(ad) {
  return new URL("mobile", ad).href;
}
var Gt = new Map();
function to(ad) {
  return ad
    ? (Gt.has(ad) ||
        Gt.set(
          ad,
          fetch(Ze(ad), { method: "HEAD", cache: "no-store" }).then(
            (af) => af.ok,
            () => !1,
          ),
        ),
      Gt.get(ad))
    : Promise.resolve(!1);
}
function Uo(ad, af) {
  let ag = h(af),
    ah = f("button", "pt-server", ad);
  ((ah.type = "button"), ah.setAttribute("role", "option"));
  let ai = i(af),
    aj = f("span", "pt-face", ah);
  (aj.setAttribute("aria-hidden", "true"),
    ai.length > 0
      ? ((aj.textContent = ai[0].party
          .split("\x20")
          .map((ar) => ar[0])
          .join("")),
        aj.classList.add("has", "pt-face-" + ai[0].key),
        Go(aj, ai[0].key))
      : (aj.textContent = af.no ? String(af.no) : ""));
  let ak = f("span", "pt-server-main", ah),
    al = f("span", "pt-server-top", ak);
  (af.label && f("span", "pt-server-label", al, af.label),
    f("span", "pt-server-name", al, af.name));
  let am = k(af, m.last),
    an = f("span", "pt-server-tags", al);
  for (let ar of am) f("span", "pt-tag pt-tag-" + ar.kind, an, ar.text);
  let ap = f("span", "pt-server-sub", ak),
    aq;
  if (ai.length > 0) {
    let as = ai[0];
    aq =
      as.name +
      " · Cấp " +
      as.level +
      " · " +
      as.party +
      (ai.length > 1 ? " · +" + (ai.length - 1) + " nhân vật" : "");
  } else aq = af.note || (ag.soon ? "Máy chủ bản PC" : "Chưa có nhân vật");
  return (
    ag.bypass ? (f("span", "pt-sub-ip", ap, g), ap.append(" · " + aq)) : ap.append(aq),
    f("span", "pt-status pt-status-" + ag.kind, ah, ag.text),
    (ah.title =
      [af.label, af.name].filter(Boolean).join("\x20") +
      " · " +
      ag.text +
      (am.length ? " · " + am.map((at) => at.text).join(",\x20") : "") +
      " · " +
      ap.textContent),
    { sv: af, node: ah }
  );
}
function te(ad) {
  Yt(x(ad), [v(ad, 200).join("\x20")], [{ label: "Đã hiểu", primary: !0 }]);
}
function Go(ad, af) {
  let ag = nt.face(af),
    ah = f("picture", "pt-face-pic"),
    ai = f("source", "", ah);
  ((ai.type = "image/avif"), (ai.srcset = a3("img/brand/" + ag + ".avif")));
  let aj = f("img", "", ah);
  ((aj.alt = ""),
    (aj.decoding = "async"),
    (aj.draggable = !1),
    aj.addEventListener(
      "load",
      () => {
        ((ad.textContent = ""), ad.appendChild(ah), ad.classList.add("pic"));
      },
      { once: !0 },
    ),
    (aj.src = a3("img/brand/" + ag + ".webp")));
}
async function ht(ad, af) {
  if (!ad || m.busy) return;
  let ag = h(ad);
  if (ag.soon) {
    te(ad);
    return;
  }
  if (!ag.open) {
    O(q(ag), "error");
    return;
  }
  let ah = A(ad);
  if (!ah) {
    O("Máy chủ này chưa có địa chỉ trang game.", "error");
    return;
  }
  W && W.burst();
  let ai = null,
    aj = a9(),
    ak = !aj && a1(window);
  try {
    ai = aj || ak ? null : window.open("", "_blank");
  } catch {
    ai = null;
  }
  if (ai)
    try {
      ((ai.opener = null), (ai.document.title = "Đang vào " + x(ad)));
      let ar = ai.document.createElement("p");
      ((ar.textContent = "Đang vào " + x(ad) + "..."),
        (ar.style.cssText =
          "font: 16px sans-serif; color: #8a5a20; text-align: center; margin-top: 40vh"),
        ai.document.body.appendChild(ar));
    } catch {}
  kt(!0, af);
  let al = await B.ticket(m.session, ad.id);
  if ((kt(!1, af), !al.ok)) {
    if ((ai && ai.close(), al.httpStatus === 401)) {
      Qe(al.error);
      return;
    }
    (O(al.error || "Không thể vào máy chủ, hãy thử lại", "error"), gt());
    return;
  }
  P(_);
  let am = A(al.server || ad) || ah;
  I(ut) === "1" && (await to(am)) && (am = Ze(am));
  let an = /[?&]mobile=([01])(&|#|$)/.exec(location.search);
  an && (am += (am.includes("?") ? "&" : "?") + "mobile=" + an[1]);
  let ap = al.server && al.server.id ? al.server : ad,
    aq = C(am, { ticket: al.ticket, server: ap.id, no: ap.no, wallet: m.wallet });
  if ((st($e, ad.id), (m.last = ad.id), aj)) {
    let as = encodeURIComponent(JSON.stringify(aa(_)));
    location.replace(
      C(a6(am), { ticket: al.ticket, server: ap.id, no: ap.no, wallet: m.wallet }) +
        "&oc=" +
        as +
        "&og=" +
        encodeURIComponent(location.origin),
    );
    return;
  }
  if (ak) {
    location.replace(aq);
    return;
  }
  if (ai && !ai.closed) {
    (ai.location.replace(aq),
      O("Đã mở " + x(ad) + " ở thẻ mới. Trang này vẫn mở để chọn máy chủ khác.", "ok"));
    return;
  }
  Yt(
    x(ad),
    ["Trình duyệt vừa chặn mở thẻ mới.", 'Bấm "Mở game" để vào máy chủ (trong vòng một phút).'],
    [
      {
        label: "Mở game",
        primary: !0,
        href: aq,
        onClick: () => O("Đã mở " + x(ad) + " ở thẻ mới.", "ok"),
      },
      { label: "Đóng" },
    ],
  );
}
var qo = T(window).touchPrimary,
  D = null;
async function $o(ad) {
  let af = await ad.catch(() => null);
  if (!af || !af.api || (af.blockMobile && a0())) return !1;
  let ag = Q.documentElement;
  (ag.classList.add("vl-touch", "wl-phone"), (H.style.display = "none"));
  let ah = f("div", "wl-ui");
  ((ah.style.cssText =
    "position:absolute;inset:0;overflow:hidden;background:#120a05;isolation:isolate"),
    U.insertBefore(ah, it));
  let ai = new r(window, Q);
  ai.install();
  let aj = () => {
    let am = ai.physical();
    ai.set(am.w < am.h, am.w, am.h);
  };
  (aj(), window.addEventListener("resize", aj), Z.moc("khung"));
  let ak = "quá hạn 10 giây",
    al = import("./m-Z6J44VKX.js")
      .then((am) => am.khoiDong({ ui: ah, trang: "web-login" }))
      .then(
        () => new Promise(() => {}),
        (am) => (console.error("[portal] bộ khung điện thoại:", am), (ak = String(am)), null),
      );
  return (
    (D = await Promise.race([c(10000), al])),
    D
      ? (D.noi({
          state: m,
          ghiNho: () => {
            let am = I(J) === "1";
            return { on: am, saved: am ? ft() : null, account: m.account || (am ? I(pt) : "") };
          },
          doiGhiNho: Je,
          dangNhap: Kt,
          dangXuat: Zt,
          lamMoi: () => gt(),
          chon: (am) => {
            ((m.picked = am), h(am).soon && te(am));
          },
          vao: (am, an) => ht(am, an),
        }),
        !0)
      : (Z.bao("khung điện thoại không dùng được: " + ak),
        window.removeEventListener("resize", aj),
        ai.set(!1, 0, 0),
        ag.classList.remove("vl-touch", "wl-phone"),
        (H.style.display = ""),
        ah.remove(),
        !1)
  );
}
async function jo() {
  if (Z.cu) return;
  Z.moc("module");
  let ad = ac();
  (($t = St = a9() && new URLSearchParams(location.search).get("tu") === "1"),
    a9() && ((jt = ad), Qt({ man: "web-login" })),
    (qo && (await $o(ad))) || Vo());
  let af = o(location.hash),
    ag = location.hash.replace(/^#/, "") === y.logout;
  if (location.hash)
    try {
      history.replaceState(null, "", location.pathname + location.search);
    } catch {}
  let ah = await ad;
  if (((qt = E(ah.discord) ? ah.discord : ""), ah.blockMobile && a0())) {
    ((w.className = "pt-card pt-blocked-mobile"), f("p", "pt-note", w, V));
    return;
  }
  if (!ah.api) {
    ((w.className = "pt-card"),
      f(
        "p",
        "pt-error",
        w,
        'Trang chọn máy chủ chưa được nối với máy đăng nhập (thiếu "api" trong vlcm.client.json).',
      ));
    return;
  }
  B = S(ah.api);
  let ai = M(_);
  if (ai && ag) {
    ((m.session = ai.session), Zt(), O(af, "info", 0));
    return;
  }
  if (ai) {
    ((m.session = ai.session),
      (m.account = ai.account),
      ai.at || At(ai.account),
      B.wallet(m.session).then((aj) => {
        aj &&
          aj.ok &&
          aj.enabled &&
          aj.wallet &&
          Number(aj.wallet.tpoint) > 0 &&
          (m.wallet = Number(aj.wallet.tpoint));
      }),
      af && O(af, "info", 0),
      await gt());
    return;
  }
  Lt("", af);
}
jo()
  .catch((ad) => {
    console.error("[portal] lỗi khởi động:", ad);
    let af = "Không mở được trang chọn máy chủ, hãy tải lại trang.";
    Z.loi(af) || O(af, "error", 0);
  })
  .finally(() => Z.xong());
