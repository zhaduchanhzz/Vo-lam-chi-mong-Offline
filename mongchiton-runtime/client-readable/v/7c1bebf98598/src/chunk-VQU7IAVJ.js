import {
  A as d,
  B as e,
  a as f,
  b as h,
  e as i,
  f as l,
  g as m,
  i as n,
  j as o,
  k as p,
  m as q,
  n as r,
  o as s,
  p as t,
  q as u,
  r as v,
  s as w,
  t as x,
  u as y,
  v as A,
  w as B,
  x as E,
  y as F,
} from "./chunk-MJOOGOQ6.js";
import { d as G } from "./chunk-JCWZ3BKM.js";
import { c as I } from "./chunk-CUU4BHRS.js";
import {
  a as J,
  c as L,
  d as M,
  e as N,
  f as P,
  j as R,
  m as S,
  p as T,
  u as V,
  w as Z,
} from "./chunk-4R5XLBLK.js";
import { o as a0, p as a1, t as a2, u as a3, v as a4 } from "./chunk-IHQ6HGSG.js";
import { x as a5 } from "./chunk-DUIZS5LM.js";
var Ys = 1024,
  es = 256,
  Us = 4096,
  Hs = 4,
  Cs = 48 * 1024 * 1024,
  Ks = 4,
  Gs = 1000,
  Ws = 2000,
  Xs = 0.25,
  zs = 500,
  js = 30000,
  Js = 10000,
  Tt = 2,
  wt = 1;
function ls(a6) {
  return rs(a6 * ht);
}
function rs(a6) {
  return Math.ceil(a6 * 1.4) + Tt * 2 + 2;
}
var ht = 1,
  $s = Object.freeze({}),
  C = new Float32Array(0),
  Mt = new Float32Array(0);
function hs(a6, a7, a8, a9, aa, ab, ac) {
  let ad = Math.max((ac - 1) / 2, 0),
    ae = Math.floor(ad),
    af = ad - ae,
    ag = 1 / Math.max(ac, 1);
  for (let ah = 0; ah < a8; ah++) {
    let aj = ah * ab;
    for (let ak = 0; ak < a9; ak++) {
      let al = 0,
        am = Math.max(ak - ae, 0),
        an = Math.min(ak + ae, a9 - 1);
      for (let ao = am; ao <= an; ao++) al += a6[aj + ao * aa];
      (af > 0 &&
        (ak - ae - 1 >= 0 && (al += a6[aj + (ak - ae - 1) * aa] * af),
        ak + ae + 1 < a9 && (al += a6[aj + (ak + ae + 1) * aa] * af)),
        (a7[aj + ak * aa] = al * ag));
    }
  }
}
function ns(a6, a7, a8, a9, aa, ab, ac, ad, ae) {
  let af = a7 * a8;
  if (ae > 0 && ac > 0) {
    C.length < af && ((C = new Float32Array(af)), (Mt = new Float32Array(af)));
    for (let ag = 0; ag < af; ag++) C[ag] = a6[ag * 4 + 3] / 255;
    (hs(C, Mt, a8, a7, 1, a7, ad), hs(Mt, C, a7, a8, a7, 1, ad));
  }
  for (let ah = 0; ah < af; ah++) {
    let aj = ah * 4,
      ak = a6[aj + 3] / 255,
      al = 0;
    (ae > 0 && ac > 0 && (al = Math.min(C[ah] * ae, 1) * ac * (1 - ak)),
      (a6[aj] = Math.round(a6[aj] * ak + a9 * al)),
      (a6[aj + 1] = Math.round(a6[aj + 1] * ak + aa * al)),
      (a6[aj + 2] = Math.round(a6[aj + 2] * ak + ab * al)),
      (a6[aj + 3] = Math.round((ak + al) * 255)));
  }
}
function Vs(a6) {
  let a7 = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(a6);
  if (!a7) return null;
  let a8 = a7[1];
  a8.length === 3 && (a8 = a8[0] + a8[0] + a8[1] + a8[1] + a8[2] + a8[2]);
  let a9 = parseInt(a8, 16);
  return [(a9 >> 16) & 255, (a9 >> 8) & 255, a9 & 255];
}
var os = class {
    constructor(a6) {
      ((this._renderer = a6),
        (this._byStyle = new WeakMap()),
        (this._byKey = new Map()),
        (this._canvas = new OffscreenCanvas(512, 64)),
        (this._ctx = this._canvas.getContext("2d", { willReadFrequently: !0 })),
        (this._scale = 0),
        (this._size = 0),
        (this._pages = []),
        (this._maxPages = 1),
        (this._noPage = { tex: null, shelves: [], curY: 0, count: 0, live: 0 }),
        (this._empty = { tex: null, sx: 0, sy: 0, w: 0, h: 0, page: this._noPage, stamp: 0 }),
        (this.rebuilds = 0),
        (this.deferred = 0),
        (this._ticked = !1),
        (this._now = 0),
        (this._spent = 0),
        (this._resetAt = -1 / 0),
        (this._fullUntil = -1 / 0),
        (this._trimAt = 0),
        this._build(this._wantScale()),
        a6.onRestored(() => {
          ((this._pages.length = 0), this._build(this._wantScale()));
        }));
    }
    get ["_tex"]() {
      return this._pages.length > 0 ? this._pages[0].tex : null;
    }
    get ["pages"]() {
      return this._pages.length;
    }
    ["_wantScale"]() {
      let a6 = this._renderer.dpr;
      return a6 > 0 ? a6 : 1;
    }
    ["tick"](a6) {
      ((this._ticked = !0),
        (this._now = a6),
        (this._spent = 0),
        a6 - this._trimAt >= Js && ((this._trimAt = a6), this._trim()));
    }
    ["_trim"]() {
      if (!(this._pages.length < 2)) {
        this._census(this._now - js);
        for (let a6 = this._pages.length - 1; a6 >= 1; a6--) {
          let a7 = this._pages[a6];
          a7.live === 0 && (this._recycle(a7), a7.tex.destroy(), this._pages.splice(a6, 1));
        }
      }
    }
    ["_build"](a6) {
      let a7 = Math.min(Math.ceil((Ys * a6) / es) * es, Us);
      if (this._pages.length === 0 || a7 !== this._size) {
        for (let a8 of this._pages) a8.tex.destroy();
        ((this._pages.length = 0),
          (this._size = a7),
          (this._maxPages = Math.max(1, Math.min(Hs, Math.floor(Cs / (a7 * a7 * 4))))));
      }
      ((this._scale = a6), this._pages.length === 0 && this._addPage());
      for (let a9 of this._pages) ((a9.tex.width = a7 / a6), (a9.tex.height = a7 / a6));
      ((this._empty.tex = this._pages[0].tex), this._reset());
    }
    ["_addPage"]() {
      let a6 = this._size,
        a7 = this._renderer.createTexture(
          { width: a6, height: a6, data: new Uint8Array(a6 * a6 * 4) },
          { sharp: !1 },
        );
      ((a7.snap = !0), (a7.width = a6 / this._scale), (a7.height = a6 / this._scale));
      let a8 = { tex: a7, shelves: [], curY: 0, count: 0, live: 0 };
      return (this._pages.push(a8), a8);
    }
    ["_reset"]() {
      for (let a6 of this._byKey.values()) a6.map.clear();
      for (let a7 of this._pages) ((a7.shelves.length = 0), (a7.curY = 0));
    }
    ["_recycle"](a6) {
      for (let a7 of this._byKey.values())
        for (let [a8, a9] of a7.map) a9.page === a6 && a7.map.delete(a8);
      ((a6.shelves.length = 0), (a6.curY = 0));
    }
    ["_census"](a6) {
      for (let a7 of this._pages) ((a7.count = 0), (a7.live = 0));
      for (let a8 of this._byKey.values())
        for (let a9 of a8.map.values()) (a9.page.count++, a9.stamp >= a6 && a9.page.live++);
    }
    ["_allocIn"](a6, a7, a8) {
      let a9 = this._size;
      for (let ab of a6.shelves)
        if (ab.h >= a8 && ab.h <= a8 * 2 && ab.x + a7 <= a9) {
          let ac = ab.x;
          return ((ab.x += a7 + wt), { page: a6, x: ac, y: ab.y });
        }
      if (a6.curY + a8 > a9) return null;
      let aa = { y: a6.curY, h: a8, x: a7 + wt };
      return (a6.shelves.push(aa), (a6.curY += a8 + wt), { page: a6, x: 0, y: aa.y });
    }
    ["_alloc"](a6, a7) {
      for (let a8 of this._pages) {
        let a9 = this._allocIn(a8, a6, a7);
        if (a9 !== null) return a9;
      }
      return null;
    }
    ["_makeRoom"](a6, a7) {
      if (this._pages.length < this._maxPages) return this._allocIn(this._addPage(), a6, a7);
      if (!this._ticked) return (this.rebuilds++, this._reset(), this._alloc(a6, a7));
      let a8 = this._now;
      if (a8 < this._fullUntil) return null;
      this._census(a8 - Gs);
      let a9 = this._pages[0];
      for (let ab of this._pages) ab.live < a9.live && (a9 = ab);
      let aa = a9.live === 0;
      return aa || (a9.count - a9.live >= a9.count * Xs && a8 - this._resetAt >= Ws)
        ? (aa || (this._resetAt = a8),
          this.rebuilds++,
          this._recycle(a9),
          this._allocIn(a9, a6, a7))
        : ((this._fullUntil = a8 + zs), null);
    }
    ["setTextScale"](a6) {
      ((a6 = a6 > 0 ? a6 : 1),
        a6 !== ht &&
          ((ht = a6),
          this._byKey.clear(),
          (this._byStyle = new WeakMap()),
          this._reset(),
          this.rebuilds++));
    }
    ["_entry"](a6) {
      let a7 = (a6.size || 12) * ht,
        a8 = a6.color || "#fff",
        a9 = a6.stroke === void 0 ? "#000" : a6.stroke,
        aa = !!a6.bold,
        ab = a6.font || J,
        ac = a6.glow || (a6.strokeWidth >= 3 ? M : L),
        ad =
          a7 +
          "|" +
          a8 +
          "|" +
          a9 +
          "|" +
          aa +
          "|" +
          ac.alpha +
          "|" +
          ac.blur +
          "|" +
          ac.strength +
          "|" +
          ab,
        ae = this._byKey.get(ad);
      return (
        ae === void 0 &&
          ((ae = {
            size: a7,
            color: a8,
            stroke: a9,
            bold: aa,
            family: ab,
            glow: ac,
            rgb: null,
            map: new Map(),
          }),
          this._byKey.set(ad, ae)),
        this._byStyle.set(a6, ae),
        ae
      );
    }
    ["_glowColor"](a6) {
      if (a6.rgb === null) {
        let a7 = Vs(a6.stroke);
        if (a7 === null) {
          let a8 = this._ctx;
          (a8.clearRect(0, 0, 1, 1), (a8.fillStyle = a6.stroke), a8.fillRect(0, 0, 1, 1));
          let a9 = a8.getImageData(0, 0, 1, 1).data;
          a7 = [a9[0], a9[1], a9[2]];
        }
        a6.rgb = a7;
      }
      return a6.rgb;
    }
    ["get"](a6, a7 = $s) {
      let a8 = this._wantScale();
      a8 !== this._scale && this._build(a8);
      let a9 = this._byStyle.get(a7);
      a9 === void 0 && (a9 = this._entry(a7));
      let aa = a9.map.get(a6);
      if (aa === void 0) {
        if (((aa = this._rasterize(a6, a9)), aa === null)) return (this.deferred++, this._empty);
        a9.map.set(a6, aa);
      }
      return ((aa.stamp = this._now), aa);
    }
    ["_rasterize"](a6, a7) {
      let a8 = this._ticked;
      if (a8 && this._spent >= Ks) return null;
      let a9 = a8 ? performance.now() : 0,
        aa = this._scale,
        ab = "" + (a7.bold ? "bold " : "") + a7.size * aa + "px " + a7.family,
        ac = this._ctx;
      ac.font = ab;
      let ad = Math.ceil(ac.measureText(a6).width / aa) + Tt * 2 + 2,
        ae = rs(a7.size),
        af = Math.ceil(ad * aa),
        ag = Math.ceil(ae * aa);
      if (af > this._size || ag > this._size) return this._empty;
      let ah = this._alloc(af, ag);
      if (ah === null && ((ah = this._makeRoom(af, ag)), ah === null)) return null;
      let aj = this._canvas;
      ((aj.width < af || aj.height < ag) &&
        ((aj.width = Math.max(aj.width, Math.ceil(af / 256) * 256)),
        (aj.height = Math.max(aj.height, Math.ceil(ag / 64) * 64)),
        (ac = this._ctx = aj.getContext("2d", { willReadFrequently: !0 }))),
        ac.clearRect(0, 0, af, ag),
        (ac.font = ab),
        (ac.textBaseline = "top"),
        (ac.fillStyle = a7.color));
      let ak = Math.round((Tt + 1) * aa);
      ac.fillText(a6, ak, ak);
      let al = new Uint8Array(ac.getImageData(0, 0, af, ag).data.buffer);
      if (a7.stroke) {
        let an = this._glowColor(a7),
          ao = a7.glow;
        ns(al, af, ag, an[0], an[1], an[2], ao.alpha, ao.blur * aa, ao.strength);
      } else ns(al, af, ag, 0, 0, 0, 0, 0, 0);
      let am = ah.page;
      return (
        this._renderer.updateTexture(am.tex, { width: af, height: ag, data: al }, ah.x, ah.y),
        a8 && (this._spent += performance.now() - a9),
        { tex: am.tex, sx: ah.x / aa, sy: ah.y / aa, w: ad, h: ae, page: am, stamp: 0 }
      );
    }
  },
  qs = 0,
  Et = 1,
  St = 2,
  as = Object.freeze({
    [Et]: {
      text: "PC",
      style: Object.freeze({ size: 10, color: "#87ceeb", stroke: "#300b00", bold: !1, glow: L }),
    },
    [St]: {
      text: "ĐT",
      style: Object.freeze({ size: 10, color: "#ffa54f", stroke: "#300b00", bold: !1, glow: L }),
    },
  }),
  Zs = 4;
function zi(a6) {
  let a7 = qs;
  for (let a8 = a6.length - 1; a8 >= 0; a8--)
    if (a6[a8].kind === a0) {
      let a9 = a6[a8].avatar;
      ((a9 === Et || a9 === St) && (a7 = a9), a6.splice(a8, 1));
    }
  return a7;
}
function ji(a6) {
  return a6 && a6.touchPrimary ? St : Et;
}
function fs(a6, a7, a8, a9, aa, ab) {
  return { x: a6 - (a7 >> 1) - aa + Zs, y: a8 + a9 - ab };
}
var ds = 7,
  z = 30,
  Qs = 2,
  ti = a5("/art/program526/skin/sceneRes.tse/");
function qi(a6) {
  let a7 = 0;
  for (let a8 = a6.length - 1; a8 >= 0; a8--)
    if (a6[a8].kind === a1) {
      let a9 = a6[a8].avatar;
      (Number.isInteger(a9) && a9 >= 1 && a9 <= ds && (a7 = a9), a6.splice(a8, 1));
    }
  return a7;
}
function ys(a6, a7, a8) {
  return { x: a6 - Qs - z, y: Math.round(a7 + (a8 - z) / 2) };
}
function si(a6) {
  return ti + ("ui.jingjie.j" + a6 + ".png");
}
var ii = 0,
  cs = 1,
  us = 2,
  ps = new WeakMap();
function ms(a6, a7) {
  if (
    !(a7 >= 1 && a7 <= ds) ||
    typeof Image != "function" ||
    !a6 ||
    typeof a6.createTexture != "function"
  )
    return null;
  let a8 = ps.get(a6);
  a8 ||
    ((a8 = new Map()),
    ps.set(a6, a8),
    typeof a6.onRestored == "function" && a6.onRestored(() => a8.clear()));
  let a9 = a8.get(a7);
  if (!a9) {
    ((a9 = { state: ii, tex: null }), a8.set(a7, a9));
    let aa = a9,
      ab = new Image();
    ((ab.onload = () => {
      try {
        ((aa.tex = a6.createTexture(ab, { premultiplied: !1 })), (aa.state = cs));
      } catch {
        aa.state = us;
      }
    }),
      (ab.onerror = () => {
        aa.state = us;
      }),
      (ab.src = si(a7)));
  }
  return a9.state === cs ? a9.tex : null;
}
var nt = 6,
  te = 2,
  Rt = 4,
  _s = 10,
  ei = 0.25,
  hi = 0.75,
  ni = 0.268,
  oi = 0.5,
  li = [1, 1, 0, -1, -1, -1, 0, 1],
  ri = [0, 1, 1, 1, 0, -1, -1, -1],
  se = 0.9962,
  ai = 0.866,
  ie = 100,
  ee = 220,
  he = 50,
  fi = 7;
function K(a6, a7, a8) {
  let a9 = (Math.atan2(a7, a6) * 180) / Math.PI - 90;
  if (((a9 = ((a9 % 360) + 360) % 360), a8 >= 0)) {
    let aa = Math.abs(a9 - (a8 & 7) * 45) % 360;
    if ((aa > 180 && (aa = 360 - aa), aa <= 22.5 + fi)) return a8 & 7;
  }
  return Math.round(a9 / 45) & 7;
}
var xs = class {
    constructor() {
      ((this.pts = new Int16Array((nt + _s * 2 + 4) * 2)),
        (this.n = 0),
        (this.tx = 0),
        (this.ty = 0),
        (this.exact = !1),
        (this.side = 0),
        (this.sideUx = 0),
        (this.sideUy = 0),
        (this.dist = null),
        (this.par = null),
        (this.seen = null),
        (this.heap = null),
        (this.chain = null),
        (this.stamp = 0),
        (this.bx = 0),
        (this.by = 0));
    }
    ["line"](a6, a7, a8, a9, aa, ab, ac) {
      let ad = this.pts,
        ae = a7,
        af = a8,
        ag = ab;
      ((ad[ag * 2] = ae), (ad[ag * 2 + 1] = af), ag++);
      let ah = Math.abs(a9 - a7),
        aj = Math.abs(aa - a8),
        ak = a9 > a7 ? 1 : -1,
        al = aa > a8 ? 1 : -1,
        am = ah - aj;
      ((this.bx = 0), (this.by = 0));
      let an = 0;
      for (; (ae !== a9 || af !== aa) && an < ac && ag * 2 < ad.length;) {
        let ao = am * 2,
          ap = ae,
          aq = af,
          ar = am;
        if (
          (ao > -aj && ((ar -= aj), (ap += ak)),
          ao < ah && ((ar += ah), (aq += al)),
          !a6.canStep(ae, af, ap, aq))
        ) {
          ((this.bx = ap - ae), (this.by = aq - af));
          break;
        }
        ((am = ar), (ae = ap), (af = aq), (ad[ag * 2] = ae), (ad[ag * 2 + 1] = af), ag++, an++);
      }
      return ((this.n = ag), ae === a9 && af === aa);
    }
    ["start"](a6, a7, a8, a9, aa, ab, ac) {
      let ad = a9 + ab * nt * 25,
        ae = aa + ac * nt * 25;
      return this.line(a6, a7, a8, Math.round(ad / 25), Math.round(ae / 25), 0, nt + 2) &&
        this.n >= 2
        ? ((this.exact = !0), (this.tx = ad), (this.ty = ae), this.n)
        : this.bend(a6, a7, a8, ab, ac);
    }
    ["bend"](a6, a7, a8, a9, aa) {
      ((this.exact = !1),
        this.detour(a6, a7, a8, a9, aa) || ((this.n = 1), (this.pts[0] = a7), (this.pts[1] = a8)));
      let ab = this.n - 1;
      return ((this.tx = this.pts[ab * 2] * 25), (this.ty = this.pts[ab * 2 + 1] * 25), this.n);
    }
    ["detour"](a6, a7, a8, a9, aa) {
      let ab = _s,
        ac = ab * 2 + 1,
        ad = ab * 10;
      (this.dist === null &&
        ((this.dist = new Int32Array(ac * ac)),
        (this.par = new Int16Array(ac * ac)),
        (this.seen = new Uint32Array(ac * ac)),
        (this.heap = new Int32Array(ac * ac * 8)),
        (this.chain = new Int16Array(ac * ac))),
        this.side !== 0 && this.sideUx * a9 + this.sideUy * aa < ai && (this.side = 0));
      let ae = this.dist,
        af = this.par,
        ag = this.seen,
        ah = this.heap;
      ((this.stamp = (this.stamp + 1) >>> 0), this.stamp === 0 && (ag.fill(0), (this.stamp = 1)));
      let aj = this.stamp,
        ak = ab * ac + ab;
      ((ae[ak] = 0), (af[ak] = -1), (ag[ak] = aj));
      let al = 0;
      ah[al++] = ak;
      let am = -1,
        an = 0,
        ao = 0,
        ap = 0,
        aq = this.side;
      for (; al > 0;) {
        let az = ah[0],
          aA = ah[--al];
        if (al > 0) {
          let aH = 0;
          for (;;) {
            let aI = aH * 2 + 1;
            if (aI >= al) break;
            let aJ = aI + 1 < al && ah[aI + 1] < ah[aI] ? aI + 1 : aI;
            if (ah[aJ] >= aA) break;
            ((ah[aH] = ah[aJ]), (aH = aJ));
          }
          ah[aH] = aA;
        }
        let aB = az & 1023,
          aC = az >> 10;
        if (aC !== ae[aB]) continue;
        let aD = (aB % ac) - ab,
          aE = (aB - (aB % ac)) / ac - ab;
        if (aC > 0) {
          let aK = aD * a9 + aE * aa,
            aL = aE * a9 - aD * aa,
            aM = aK - ni * Math.abs(aL);
          if (aK >= hi && aM >= oi && aK >= (ei * aC) / 10) {
            let aN = am < 0 || aM > an + 0.05;
            (!aN &&
              aM > an - 0.05 &&
              (aC !== ao
                ? (aN = aC < ao)
                : aq !== 0 && Math.sign(aL) !== Math.sign(ap)
                  ? (aN = Math.sign(aL) === aq)
                  : (aN = Math.abs(aL) < Math.abs(ap))),
              aN && ((am = aB), (an = aM), (ao = aC), (ap = aL)));
          }
        }
        let aF = a7 + aD,
          aG = a8 + aE;
        for (let aO = 0; aO < 8; aO++) {
          let aP = li[aO],
            aQ = ri[aO],
            aR = aD + aP,
            aS = aE + aQ,
            aT = aC + (aP !== 0 && aQ !== 0 ? 14 : 10);
          if (aT > ad || aR < -ab || aR > ab || aS < -ab || aS > ab) continue;
          let aU = (aS + ab) * ac + aR + ab;
          if ((ag[aU] === aj && ae[aU] <= aT) || !a6.canStep(aF, aG, aF + aP, aG + aQ)) continue;
          ((ag[aU] = aj), (ae[aU] = aT), (af[aU] = aB));
          let aV = aT * 1024 + aU,
            aW = al++;
          for (; aW > 0;) {
            let aX = (aW - 1) >> 1;
            if (ah[aX] <= aV) break;
            ((ah[aW] = ah[aX]), (aW = aX));
          }
          ah[aW] = aV;
        }
      }
      if (am < 0) return !1;
      Math.abs(ap) >= 1 && ((this.side = Math.sign(ap)), (this.sideUx = a9), (this.sideUy = aa));
      let ar = this.chain,
        au = 0;
      for (let aY = am; aY !== -1; aY = af[aY]) ar[au++] = aY;
      let av = a7,
        aw = a8,
        ax = 1;
      ((this.pts[0] = a7), (this.pts[1] = a8));
      let ay = au - 1;
      for (; ay > 0;) {
        let aZ = 0,
          b0 = 0,
          b1 = 0;
        for (; aZ < ay; aZ++) {
          let b2 = ar[aZ];
          if (
            ((b0 = a7 + (b2 % ac) - ab),
            (b1 = a8 + (b2 - (b2 % ac)) / ac - ab),
            aZ === ay - 1 || this.clear(a6, av, aw, b0, b1))
          )
            break;
        }
        (this.line(a6, av, aw, b0, b1, ax - 1, ac * 2),
          (ax = this.n),
          (av = b0),
          (aw = b1),
          (ay = aZ));
      }
      return ((this.n = ax), ax >= 2);
    }
    ["clear"](a6, a7, a8, a9, aa) {
      let ab = a7,
        ac = a8,
        ad = Math.abs(a9 - a7),
        ae = Math.abs(aa - a8),
        af = a9 > a7 ? 1 : -1,
        ag = aa > a8 ? 1 : -1,
        ah = ad - ae;
      for (; ab !== a9 || ac !== aa;) {
        let aj = ah * 2,
          ak = ab,
          al = ac;
        if (
          (aj > -ae && ((ah -= ae), (ak += af)),
          aj < ad && ((ah += ad), (al += ag)),
          !a6.canStep(ab, ac, ak, al))
        )
          return !1;
        ((ab = ak), (ac = al));
      }
      return !0;
    }
    ["extend"](a6, a7, a8, a9, aa) {
      if (!this.exact) return this.start(a6, a7, a8, a7 * 25, a8 * 25, a9, aa);
      let ab = this.tx + a9 * Rt * 25,
        ac = this.ty + aa * Rt * 25;
      return this.line(a6, a7, a8, Math.round(ab / 25), Math.round(ac / 25), 0, Rt + 2) &&
        this.n >= 2
        ? ((this.tx = ab), (this.ty = ac), this.n)
        : this.bend(a6, a7, a8, a9, aa);
    }
    ["take"]() {
      return this.pts.slice(0, this.n * 2);
    }
  },
  ci = 50,
  Pt = 32,
  ui = 0.55 * 25;
function pi(a6, a7, a8, a9, aa, ab) {
  let ac = aa - a8,
    ad = ab - a9,
    ae = ac * ac + ad * ad,
    af = ae > 0 ? ((a6 - a8) * ac + (a7 - a9) * ad) / ae : 0;
  return ((af = af < 0 ? 0 : af > 1 ? 1 : af), Math.hypot(a6 - a8 - ac * af, a7 - a9 - ad * af));
}
var ot = class {
  constructor() {
    ((this.on = !1),
      (this.stepping = !1),
      (this.path = null),
      (this.lx = 0),
      (this.ly = 0),
      (this.sx = 0),
      (this.sy = 0),
      (this.vx = 0),
      (this.vy = 0),
      (this.x0 = 0),
      (this.y0 = 0),
      (this.x1 = 0),
      (this.y1 = 0),
      (this.total = 0),
      (this.dir = 0),
      (this.wp = new Float64Array(Pt * 2)),
      (this.wl = new Float64Array(Pt)),
      (this.wn = 0),
      (this.wi = 0));
  }
};
function gt(a6, a7, a8) {
  let a9 = a6.path;
  if (a9 === null) return 0;
  let aa = 0;
  for (let ab = a6.pi; ab * 2 < a9.length; ab++) {
    let ac = a9[ab * 2] * 25,
      ad = a9[ab * 2 + 1] * 25;
    ((aa += Math.hypot(ac - a7, ad - a8)), (a7 = ac), (a8 = ad));
  }
  return aa;
}
function bs(a6, a7, a8, a9, aa, ab = !1) {
  (a7.stepping
    ? ((a7.lx = a6.px), (a7.ly = a6.py), aa || ((a7.vx = a6.px), (a7.vy = a6.py)))
    : aa
      ? ((a7.vx = a6.px), (a7.vy = a6.py))
      : ((a7.lx = a7.vx = a6.px), (a7.ly = a7.vy = a6.py)),
    (a7.path = a6.path),
    (a7.x0 = a7.vx),
    (a7.y0 = a7.vy),
    (a7.x1 = a8),
    (a7.y1 = a9),
    (a7.total = a7.stepping && aa ? gt(a6, a7.sx, a7.sy) : gt(a6, a7.lx, a7.ly)),
    (a7.on = a6.path !== null && a7.total > 0),
    (a7.wn = 0),
    (a7.wi = 0),
    ab && a7.on && di(a6, a7));
}
function di(a6, a7) {
  let a8 = a6.path,
    a9 = a7.wp,
    aa = a8.length / 2 - 1,
    ab = 1;
  ((a9[0] = a7.x0), (a9[1] = a7.y0));
  let ac = a7.x0,
    ad = a7.y0,
    ae = a6.pi;
  for (let ag = a6.pi + 1; ag <= aa && ab < Pt - 1; ag++) {
    let ah = ag === aa ? a7.x1 : a8[ag * 2] * 25,
      aj = ag === aa ? a7.y1 : a8[ag * 2 + 1] * 25,
      ak = !0;
    for (let al = ae; al < ag; al++)
      if (pi(a8[al * 2] * 25, a8[al * 2 + 1] * 25, ac, ad, ah, aj) > ui) {
        ak = !1;
        break;
      }
    ak ||
      ((ac = a8[(ag - 1) * 2] * 25),
      (ad = a8[(ag - 1) * 2 + 1] * 25),
      (a9[ab * 2] = ac),
      (a9[ab * 2 + 1] = ad),
      ab++,
      (ae = ag));
  }
  ((a9[ab * 2] = a7.x1), (a9[ab * 2 + 1] = a7.y1), ab++);
  let af = a7.wl;
  af[0] = 0;
  for (let am = 1; am < ab; am++)
    af[am] = af[am - 1] + Math.hypot(a9[am * 2] - a9[am * 2 - 2], a9[am * 2 + 1] - a9[am * 2 - 1]);
  ab <= 2 ||
    !(af[ab - 1] > 0) ||
    ((a7.wn = ab), (a7.wi = 0), (a7.dir = K(a9[2] - a9[0], a9[3] - a9[1], a7.dir)));
}
function As(a6, a7, a8) {
  if (a6.path !== a7.path) {
    ((a7.on = !1), a6.stepPath(a8));
    return;
  }
  ((a7.vx = a6.px),
    (a7.vy = a6.py),
    (a6.px = a7.sx = a7.lx),
    (a6.py = a7.sy = a7.ly),
    (a7.stepping = !0));
  try {
    let ad = a6.speed * a8,
      ae = a6.path;
    if ((a6.stepPath(a8), a6.path !== ae && a6.path !== null && a7.on && a7.path === a6.path)) {
      let af = ad - Math.hypot(a6.px - a7.sx, a6.py - a7.sy);
      af > 0.01 && a6.speed > 0 && a6.stepPath(af / a6.speed);
    }
  } finally {
    a7.stepping = !1;
  }
  if (!a7.on) {
    a6.path !== null && ((a6.px = a7.vx), (a6.py = a7.vy));
    return;
  }
  if (a6.path === null) {
    a7.on = !1;
    return;
  }
  ((a7.lx = a6.px), (a7.ly = a6.py));
  let a9 = a7.total > 0 ? Math.min(1, Math.max(0, 1 - gt(a6, a7.lx, a7.ly) / a7.total)) : 1,
    aa,
    ab;
  if (a7.wn > 0) {
    let ag = a7.wp,
      ah = a7.wl,
      aj = a9 * ah[a7.wn - 1],
      ak = a7.wi;
    for (; ak < a7.wn - 2 && ah[ak + 1] < aj;) ak++;
    ak !== a7.wi &&
      ((a7.wi = ak),
      (a7.dir = K(ag[ak * 2 + 2] - ag[ak * 2], ag[ak * 2 + 3] - ag[ak * 2 + 1], a7.dir)));
    let al = ah[ak + 1] - ah[ak],
      am = al > 0 ? Math.min(1, Math.max(0, (aj - ah[ak]) / al)) : 1;
    ((aa = ag[ak * 2] + (ag[ak * 2 + 2] - ag[ak * 2]) * am),
      (ab = ag[ak * 2 + 1] + (ag[ak * 2 + 3] - ag[ak * 2 + 1]) * am));
  } else ((aa = a7.x0 + (a7.x1 - a7.x0) * a9), (ab = a7.y0 + (a7.y1 - a7.y0) * a9));
  let ac = ci;
  if (aa - a7.lx > ac || a7.lx - aa > ac || ab - a7.ly > ac || a7.ly - ab > ac) {
    a7.on = !1;
    return;
  }
  ((a7.vx = aa), (a7.vy = ab), (a6.px = aa), (a6.py = ab), (a6.dir = a7.dir));
}
var ks = new WeakMap();
function ws(a6, a7) {
  if (typeof Image != "function" || !a6 || typeof a6.createTexture != "function") return null;
  let a8 = ks.get(a6);
  a8 ||
    ((a8 = new Map()),
    ks.set(a6, a8),
    typeof a6.onRestored == "function" && a6.onRestored(() => a8.clear()));
  let a9 = a8.get(a7);
  if (!a9) {
    ((a9 = { state: 0, tex: null }), a8.set(a7, a9));
    let aa = a9,
      ab = new Image();
    ((ab.onload = () => {
      try {
        ((aa.tex = a6.createTexture(ab, { premultiplied: !1 })), (aa.state = 1));
      } catch {
        aa.state = 2;
      }
    }),
      (ab.onerror = () => {
        aa.state = 2;
      }),
      (ab.src = a7));
  }
  return a9.state === 1 ? a9.tex : null;
}
var yi = 300,
  Ms = 75,
  mi = 1.6,
  _i = 3000,
  lt = 60,
  rt = 3,
  xi = 2,
  bi = 0,
  Ai = 0.4,
  ki = 16711680,
  wi = 500,
  Mi = 6,
  Ti = 4,
  Ts = 3,
  at = 350,
  Es = 280,
  Ei = Math.cos(Math.PI / 4),
  Ss = 100,
  Rs = 300,
  Si = 2,
  Ri = 3,
  Pi = 4,
  Ps = 5,
  gi = 10,
  Di = 17,
  Bi = 26,
  Ii = 25,
  Oi = 7;
function gs(a6, a7) {
  return s(a6) || a7 === h;
}
function Ds(a6, a7) {
  return Math.floor(Math.random() * (a7 - a6 + 1)) + a6;
}
var vi = 14,
  Li = "effect",
  Ni = "eid2501",
  Fi = 100,
  Dt = 15,
  It = new Set();
function Te(a6) {
  for (let a7 of a6) It.add(a7);
}
function Bs(a6, a7) {
  let a8 = Math.min(Math.max(a6, 0), 1);
  return Math.min(1, 2 * (a7 === 0 ? 1 - a8 : a8));
}
var Yi = 17,
  Is = 8000,
  O = 2,
  Os = 2,
  vs = 0,
  Ls = 0.3,
  j = 20,
  Bt = 900,
  Ui = { [a2]: N, [a3]: R },
  Hi = P,
  Ns = [],
  Ci = d(),
  ft = class {
    constructor(a6) {
      ((this.type = a6),
        (this.res = null),
        (this.key = ""),
        (this.owned = !1),
        (this.want = ""),
        (this.name = ""),
        (this.time = 100),
        (this.frames = 0),
        (this.frame = 0),
        (this.frameAt = 0),
        (this.seenReady = !1),
        (this.oy = 0));
    }
  },
  Fs = class {
    constructor(a6, a7) {
      ((this.id = a6),
        (this.kind = a7),
        (this.name = ""),
        (this.cfgId = 0),
        (this.level = 1),
        (this.hp = 1),
        (this.maxHp = 1),
        (this.dead = !1),
        (this.isSelf = !1),
        (this.tx = 0),
        (this.ty = 0),
        (this.px = 0),
        (this.py = 0),
        (this.dir = 0),
        (this.path = null),
        (this.pi = 0),
        (this.speed = 160),
        (this.baseSpeed = 160),
        (this.onTile = null),
        (this.onArrive = null),
        (this.glide = null),
        (this.status = f),
        (this.once = !1),
        (this.store = null),
        (this.sleeping = !1),
        (this.sleepFile = ""),
        (this.culled = !1),
        (this.keep = !1),
        (this.bodyPart = new ft(o)),
        (this.slots = null),
        (this.composite = !1),
        (this.composeDirty = !1),
        (this.onMount = !1),
        (this.riding = !1),
        (this.sitting = !1),
        (this.sitBroken = !1),
        (this.jumping = !1),
        (this.jumpWear = t),
        (this.lift = 0),
        (this.preMount = null),
        (this.preBody = null),
        (this.preMountId = 0),
        (this.preBodyOf = null),
        (this.preRideFile = ""),
        (this.preJump = null),
        (this.canRide = !1),
        (this.blank = null),
        (this._body = null),
        (this.clothesId = 0),
        (this.clothesRes = null),
        (this.clothesOn = !1),
        (this._cikeBody = 0),
        (this._look = Ns),
        (this.scale = 1),
        (this.animNow = 0),
        (this.headY = 96),
        (this.headTarget = 96),
        (this.headKnown = !1),
        (this.headDirty = !0),
        (this.headDir = -1),
        (this.bodyW = 50),
        (this.alpha = 1),
        (this.removeAt = 0),
        (this.corpseMs = 0),
        (this.hpShownUntil = a7 === a3 ? 0 : 1 / 0),
        (this.barFrom = 1),
        (this.barTo = 1),
        (this.barAt = 0),
        (this.sayText = ""),
        (this.sayAt = 0),
        (this.sayParts = null),
        (this.sayStyle = null),
        (this.sayMs = Is),
        (this.sayBack = !0),
        (this.kneelUntil = 0),
        (this.kneelDir = -1),
        (this.noPick = !1),
        (this.noBar = !1),
        (this.mobType = 0),
        (this.pixelHit = !1),
        (this.gm = !1),
        (this.device = 0),
        (this.realm = 0),
        (this.langba = 0),
        (this.shownName = ""),
        (this.shownFrom = ""),
        (this.shownLevel = -1),
        (this.shownFlags = -1),
        (this.barY = 0),
        (this.nameY = 0),
        (this.nameTop = 0),
        (this.headTop = 0),
        (this.kbAt = 0),
        (this.kbX0 = 0),
        (this.kbY0 = 0),
        (this.kbX1 = 0),
        (this.kbY1 = 0),
        (this.kbOff = 0),
        (this.kbH = 0),
        (this.slAt = 0),
        (this.slMs = 0),
        (this.slX0 = 0),
        (this.slY0 = 0),
        (this.slX1 = 0),
        (this.slY1 = 0),
        (this.talk = ""),
        (this.title = ""),
        (this.nameStyle = null));
    }
    get ["moving"]() {
      return this.path !== null;
    }
    get ["body"]() {
      return this._body;
    }
    set ["body"](a6) {
      (a6 && this.pixelHit && (a6.keepAlpha = !0),
        a6 !== this._body && ((this._body = a6), (this.composeDirty = !0), (this.headKnown = !1)));
    }
    get ["look"]() {
      return this._look;
    }
    set ["look"](a6) {
      ((this._look = a6 || Ns), (this.sitBroken = !1), (this.composeDirty = !0));
    }
    get ["cikeBody"]() {
      return this._cikeBody;
    }
    set ["cikeBody"](a6) {
      let a7 = a6 > 0 ? a6 | 0 : 0;
      a7 !== this._cikeBody && ((this._cikeBody = a7), (this.composeDirty = !0));
    }
    get ["cike"]() {
      return this._cikeBody > 0;
    }
    get ["frame"]() {
      return this.bodyPart.frame;
    }
    ["attach"](a6) {
      this.store !== a6 &&
        (this.blank !== null && (this.store.release(this.blank), (this.blank = null)),
        this.dropClothes(),
        (this.store = a6),
        (this.composeDirty = !0));
    }
    ["dispose"]() {
      let a6 = this.slots;
      if (a6 !== null) {
        for (let a7 = 0; a7 < q; a7++) a6[a7] !== null && this.dropPart(a6[a7]);
      }
      (this.dropPart(this.bodyPart),
        this.dropPreload(),
        this.dropClothes(),
        this.blank !== null && (this.store.release(this.blank), (this.blank = null)),
        (this.composite = !1),
        (this.riding = !1),
        (this.composeDirty = !0));
    }
    ["setTile"](a6, a7) {
      ((this.slAt = 0),
        (this.tx = a6),
        (this.ty = a7),
        (this.px = a6 * 25),
        (this.py = a7 * 25),
        (this.path = null),
        (this.pi = 0),
        this.status === h && this.setStatus(f, 0));
    }
    ["walk"](a6, a7, a8) {
      if (a6.length < 4) return;
      (this.glide !== null && (this.glide.on = !1),
        (this.slAt = 0),
        (this.baseSpeed = a7),
        (this.speed = a7));
      let a9 = 1;
      if (a8) {
        let aa = -1;
        for (let ab = 0; ab * 2 < a6.length; ab++)
          if (a6[ab * 2] === this.tx && a6[ab * 2 + 1] === this.ty) {
            aa = ab;
            break;
          }
        if (aa >= 0) a9 = aa + 1;
        else {
          let ac = a6[0] * 25 - this.px,
            ad = a6[1] * 25 - this.py,
            ae = Math.hypot(ac, ad);
          ae > yi
            ? ((this.px = a6[0] * 25), (this.py = a6[1] * 25), (this.tx = a6[0]), (this.ty = a6[1]))
            : ae > Ms && (this.speed = a7 * mi);
        }
        if (
          a9 * 2 >= a6.length &&
          ((a9 = a6.length / 2 - 1), this.px === a6[a9 * 2] * 25 && this.py === a6[a9 * 2 + 1] * 25)
        ) {
          this.stop();
          return;
        }
      } else
        this.path !== null &&
          this.pi * 2 < this.path.length &&
          this.path[this.pi * 2] === a6[0] &&
          this.path[this.pi * 2 + 1] === a6[1] &&
          (this.px !== a6[0] * 25 || this.py !== a6[1] * 25) &&
          (a9 = 0);
      if (
        ((this.path = a6),
        (this.pi = a9),
        this.sitting && ((this.sitBroken = !0), (this.composeDirty = !0)),
        !this.dead && this.status !== h && !this.once && this.setStatus(h, 0),
        a8 && this.kind === a2 && !this.isSelf)
      ) {
        let af = this.glide || (this.glide = new ot()),
          ag = a6[a6.length - 2] * 25,
          ah = a6[a6.length - 1] * 25;
        ((af.dir = K(ag - this.px, ah - this.py, this.dir)), bs(this, af, ag, ah, !1, !0));
      }
    }
    ["stop"]() {
      ((this.path = null),
        (this.pi = 0),
        (this.px = this.tx * 25),
        (this.py = this.ty * 25),
        this.status === h && this.setStatus(f, 0));
    }
    ["stopAt"](a6, a7, a8) {
      if (this.path) {
        for (let aa = this.pi; aa * 2 < this.path.length; aa++)
          if (this.path[aa * 2] === a6 && this.path[aa * 2 + 1] === a7) {
            ((this.path = this.path.slice(0, (aa + 1) * 2)), (this.finalDir = a8));
            return;
          }
      }
      let a9 = Math.hypot(a6 * 25 - this.px, a7 * 25 - this.py);
      if (a9 > 1 && a9 <= Ms) {
        ((this.path = new Int16Array([this.tx, this.ty, a6, a7])),
          (this.pi = 1),
          (this.finalDir = a8));
        return;
      }
      (this.setTile(a6, a7), a8 < 8 && (this.dir = a8));
    }
    ["setStatus"](a6, a7, a8 = !1) {
      if (
        ((this.status = a6),
        (this.once = a8),
        (this.headDirty = !0),
        this.resolvePart(this.bodyPart, a7, !0),
        this.composite)
      ) {
        let a9 = this.slots;
        for (let aa = 0; aa < q; aa++) {
          let ab = a9[aa];
          ab !== null && ab.res !== null && aa !== o && this.resolvePart(ab, a7, !0);
        }
      }
    }
    ["startJump"](a6, a7) {
      ((this.path = null),
        (this.pi = 0),
        (this.jumping = !0),
        (this.jumpWear = a6 ? v : u),
        this.sitting && (this.sitBroken = !0),
        this.recompose(a7),
        this.dead || this.setStatus(m, a7));
    }
    ["endJump"](a6) {
      this.jumping &&
        ((this.jumping = !1),
        (this.jumpWear = t),
        (this.lift = 0),
        this.recompose(a6),
        !this.dead && this.status === m && this.setStatus(this.path ? h : f, a6));
    }
    ["face"](a6, a7) {
      (a6 !== this.tx || a7 !== this.ty) && (this.dir = G(a6 - this.tx, a7 - this.ty));
    }
    ["die"](a6, a7, a8 = !1) {
      ((this.dead = !0),
        (this.hp = 0),
        (this.path = null),
        (this.composeDirty = !0),
        this.setStatus(i, a6, !1),
        (this.removeAt = a7 ? a6 + (this.corpseMs > 0 ? this.corpseMs : _i) : 0),
        a8 && this.knockBack(a6, Math.random() * Math.PI * 2, Ds(Ss, Rs), Ds(Ss, Rs)));
    }
    ["knockBack"](a6, a7, a8, a9) {
      let aa = Math.cos(a7);
      ((this.path = null),
        (this.pi = 0),
        (this.kbAt = a6 > 0 ? a6 : 1),
        (this.kbX0 = this.px),
        (this.kbY0 = this.py),
        (this.kbX1 = this.px + a8 * aa),
        (this.kbY1 = this.py + a8 * Math.sin(a7) * Ei),
        (this.kbOff = (a8 / 10) * aa),
        (this.kbH = a9));
    }
    ["stepKnockBack"](a6) {
      let a7 = a6 - this.kbAt,
        a8 = this.kbX1 + this.kbOff,
        a9 = this.kbY1 - this.kbH / 10;
      if (a7 < at) {
        let aa = a7 / at - 1,
          ab = Math.sqrt(1 - aa * aa);
        ((this.px = this.kbX0 + (a8 - this.kbX0) * ab),
          (this.py = this.kbY0 + (a9 - this.kbY0) * ab));
        let ac = a8 !== this.kbX0 ? ab * ab : ab;
        this.lift = this.py - (this.kbY0 + (this.kbY1 - this.kbH - this.kbY0) * ac);
      } else {
        if (a7 < at + Es) {
          let ad = (a7 - at) / Es,
            ae = 1 - Math.sqrt(1 - ad * ad);
          ((this.px = a8 + (this.kbX1 - a8) * ae),
            (this.py = a9 + (this.kbY1 - a9) * ae),
            (this.lift = this.py - (this.kbY1 - this.kbH + this.kbH * ae)));
        } else ((this.px = this.kbX1), (this.py = this.kbY1), (this.lift = 0), (this.kbAt = 0));
      }
    }
    ["slideTo"](a6, a7, a8, a9) {
      ((this.path = null),
        (this.pi = 0),
        this.glide !== null && (this.glide.on = !1),
        (this.tx = a6),
        (this.ty = a7));
      let aa = a6 * 25,
        ab = a7 * 25,
        ac = Math.hypot(aa - this.px, ab - this.py);
      if ((this.status === h && this.setStatus(f, a9), ac < 1 || !(a8 > 0))) {
        ((this.px = aa), (this.py = ab), (this.slAt = 0));
        return;
      }
      ((this.slAt = a9 > 0 ? a9 : 1),
        (this.slMs = (ac / a8) * 1000),
        (this.slX0 = this.px),
        (this.slY0 = this.py),
        (this.slX1 = aa),
        (this.slY1 = ab));
    }
    ["stepSlide"](a6) {
      let a7 = Math.min(1, (a6 - this.slAt) / this.slMs),
        a8 = a7 >= 1 ? 1 : 1 - Math.pow(2, -10 * a7);
      ((this.px = this.slX0 + (this.slX1 - this.slX0) * a8),
        (this.py = this.slY0 + (this.slY1 - this.slY0) * a8),
        a7 >= 1 && (this.slAt = 0));
    }
    ["revive"](a6, a7, a8, a9) {
      ((this.dead = !1),
        (this.hp = a8),
        (this.alpha = 1),
        (this.removeAt = 0),
        (this.corpseMs = 0),
        (this.kbAt = 0),
        (this.lift = 0),
        (this.composeDirty = !0),
        this.setTile(a6, a7),
        this.setStatus(f, a9));
    }
    ["update"](a6, a7) {
      (this.kbAt > 0
        ? this.stepKnockBack(a6)
        : this.slAt > 0
          ? this.stepSlide(a6)
          : this.path && this.stepWalk(a7),
        this.preMount !== null && !this.canRide && this.rideReady() && (this.composeDirty = !0),
        this.clothesRes !== null &&
          !this.clothesOn &&
          this.clothesRes.ready &&
          (this.composeDirty = !0));
      let a8 = this.preJump;
      (a8 !== null &&
        a8.ready &&
        this.jumping &&
        !this.dead &&
        this.canRide &&
        this.bodyPart.key !== "" &&
        this.bodyPart.res !== a8 &&
        (this.composeDirty = !0),
        this.composeDirty && this.recompose(a6));
      let a9 = this.curBody();
      if (
        (a9 !== null && a9.ready
          ? this.blank !== null && (this.store.release(this.blank), (this.blank = null))
          : this.blank === null &&
            this.store !== null &&
            (this.blank = this.store.acquire(Li, Ni, Fi)),
        this.kneelUntil > 0 &&
          a6 >= this.kneelUntil &&
          ((this.kneelUntil = 0),
          this.kneelDir >= 0 && this.path === null && (this.dir = this.kneelDir),
          (this.kneelDir = -1)),
        this.sitting || this.kneelUntil > 0
          ? this.status === f && this.path === null && this.setStatus(l, a6)
          : this.status === l && this.setStatus(this.path ? h : f, a6),
        this.stepAnimation(a6),
        (this.headDirty || this.dir !== this.headDir) && this.measureHead(),
        this.headY !== this.headTarget)
      ) {
        let aa = this.headTarget - this.headY;
        this.headY = Math.abs(aa) < 0.5 ? this.headTarget : this.headY + aa * Math.min(1, a7 * vi);
      }
    }
    ["stepWalk"](a6) {
      let a7 = this.glide;
      a7 !== null && a7.on ? As(this, a7, a6) : this.stepPath(a6);
    }
    ["walkFacing"](a6, a7, a8) {
      let a9 = G(a7, a8),
        aa = this.dir,
        ab = (this.pi + 1) * 2;
      return a9 === aa || ab >= a6.length || (((a9 - aa) & 7) !== 1 && ((aa - a9) & 7) !== 1)
        ? a9
        : K((a6[ab] - this.tx) * 25, (a6[ab + 1] - this.ty) * 25, aa) === aa
          ? aa
          : a9;
    }
    ["stepPath"](a6) {
      let a7 = this.path,
        a8 = this.speed * a6,
        a9 = 0;
      for (; a8 > 0 && this.pi * 2 < a7.length;) {
        let aa = a7[this.pi * 2],
          ab = a7[this.pi * 2 + 1],
          ac = aa * 25 - this.px,
          ad = ab * 25 - this.py,
          ae = Math.hypot(ac, ad);
        if (
          (ae > 0.01 &&
            (this.dir = this.kind === a2 && !this.isSelf ? this.walkFacing(a7, ac, ad) : G(ac, ad)),
          ae > a8)
        ) {
          ((this.px += (ac / ae) * a8), (this.py += (ad / ae) * a8));
          break;
        }
        if (
          ((a8 -= ae),
          (this.px = aa * 25),
          (this.py = ab * 25),
          (this.tx = aa),
          (this.ty = ab),
          this.pi++,
          this.speed !== this.baseSpeed && (this.speed = this.baseSpeed),
          this.onTile && (this.onTile(this), this.path !== a7))
        ) {
          if (this.path === null || this.px !== aa * 25 || this.py !== ab * 25 || ++a9 > 4) return;
          a7 = this.path;
        }
      }
      this.pi * 2 >= a7.length &&
        ((this.path = null),
        (this.pi = 0),
        this.finalDir !== void 0 && this.finalDir < 8 && (this.dir = this.finalDir),
        (this.finalDir = void 0),
        this.status === h && this.setStatus(f, 0),
        this.onArrive && this.onArrive(this));
    }
    ["rideReady"]() {
      let a6 = this.preMount,
        a7 = this.preBody;
      return a6 !== null && a6.ready && (a7 === null || a7.ready || a7.failed);
    }
    ["curBody"]() {
      return this.clothesOn ? this.clothesRes : this._body;
    }
    ["dropClothes"]() {
      (this.clothesRes !== null && this.store !== null && this.store.release(this.clothesRes),
        (this.clothesRes = null),
        (this.clothesId = 0),
        (this.clothesOn = !1));
    }
    ["dropPreload"]() {
      let a6 = this.store;
      (a6 !== null &&
        (this.preMount !== null && a6.release(this.preMount),
        this.preBody !== null && a6.release(this.preBody),
        this.preJump !== null && a6.release(this.preJump)),
        (this.preMount = null),
        (this.preBody = null),
        (this.preJump = null),
        (this.preMountId = 0),
        (this.preBodyOf = null),
        (this.preRideFile = ""),
        (this.canRide = !1));
    }
    ["dropPart"](a6) {
      (a6.owned && a6.res !== null && this.store !== null && this.store.release(a6.res),
        (a6.res = null),
        (a6.owned = !1),
        (a6.key = ""),
        (a6.want = ""),
        (a6.name = ""),
        (a6.frames = 0),
        (a6.seenReady = !1));
    }
    ["setPartRes"](a6, a7, a8) {
      let a9 = a6.type === o ? this.curBody() : null;
      if (!(a6.key === a7 && (a7 !== "" || a6.res === a9))) {
        if ((this.dropPart(a6), a7 === "")) a6.res = a9;
        else {
          if (a8 !== null) ((a6.res = a8), (a6.key = a7));
          else {
            let aa = a7.indexOf("/");
            ((a6.res = this.store.acquire(
              a7.slice(0, aa),
              a7.slice(aa + 1),
              this.isSelf ? Bt : Dt,
            )),
              this.pixelHit && a6.res && (a6.res.keepAlpha = !0),
              (a6.owned = !0),
              (a6.key = a7));
          }
        }
      }
    }
    ["recompose"](a6) {
      ((this.composeDirty = !1), (this.headDirty = !0));
      let a7 = this.store,
        a8 = this._cikeBody,
        a9 = a7 === null || a8 > 0 ? 0 : F(this._look);
      (a9 !== this.clothesId &&
        (this.dropClothes(),
        a9 > 0 &&
          ((this.clothesRes = a7.acquire("clothes", "mid" + a9, this.isSelf ? Bt : Dt)),
          this.pixelHit && this.clothesRes && (this.clothesRes.keepAlpha = !0),
          (this.clothesId = a9))),
        (this.clothesOn = this.clothesRes !== null && this.clothesRes.ready));
      let aa = this.curBody(),
        ab = aa !== null ? aa.file : "",
        ac = this._look,
        ad = e(ac, ab, this.dead, !1, !this.sitBroken, Ci, this.jumpWear, a8);
      if (((this.onMount = ad.onMount), (this.sitting = ad.sitting), a7 === null)) {
        ((this.riding = !1),
          this.setPartRes(this.bodyPart, "", null),
          this.resolvePart(this.bodyPart, a6, !1));
        return;
      }
      let ae = a8 > 0 ? "mid" + a8 : ab;
      if (
        (ad.mount !== this.preMountId || aa !== this.preBodyOf || ae !== this.preRideFile) &&
        (this.dropPreload(), ad.mount > 0)
      ) {
        let ak = this.isSelf ? Bt : Dt,
          al = E(ae);
        ((this.preRideFile = ae),
          (this.preMount = a7.acquire("clothes", "mid" + ad.mount, ak)),
          this.preMount && (this.preMount.keepAlpha = !0),
          (this.preBody = al ? a7.acquire("clothes", al, ak) : null),
          (this.preJump = a8 > 0 ? a7.acquire("clothes", ae, ak) : null),
          (this.preMountId = ad.mount),
          (this.preBodyOf = aa));
      }
      ((this.canRide = this.rideReady()),
        this.canRide &&
          (e(ac, ae, this.dead, !0, !this.sitBroken, ad, this.jumpWear, a8),
          (this.preBody === null || this.preBody.failed) && (ad.files[o] = "")));
      let af = this.preBody;
      if (a8 > 0 && ad.files[o] === "clothes/" + ae) {
        let am = this.preJump;
        am !== null && am.ready ? (af = am) : (ad.files[o] = "clothes/" + E(ae));
      }
      this.riding = ad.riding;
      let ag = ad.files,
        ah = !1;
      for (let an = 0; an < q; an++)
        if (an !== o && ag[an] !== "") {
          ah = !0;
          break;
        }
      (ah &&
        this.slots === null &&
        ((this.slots = new Array(q).fill(null)), (this.slots[o] = this.bodyPart)),
        (this.composite = ah),
        a8 > 0 && ag[o] === ""
          ? this.dropPart(this.bodyPart)
          : this.setPartRes(this.bodyPart, ag[o], af),
        this.resolvePart(this.bodyPart, a6, !1));
      let aj = this.slots;
      if (aj !== null)
        for (let ao = 0; ao < q; ao++) {
          if (ao === o) continue;
          let ap = aj[ao];
          if (ag[ao] === "") {
            ap !== null && this.dropPart(ap);
            continue;
          }
          (ap === null && (ap = aj[ao] = new ft(ao)),
            this.setPartRes(ap, ag[ao], ao === n ? this.preMount : null),
            (ap.oy = B(ao, ad.onMount)),
            this.resolvePart(ap, a6, !1));
        }
    }
    ["resolvePart"](a6, a7, a8) {
      let a9 = a6.res,
        aa = x(a6.type, this.status),
        ab = aa !== a6.want,
        ac = a6.name === "";
      ((a6.want = aa), (a6.seenReady = a9 !== null && a9.ready));
      let ad = "",
        ae;
      if (a6.seenReady) {
        if (((ae = a9.status(aa)), ae)) ad = aa;
        else {
          let ah = y(a6.type, aa, this._cikeBody > 0 && this.jumping);
          ((ae = ah ? a9.status(ah) : void 0), ae && (ad = ah));
        }
      }
      if (ad === "") {
        ((a6.name = ""), (a6.frames = 0), a8 && ((a6.frame = 0), (a6.frameAt = a7)));
        return;
      }
      ((this.headDirty = !0),
        (a6.name = ad),
        (a6.time = Math.max(ae.time, 16)),
        (a6.frames = ae.frames));
      let af = this.bodyPart,
        ag = gs(aa, ad);
      ((a8 ? ab || !ag : ab || ac) &&
        (!a8 && a6 !== af && af.name !== "" && af.frames === a6.frames && af.time === a6.time
          ? ((a6.frame = af.frame), (a6.frameAt = af.frameAt))
          : ((a6.frame = 0), (a6.frameAt = a7))),
        a6.frame >= a6.frames && (a6.frame = ag ? 0 : a6.frames - 1));
    }
    ["stepPart"](a6, a7) {
      let a8 = a6.res;
      if (
        a8 === null ||
        (a8.ready !== a6.seenReady && this.resolvePart(a6, a7, !1), a6.frames === 0)
      )
        return !1;
      a6.frameAt === 0 && (a6.frameAt = a7);
      let a9 = a6.time;
      if (a7 - a6.frameAt < a9) return !1;
      let aa = gs(a6.want, a6.name);
      do
        if (((a6.frameAt += a9), a6.frame++, a6.frame >= a6.frames)) {
          if (!aa) return ((a6.frame = a6.frames - 1), (a6.frameAt = a7), !0);
          a6.frame = 0;
        }
      while (a7 - a6.frameAt >= a9);
      return !1;
    }
    ["stepAnimation"](a6) {
      this.animNow = a6;
      let a7 = this.stepPart(this.bodyPart, a6);
      if (this.composite) {
        let a8 = this.slots;
        for (let a9 = 0; a9 < q; a9++) {
          let aa = a8[a9];
          aa !== null && a9 !== o && this.stepPart(aa, a6);
        }
      }
      a7 &&
        this.status !== i &&
        !(this.jumping && this.status === m) &&
        this.setStatus(this.path ? h : f, a6);
    }
    ["measureHead"]() {
      ((this.headDirty = !1), (this.headDir = this.dir));
      let a6 = 0,
        a7 = !1,
        a8 = this.composite ? this.slots : null;
      for (let a9 = 0; a9 < q; a9++) {
        let aa = a8 !== null ? a8[a9] : a9 === o ? this.bodyPart : null;
        if (aa === null || aa.name === "" || w(a9)) continue;
        let ab = aa.res,
          ac = s(aa.want) || ab.frame(f, this.viewDir(), 0) === null ? aa.name : f,
          ad = A(a9, ac, this.viewDir());
        for (let ae = 0; ae < 16; ae++) {
          let af = ab.frame(ac, ad, ae);
          if (
            af === null ||
            (af.ty - aa.oy > a6 && (a6 = af.ty - aa.oy),
            a9 === o && (this.bodyW = af.w * this.scale),
            (a7 = !0),
            ae + 1 >= aa.frames && ac === aa.name)
          )
            break;
        }
      }
      a7 &&
        ((a6 *= this.scale),
        (this.headTarget = a6),
        this.headKnown || ((this.headY = a6), (this.headKnown = !0)));
    }
    ["viewDir"]() {
      return this.kind === a4 && this.mobType === Ps ? 0 : this.dir;
    }
    ["partFrame"](a6) {
      return a6.name === ""
        ? null
        : a6.res.frame(a6.name, A(a6.type, a6.name, this.viewDir()), a6.frame);
    }
    ["currentFrame"]() {
      let a6 = this.bodyPart,
        a7 = a6.res;
      return a7 === null || !a7.ready
        ? null
        : this.partFrame(a6) || a7.frame(f, this.viewDir(), 0) || a7.frame(f, 0, 0);
    }
    ["draw"](a6, a7, a8) {
      let a9 = Math.round(this.px),
        aa = Math.round(this.py),
        ab = aa - Math.round(this.lift),
        ac = this.alpha * (a8 ? 0.5 : 1);
      if (a7 && a7.tex) {
        let af = this.scale;
        a6.draw(
          a7.tex,
          a7.sx,
          a7.sy,
          a7.w,
          a7.h,
          a9 - a7.tx * af,
          aa - a7.ty * af,
          a7.w * af,
          a7.h * af,
          ac * 0.8,
          !1,
          0,
          16777215,
        );
      }
      let ad = this.scale,
        ae = !1;
      if (this.composite) {
        let ag = this.slots,
          ah = r(this.viewDir());
        for (let aj = 0; aj < q; aj++) {
          let ak = ah[aj],
            al = ag[ak];
          if (al === null || al.res === null) continue;
          let am = ak === o ? this.currentFrame() : this.partFrame(al);
          if (am === null || am.tex === null) continue;
          let an = ak === n ? aa : ab;
          if (ak === p && al.frames > 1 && It.size > 0 && s(al.name) && It.has(al.res.file)) {
            let ao = al.res.frame(
              al.name,
              A(ak, al.name, this.viewDir()),
              (al.frame + 1) % al.frames,
            );
            if (ao !== null && ao.tex !== null) {
              let ap = (this.animNow - al.frameAt) / al.time;
              (a6.draw(
                am.tex,
                am.sx,
                am.sy,
                am.w,
                am.h,
                a9 - am.tx * ad,
                an + (al.oy - am.ty) * ad,
                am.w * ad,
                am.h * ad,
                ac * Bs(ap, 0),
                am.flip,
                0,
                16777215,
              ),
                a6.draw(
                  ao.tex,
                  ao.sx,
                  ao.sy,
                  ao.w,
                  ao.h,
                  a9 - ao.tx * ad,
                  an + (al.oy - ao.ty) * ad,
                  ao.w * ad,
                  ao.h * ad,
                  ac * Bs(ap, 1),
                  ao.flip,
                  0,
                  16777215,
                ));
              continue;
            }
          }
          (a6.draw(
            am.tex,
            am.sx,
            am.sy,
            am.w,
            am.h,
            a9 - am.tx * ad,
            an + (al.oy - am.ty) * ad,
            am.w * ad,
            am.h * ad,
            ac,
            am.flip,
            0,
            16777215,
          ),
            ak === o && (ae = !0));
        }
      } else {
        let aq = this.currentFrame();
        aq !== null &&
          aq.tex !== null &&
          (a6.draw(
            aq.tex,
            aq.sx,
            aq.sy,
            aq.w,
            aq.h,
            a9 - aq.tx * ad,
            ab - aq.ty * ad,
            aq.w * ad,
            aq.h * ad,
            ac,
            aq.flip,
            0,
            16777215,
          ),
          (ae = !0));
      }
      if (!ae && !this.dead && this.blank !== null && this.blank.ready) {
        let ar = this.blank.frame(f, 0, 0);
        ar &&
          ar.tex &&
          a6.draw(
            ar.tex,
            ar.sx,
            ar.sy,
            ar.w,
            ar.h,
            a9 - ar.tx * ad,
            ab - ar.ty * ad,
            ar.w * ad,
            ar.h * ad,
            ac,
            !1,
            0,
            16777215,
          );
      }
    }
    ["ghostParts"](a6, a7 = !1) {
      let a8 = !1;
      if (!this.composite) {
        let ab = this.currentFrame();
        return (ab !== null && ab.tex !== null && (a8 = a6.add(ab, -ab.tx, -ab.ty, !1)), a8);
      }
      let a9 = this.slots,
        aa = r(this.viewDir());
      for (let ac = 0; ac < q; ac++) {
        let ad = aa[ac],
          ae = a9[ad];
        if (ae === null || ae.res === null || w(ad) || (a7 && ad !== o)) continue;
        let af = ad === o ? this.currentFrame() : this.partFrame(ae);
        af === null ||
          af.tex === null ||
          (a6.add(af, -af.tx, ae.oy - af.ty, ad === n) && (a8 = !0));
      }
      return a8;
    }
    ["drawOverhead"](a6, a7, a8, a9, aa = 0) {
      if (this.dead || this.alpha < 1) return;
      let ab = this.headTop - this.nameTop;
      (this.layoutHead(), (this.headTop = this.nameTop + Math.min(ab, 0)));
      let ac = Math.round(this.px);
      if (this.hasBar()) {
        let ad = Math.round(lt * this.barRatio(a8));
        (a6.fillRect(ac - lt / 2, this.barY, lt, rt, bi, Ai),
          a6.fillRect(ac - lt / 2, this.barY, ad, rt, ki, 1));
      }
      if (this.name) {
        let ae =
            this.nameStyle ||
            (this.isSelf
              ? Hi
              : this.kind === a4
                ? this.mobType === Ps
                  ? V
                  : Z(this.level, aa)
                : Ui[this.kind]),
          af = a7.get(this.headName(), ae);
        if (af) {
          if (
            (a6.draw(
              af.tex,
              af.sx,
              af.sy,
              af.w,
              af.h,
              ac - (af.w >> 1),
              this.nameY,
              af.w,
              af.h,
              1,
              !1,
              0,
              16777215,
            ),
            this.kind === a2 &&
              af.w > 0 &&
              (this.device !== 0 || this.realm !== 0) &&
              this._cikeBody === 0)
          ) {
            let ag = ac - (af.w >> 1) + Ts;
            (this.device !== 0 && (ag = this.drawDeviceTag(a6, a7, ac, af, ag)),
              this.realm !== 0 && this.drawRealm(a6, ag, af));
          }
          if (this.title !== "" && this.kind === a3) {
            let ah = a7.get(this.title, S);
            ah &&
              a6.draw(
                ah.tex,
                ah.sx,
                ah.sy,
                ah.w,
                ah.h,
                ac - (ah.w >> 1),
                this.nameTop,
                ah.w,
                ah.h,
                1,
                !1,
                0,
                16777215,
              );
          }
        }
      }
      this.sayText !== "" && this.drawTalk(a6, a7, a8, ac);
    }
    ["say"](a6, a7, a8 = null, a9 = Is, aa = !0) {
      let ab = a6.search(/[\r\n]/);
      ((this.sayText = ab < 0 ? a6 : a6.slice(0, ab)),
        (this.sayParts = null),
        (this.sayAt = a7),
        (this.sayStyle = a8),
        (this.sayMs = a9),
        (this.sayBack = aa));
    }
    ["kneel"](a6, a7) {
      (this.kneelUntil === 0 && (this.kneelDir = this.dir),
        (this.kneelUntil = a6),
        (this.dir = a7 & 7));
    }
    ["drawDeviceTag"](a6, a7, a8, a9, aa) {
      let ab = as[this.device],
        ac = ab ? a7.get(ab.text, ab.style) : null;
      if (!ac || !ac.w) return aa;
      let ad = fs(a8, a9.w, this.nameY, a9.h, ac.w, ac.h);
      return (
        a6.draw(ac.tex, ac.sx, ac.sy, ac.w, ac.h, ad.x, ad.y, ac.w, ac.h, 1, !1, 0, 16777215),
        Math.min(aa, ad.x + Ts)
      );
    }
    ["drawRealm"](a6, a7, a8) {
      let a9 = ms(a6, this.realm);
      if (!a9) return;
      let aa = ys(a7, this.nameY, a8.h);
      a6.draw(a9, 0, 0, a9.width, a9.height, aa.x, aa.y, z, z, 1, !1, 0, 16777215);
    }
    ["drawTalk"](a6, a7, a8, a9) {
      if (a8 - this.sayAt > this.sayMs) {
        this.sayText = "";
        return;
      }
      if (this.sayParts) {
        this.drawTalkParts(a6, a7, a9);
        return;
      }
      let aa = a7.get(this.sayText, this.sayStyle || T);
      if (!aa || !aa.w) return;
      let ab = aa.w + O * 2,
        ac = aa.h + O * 2,
        ad = this.headTop - Os - ac;
      (this.sayBack && a6.fillRect(a9 - (ab >> 1), ad, ab, ac, vs, Ls),
        a6.draw(
          aa.tex,
          aa.sx,
          aa.sy,
          aa.w,
          aa.h,
          a9 - (ab >> 1) + O,
          ad + O,
          aa.w,
          aa.h,
          1,
          !1,
          0,
          16777215,
        ));
    }
    ["drawTalkParts"](a6, a7, a8) {
      let a9 = this.sayStyle || T,
        aa = [],
        ab = 0,
        ac = j;
      for (let ah of this.sayParts)
        if (typeof ah == "string") {
          if (ah.trim() === "") {
            ab += ah.length * 4;
            continue;
          }
          let aj = a7.get(ah, a9);
          if (!aj || !aj.w) return;
          (aa.push({ label: aj, x: ab }), (ab += aj.w), (ac = Math.max(ac, aj.h)));
        } else (aa.push({ tex: ws(a6, ah.url), x: ab }), (ab += j));
      let ad = ab + O * 2,
        ae = ac + O * 2,
        af = a8 - (ad >> 1) + O,
        ag = this.headTop - Os - ae + O;
      this.sayBack && a6.fillRect(a8 - (ad >> 1), ag - O, ad, ae, vs, Ls);
      for (let ak of aa)
        if (ak.label) {
          let al = ak.label;
          a6.draw(
            al.tex,
            al.sx,
            al.sy,
            al.w,
            al.h,
            af + ak.x,
            ag + ((ac - al.h) >> 1),
            al.w,
            al.h,
            1,
            !1,
            0,
            16777215,
          );
        } else
          ak.tex &&
            a6.draw(
              ak.tex,
              0,
              0,
              ak.tex.width,
              ak.tex.height,
              af + ak.x,
              ag + ((ac - j) >> 1),
              j,
              j,
              1,
              !1,
              0,
              16777215,
            );
    }
    ["hasBar"]() {
      return this.kind !== a3 && this.maxHp > 0 && !this.noBar && this._cikeBody === 0;
    }
    ["layoutHead"]() {
      let a6 = Math.round(this.py - this.lift - this.headY) - Mi;
      if (((this.barY = a6 - rt), this.hasBar() && (a6 -= rt + xi), this.name)) {
        let a7 = this.nameStyle;
        ((this.nameY = a6 - ls(a7 !== null && a7.size ? a7.size : 12) + Ti),
          (this.nameTop = this.title !== "" && this.kind === a3 ? this.nameY - Yi : this.nameY));
      } else ((this.nameY = a6), (this.nameTop = a6));
      this.headTop = this.nameTop;
    }
    ["barRatio"](a6) {
      let a7 = Math.max(0, Math.min(1, this.hp / this.maxHp)),
        a8 = (a6 - this.barAt) / wi,
        a9 = a8 >= 1 ? this.barTo : this.barFrom + (this.barTo - this.barFrom) * a8 * (2 - a8);
      return (
        a7 !== this.barTo && ((this.barFrom = a9), (this.barTo = a7), (this.barAt = a6), (a8 = 0)),
        a8 < 1 &&
          (a9 =
            this.barFrom + (this.barTo - this.barFrom) * Math.max(a8, 0) * (2 - Math.max(a8, 0))),
        a9
      );
    }
    ["headName"]() {
      let a6 = this.kind === a4 ? this.mobType : this.gm && this._cikeBody === 0 ? 1 : 0;
      if (
        this.shownFrom !== this.name ||
        this.shownLevel !== this.level ||
        this.shownFlags !== a6
      ) {
        ((this.shownFrom = this.name), (this.shownLevel = this.level), (this.shownFlags = a6));
        let a7 = this.name;
        (this.kind === a4
          ? (a6 !== Bi && a6 !== Ii && a6 !== Oi && (a7 += "[LV" + this.level + "]"),
            a6 === Si
              ? (a7 = "【Tinh anh】" + a7)
              : a6 === Ri || a6 === gi || a6 === Di
                ? (a7 = "【BOSS】" + a7)
                : a6 === Pi && (a7 = "【Có thể bắt】" + a7))
          : this.kind === a2 && (a7 = (a6 === 1 ? I : "") + a7),
          (this.shownName = a7));
      }
      return this.shownName;
    }
    ["hit"](a6, a7) {
      let a8 = Math.round(this.px),
        a9 = Math.round(this.py),
        aa = a9 - Math.round(this.lift),
        ab = !1,
        ac = this.composite ? this.slots : null;
      for (let ad = 0; ad < q; ad++) {
        if (w(ad)) continue;
        let ae = null,
          af = 0;
        if (
          (ad === o
            ? (ae = this.currentFrame())
            : ac !== null &&
              ac[ad] !== null &&
              ac[ad].res !== null &&
              ((ae = this.partFrame(ac[ad])), (af = ac[ad].oy)),
          ae === null)
        )
          continue;
        ab = !0;
        let ag = this.scale,
          ah = a8 - ae.tx * ag,
          aj = (ad === n ? a9 : aa) + (af - ae.ty) * ag;
        if (a6 >= ah && a6 < ah + ae.w * ag && a7 >= aj && a7 < aj + ae.h * ag) {
          if ((!this.pixelHit && ad !== n) || !ae.alpha) return !0;
          let ak = Math.floor((a6 - ah) / ag),
            al = Math.floor((a7 - aj) / ag),
            am = ae.flip ? ae.sx + ae.w - 1 - ak : ae.sx + ak;
          if (ae.alpha[(ae.sy + al) * ae.aw + am] !== 0) return !0;
        }
      }
      return (
        !ab &&
        a6 >= a8 - 20 * this.scale &&
        a6 < a8 + 20 * this.scale &&
        a7 >= aa - 80 * this.scale &&
        a7 < aa + 5
      );
    }
  };
export {
  os as a,
  zi as b,
  ji as c,
  qi as d,
  te as e,
  se as f,
  ai as g,
  ie as h,
  ee as i,
  he as j,
  K as k,
  xs as l,
  ot as m,
  bs as n,
  Te as o,
  Fs as p,
};
