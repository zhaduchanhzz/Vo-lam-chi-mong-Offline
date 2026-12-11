import {
  A as e,
  B as f,
  a as h,
  i,
  j as k,
  k as l,
  l as m,
  m as n,
  n as o,
  t as p,
  v as q,
  w as r,
  z as s,
} from "./chunk-MJOOGOQ6.js";
import { a as t } from "./chunk-ZSJPWQZ5.js";
import { a as u } from "./chunk-5KNA3AGO.js";
import { l as w, p as x, t as y, v as F } from "./chunk-ZJQM76WU.js";
var L = 115,
  j = 260,
  E = 0,
  D = [i, k, l, m],
  H = new Map();
function z(J, K, Q) {
  let U = J + "|" + K + "|" + Q,
    V = H.get(U);
  return (V || ((V = G(J, K, Q).catch(() => null)), H.set(U, V)), V);
}
async function G(J, K, Q) {
  let U = "res/data/avatar/" + J + ".tse",
    V = J.slice(J.lastIndexOf("/") + 1) + "." + K,
    Z = w(U),
    a0 = Z
      ? Promise.resolve(null)
      : F(U, V).then(
          (a7) => (
            a7 && typeof Image < "u" && (new Image().src = y(U, V, { version: a7.version })),
            a7
          ),
        ),
    [a1, a2, a3] = await Promise.all([x(U), import("./tse-decode-RNBD37CC.js"), a0]);
  if (!a1.ok || (!Z && !a3)) return null;
  let { statuses: a4 } = await a2.decodeTseBuffer(a1.data),
    a5 = a4.find((a7) => a7.name === K),
    a6 = a5 && a5.parts ? a5.parts[Q * a5.frameCount] : null;
  if (!a6 || !(a6.w > 0) || !(a6.h > 0)) return null;
  if (Z) {
    let a7 = await t(a5, a6);
    return a7
      ? {
          url: a7,
          sheetW: a6.w,
          sheetH: a6.h,
          sx: 0,
          sy: 0,
          w: a6.w,
          h: a6.h,
          tx: a6.tx,
          ty: a6.ty,
          flip: !!a6.flip,
        }
      : null;
  }
  return {
    url: y(U, V, { version: a3.version }),
    sheetW: a3.entry.w,
    sheetH: a3.entry.h,
    sx: a6.sx,
    sy: a6.sy,
    w: a6.w,
    h: a6.h,
    tx: a6.tx,
    ty: a6.ty,
    flip: !!a6.flip,
  };
}
var S = class {
  constructor(J = {}) {
    ((this.centerX = J.centerX ?? L),
      (this.bottomY = J.bottomY ?? j),
      (this.middleY = J.middleY),
      (this.status = J.status || h),
      (this.parts = J.parts || D),
      (this.node = u("div", J.className ? "cp-figure " + J.className : "cp-figure")),
      (this.key = ""),
      (this.token = 0));
  }
  ["clear"]() {
    ((this.key = ""), this.token++, (this.node.textContent = ""));
  }
  async ["set"](J, K, Q = !0, V = 0) {
    J = V > 0 ? "mid" + V : s(J, K);
    let Z = f(K || [], J, !1, Q, !1, e(), void 0, V),
      a0 = Z.files;
    a0[k] === "" && (a0[k] = "clothes/" + J);
    let a1 = this.parts.map((aa) => a0[aa]).join("|");
    if (a1 === this.key) return;
    this.key = a1;
    let a2 = ++this.token,
      a3 = o(E),
      a4 = [];
    for (let aa = 0; aa < n; aa++) {
      let ab = a3[aa];
      if (!this.parts.includes(ab) || a0[ab] === "") continue;
      let ac = p(ab, this.status);
      a4.push(z(a0[ab], ac, q(ab, ac, E)).then((ad) => ({ t: ab, fr: ad })));
    }
    let a5 = await Promise.all(a4);
    if (a2 !== this.token) return;
    if (Z.riding && a5.some((ad) => ad.fr === null && (ad.t === k || ad.t === i))) {
      ((this.key = ""), await this.set(J, K, !1, V));
      return;
    }
    let a6 = a5.filter((ad) => ad.fr !== null),
      a7 = 0,
      a8 = 1 / 0;
    for (let ad of a6)
      ((a7 = Math.max(a7, r(ad.t, Z.onMount) - ad.fr.ty + ad.fr.h)),
        (a8 = Math.min(a8, r(ad.t, Z.onMount) - ad.fr.ty)));
    let a9 = this.middleY !== void 0 && a6.length > 0 ? this.middleY + (a7 - a8) / 2 : this.bottomY;
    this.node.textContent = "";
    for (let ae of a6) {
      let af = ae.fr,
        ag = u("div", "cp-figure-part"),
        ah = ag.style;
      ((ah.left = this.centerX - af.tx + "px"),
        (ah.top = Math.round(a9) - a7 + r(ae.t, Z.onMount) - af.ty + "px"),
        (ah.width = af.w + "px"),
        (ah.height = af.h + "px"),
        (ah.backgroundImage = 'url("' + af.url + "\x22)"),
        (ah.backgroundSize = af.sheetW + "px " + af.sheetH + "px"),
        (ah.backgroundPosition = -af.sx + "px " + -af.sy + "px"),
        af.flip && (ah.transform = "scaleX(-1)"),
        this.node.appendChild(ag));
    }
  }
};
export { S as a };
