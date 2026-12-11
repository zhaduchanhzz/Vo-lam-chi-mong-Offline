import { a as e, b as h, c as i, d as j } from "./chunk-HNINCK4H.js";
import { A as k, F as l, p as m, q as n } from "./chunk-L26IDQ3S.js";
import { a as o, b as p } from "./chunk-TLZ6FIUP.js";
import { a as q } from "./chunk-GWQED2RM.js";
import "./chunk-MBGQJ7I7.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var A = [
    [500, 276, 195],
    [700, 276, 192],
    [500, 303, 195],
    [700, 303, 192],
  ],
  X = {
    y: 214,
    h: 286,
    nutY: 415,
    loi: [447, 348, 394, 50],
    nen: [["nen-moi", 382, 252, 524, 154]],
  },
  $ = {
    y: 181,
    h: 371,
    nutY: 467,
    loi: [419, 327, 451, 100],
    nen: [
      ["sx-hop-nen", 383, 220, 522, 227],
      ["sx-hop-trang", 396, 233, 496, 74],
    ],
  };
function E(z, F, G) {
  let I = k({
      tieuDe: z,
      x: 363,
      y: F.y,
      w: 562,
      h: F.h,
      tieuDeW: 300,
      ten: "mhh mhh-hop-moi",
      onDong: G,
    }),
    J = I.el,
    K = F.y - 214;
  F.nen.forEach(([P, Q, R, T, U]) => h(J, P, Q, R, T, U));
  let M = j(J, 416, 276 + K),
    N = A.map(([P, Q, R]) => {
      let T = n(m("div", "mhh-t mhh-cat"), { x: P, y: Q + K, w: R });
      return (J.append(T), T);
    }),
    O = i(J, "", "mhh-slab mhh-moi-loi", ...F.loi);
  return { w: I, el: J, anh: M, o: N, loi: O };
}
function d(r, s) {
  (r.replaceChildren(),
    s &&
      r.append(m("span", "mhh-moi-nhan", s[0]), m("span", "mhh-moi-gt", ":\x20" + (s[1] || ""))));
}
function b(r) {
  (e(r), B(), L());
}
function B() {
  let s = null,
    t = null,
    z = (I) => {
      let J = (Q) => {
          let R = s;
          ((s = null), K.w.an(), R && Q && Q(R));
        },
        K = E("", I, () => J((Q) => Q.onHuy())),
        M = (Q, R, U) =>
          l({ chu: "", kieu: Q, x: R, y: I.nutY, w: 150, h: 65, vao: K.el, onBam: U }),
        N = M("to", 379, () => s && s.onXem && s.onXem()),
        O = M("vang", 569, () => J((Q) => Q.onDongY())),
        P = M("to", 759, () => J((Q) => Q.onHuy()));
      return { h: K, nutXem: N, nutDongY: O, nutHuy: P };
    },
    F = z(X),
    G = z($);
  o.mo = (I) => {
    if (s && s !== I && (s.loai === "song-tu" || s.loai === "tri-lieu")) {
      let P = s;
      ((s = null), P.onHuy());
    }
    ((s = I), t && t.h.w.an());
    let {
      h: J,
      nutXem: K,
      nutDongY: M,
      nutHuy: N,
    } = (t = I.loai === "song-tu" || I.loai === "tri-lieu" ? G : F);
    (J.w.tieuDe(I.tieuDe || ""),
      J.anh.datAnh(I.anh || ""),
      J.o.forEach((Q, R) => d(Q, I.dong[R])),
      I.loiDoan
        ? (J.loi.replaceChildren(m("div", "", "")),
          J.loi.firstChild.append(
            ...I.loiDoan.map(([Q, R]) => m("span", R ? "mhh-moi-xanh" : "", Q)),
          ))
        : (J.loi.textContent = I.loi));
    let O = !!(I.xem && I.onXem);
    return (
      K.classList.toggle("hidden", !O),
      K.datChu(I.xem || ""),
      M.datChu(I.dongY),
      M.datTat(!!I.tatDongY),
      N.datChu(I.huy),
      n(M, { x: O ? 569 : 472 }),
      n(N, { x: O ? 759 : 662 }),
      J.w.hien(),
      !0
    );
  };
}
function L() {
  let s = null,
    t = E(q["打探玩家"], { ...X, nen: [["nen-do", 382, 252, 524, 154]] }, () => s && s.dong());
  (l({
    chu: q["SnoopEnemyPanel#打探"],
    kieu: "vang",
    x: 472,
    y: 415,
    w: 150,
    h: 65,
    vao: t.el,
    onBam: () => s && s.thamDo(),
  }),
    l({
      chu: q["取消"],
      kieu: "to",
      x: 662,
      y: 415,
      w: 150,
      h: 65,
      vao: t.el,
      onBam: () => s && s.dong(),
    }));
  let z = String(q["SnoopEnemyPanel#玩家所在坐标"])
      .split("\x0a")
      .map((G) => G.replace(/[:\s　]+$/u, "")),
    F = (G) => {
      ((s = G),
        t.anh.datAnh(G.anh),
        d(t.o[0], [z[0], (G.ten + "\x20" + G.cap).trim()]),
        d(t.o[1], null),
        d(t.o[2], [z[1], G.banDo]),
        d(t.o[3], [z[2], G.toaDo]),
        (t.loi.textContent = G.lyDo || q["SnoopEnemyPanel#打探玩家当前所在"]),
        t.loi.classList.toggle("mhh-do", !!G.lyDo));
    };
  p.doTim = {
    mo(G) {
      (F(G), t.w.hien());
    },
    ve: F,
    dong() {
      t.w.an();
    },
  };
}
export { b as dung };
