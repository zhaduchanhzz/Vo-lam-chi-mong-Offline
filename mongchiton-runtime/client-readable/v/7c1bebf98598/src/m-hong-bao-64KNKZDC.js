import { c } from "./chunk-EWN7VH5J.js";
import {
  A as e,
  F as f,
  M as h,
  p as i,
  q as j,
  r as l,
  t as m,
  u as n,
} from "./chunk-L26IDQ3S.js";
import { b as o } from "./chunk-HWS5PCAR.js";
import { b as q } from "./chunk-HTKXDDLM.js";
import "./chunk-WMJD3VX7.js";
import "./chunk-TTMNW7ZS.js";
import "./chunk-R7R6YKHH.js";
import "./chunk-JPJB2LUO.js";
import "./chunk-G7DFYPEP.js";
import "./chunk-R3SUXC4Y.js";
import "./chunk-6R4OMS7L.js";
import "./chunk-5WUPSKXB.js";
import "./chunk-GWQED2RM.js";
import "./chunk-4IE4G5P7.js";
import "./chunk-PLARAXIY.js";
import "./chunk-7POM45SP.js";
import "./chunk-PZ4QCT6Y.js";
import "./chunk-PYORAQIA.js";
import "./chunk-MBGQJ7I7.js";
import "./chunk-AW75MBJ3.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var K = 10,
  k = (r) => q(r).flatMap((s) => String(s).split(/<br\s*\/?>/i));
function A(r, s, u) {
  r.style.removeProperty("font-size");
  let v = getComputedStyle(r),
    w = document.createElement("canvas").getContext("2d"),
    x = parseFloat(v.fontSize) || 18;
  for (
    ;
    x > 13 &&
    ((w.font = v.fontWeight + "\x20" + x + "px " + v.fontFamily), !(w.measureText(u).width <= s));
    x -= 0.5
  );
  r.style.fontSize = x + "px";
}
function E(r, s, v, w, x) {
  let y = j(i("div", "hn-t"), { x: v, y: w, h: 27 }),
    B = l(s, "hn-vang");
  return (y.append(B), r.append(y), A(B, x, s), y);
}
function p(r, s, v, w, x, y, B = "") {
  let C = j(i("div", "hn-t " + s, B), { x: v, y: w, w: x, h: y });
  return (r.append(C), C);
}
function W(r, s) {
  r.addEventListener("contextmenu", (u) => {
    (u.preventDefault(), h({ neo: r, dong: s().map((v) => ({ chu: v, kieu: "mo-ta" })) }));
  });
}
function Z(r) {
  let s = r.game && r.game.feastM;
  s &&
    (r.addStyle("css/m/hon-nhan.css"),
    s.khiCo((u) => {
      (R(r, s.api, u.gifts), U(s.api, u.give), V(s.api, u.dine));
    }));
}
function R(w, y, B) {
  let G = y.t,
    H = null,
    J = null,
    O = null,
    Q = null,
    X = null,
    Y = null,
    a0 = [],
    a1 = { page: 1, pages: 1 };
  function a2() {
    H = e({ tieuDe: G("#红包列表"), x: 367, y: 53, w: 510, h: 655, tieuDeW: 288, ten: "hn-win" });
    let a6 = H.el;
    (a6.append(j(i("div", "hn-i hn-i-hb-nen"), { x: 367, y: 53, w: 510, h: 645 })),
      p(a6, "hn-ngoc hn-giua", 407, 103.5, 180, 27, G("#宾客名称")),
      p(a6, "hn-ngoc hn-giua", 607, 103.5, 80, 27, G("#等级")),
      p(a6, "hn-ngoc hn-giua", 737, 103.5, 70, 27, G("#红包数额")),
      (J = j(i("div", "mk-abs"), { x: 397, y: 135, w: 450, h: 350 })),
      a6.append(J));
    let a7 = (a9, aa, ab, ac) => {
      let ad = m(
        n(j(i("button", "hn-mui " + a9), { x: aa, y: 496, w: 17.5, h: 35 }), 17.5, 35, { x: 16 }),
      );
      return (
        (ad.type = "button"),
        ad.setAttribute("aria-label", ac),
        ad.addEventListener("click", () => a4(ab)),
        a6.append(ad),
        ad
      );
    };
    ((Q = a7("", 549, -1, G("#上一页"))),
      (X = a7("hn-mui--phai", 676.5, 1, G("#下一页"))),
      (O = p(a6, "hn-so hn-ngoc hn-giua hn-hb-dem", 582.5, 502, 79.5, 25.8)),
      (Y = p(a6, "hn-slab hn-c-trang hn-cat", 702, 501, 150, 25)),
      [
        [G("#总参与人次"), 398, 543, 545.5],
        [G("#总红包收益"), 397, 577, 579.5],
        [G("#剩余未领取"), 397, 610.8, 613.3],
      ].forEach(([a9, aa, ab, ac]) => {
        (E(a6, a9, aa, ab, 140), a0.push(p(a6, "hn-so hn-vang", 547, ac, 290, 22)));
      }));
    let a8 = f({
      chu: G("#领取"),
      kieu: "nho-vang",
      x: 545,
      y: 658,
      w: 149,
      h: 40,
      vao: a6,
      onBam: () => {
        (H.an(), y.send(1165));
      },
    });
    (W(a8, () => [G("#婚宴结束后结婚双方可各自领走一半红包")]),
      p(
        a6,
        "hn-slab hn-c-do hn-do-nho",
        397,
        487,
        140,
        54,
        G("#婚宴结束后结婚双方可各自领走一半红包"),
      ));
  }
  function a3(a6) {
    ((O.textContent = a1.page + "/" + a1.pages),
      (Q.disabled = !(a1.page > 1)),
      (X.disabled = !(a1.page < a1.pages)),
      J.replaceChildren(),
      a6.rows.slice(0, K).forEach((a7, a8) => {
        let a9 = j(i("div", "hn-hb-dong"), { x: 0, y: a8 * 35, w: 450, h: 35 });
        ((a9.dataset.vlTap = "1"),
          a9.append(
            j(i("div", "hn-hb-cot"), { x: 0, y: 0, w: 200, h: 35 }),
            j(i("div", "hn-hb-cot"), { x: 200, y: 1.5, w: 100, h: 32 }),
          ),
          p(a9, "hn-giua hn-cat " + (a7.online ? "hn-ngoc" : "hn-c-xam"), 6, 4, 188, 27, a7.name),
          p(a9, "hn-so hn-ngoc hn-giua", 200, 6.5, 100, 22, String(a7.level)),
          a9.append(j(i("div", "hn-xu"), { x: 311, y: 10.5, w: 20, h: 14 })),
          p(a9, "hn-so hn-vang", 341, 6.5, 105, 22, String(a7.copper)),
          a9.addEventListener("click", (aa) => o(w, a7, aa.clientX, aa.clientY)),
          J.append(a9));
      }),
      (Y.textContent = a6.name),
      [a6.count, a6.sum, a6.mine].forEach((a7, a8) => (a0[a8].textContent = String(a7))));
  }
  function a4(a6) {
    let a7 = a1.page + a6;
    a7 >= 1 && a7 <= a1.pages && ((a1.page = a7), y.send(1161, (a8) => a8.u8(a7)));
  }
  let a5 = () => !!H && H.mo;
  ((B.isOpen = a5),
    (B.open = () => {
      H || a2();
      let a6 = !H.mo;
      (H.hien(),
        a6 &&
          ((a1.page = 1),
          (a1.pages = 1),
          a3({ name: "", count: 0, sum: 0, mine: 0, rows: [] }),
          y.send(1161, (a7) => a7.u8(1))));
    }),
    (B.close = () => H && H.an()),
    (B.toggle = () => (a5() ? B.close() : B.open())),
    (B.update = (a6) => {
      !a5() || a6.page !== a1.page || ((a1.pages = Math.max(a6.pages, 1)), a3(a6));
    }));
}
function U(r, s) {
  let w = r.t,
    y = null,
    B = null,
    C = null,
    D = null,
    G = null,
    H = 0;
  function J() {
    y = e({ tieuDe: w("#参加婚宴"), x: 367, y: 53, w: 510, h: 568, tieuDeW: 288, ten: "hn-win" });
    let O = y.el;
    (O.append(j(i("div", "hn-i hn-i-lx-nen"), { x: 386, y: 88, w: 472, h: 474 })),
      (B = p(O, "hn-slab hn-c-trang hn-giua hn-cat", 408, 107.5, 430, 25)),
      (C = j(i("div", "hn-i"), { x: 521, y: 160, w: 201, h: 127.9 })),
      O.append(C));
    let Q = p(O, "hn-slab hn-ngoc hn-nhieu", 429, 314, 388, 106);
    ((Q.textContent = k(w("MarriageGiveCashGiftPanel#赠送红包")).join("\x20")),
      E(O, w("#今日累计赠出红包数"), 407, 460, 175),
      (D = p(O, "hn-so hn-vang", 596, 462.5, 140, 22)),
      E(
        O,
        w("#请输入您要赠送的红包铜钱数额")
          .replace(/^\s*Nhập\s+/i, "")
          .replace(/^./, (X) => X.toUpperCase()),
        407,
        509,
        175,
      ),
      (G = j(i("input", "hn-o-so"), { x: 587, y: 508, w: 152, h: 30 })),
      (G.type = "text"),
      (G.inputMode = "numeric"),
      (G.maxLength = 10),
      (G.autocomplete = "off"),
      G.addEventListener("input", () => {
        G.value = G.value.replace(/[^0-9]/g, "");
      }),
      O.append(G),
      f({
        chu: "Nhập",
        kieu: "nho",
        x: 743,
        y: 502.5,
        w: 94,
        h: 40,
        khe: { x: 4 },
        vao: O,
        onBam: () => {
          (G.focus(), G.select());
        },
      }));
    let S = f({
      chu: w("#送上红包"),
      kieu: "nho-vang",
      x: 545,
      y: 571,
      w: 149,
      h: 40,
      vao: O,
      onBam: () => {
        let X = Math.min(Number(G.value) || 0, 900000000);
        H > 0 && (r.send(1163, (Y) => Y.i32(H).i32(X)), r.closeTablePanels());
      },
    });
    W(S, () => k(w("MarriageGiveCashGiftPanel#红包信息1")));
  }
  ((s.isOpen = () => !!y && y.mo),
    (s.close = () => y && y.an()),
    (s.show = (O) => {
      (r.closeTablePanels(),
        y || J(),
        (H = O.feastId),
        (B.textContent = O.name),
        (C.className = "hn-i hn-i-tc-anh-" + Math.min(Math.max(O.type || 1, 1), 3)),
        (D.textContent = String(O.gifts)),
        (G.value = String(O.minCopper)),
        y.hien());
    }));
}
function V(r, w) {
  let y = r.t,
    B = null,
    C = null,
    D = null,
    G = null,
    H = null,
    J = null,
    O = 0;
  function Q() {
    B = e({ tieuDe: y("#参加婚宴"), x: 367, y: 166, w: 510, h: 412, tieuDeW: 288, ten: "hn-win" });
    let S = B.el;
    (S.append(j(i("div", "hn-i hn-i-dt-nen"), { x: 386, y: 201, w: 472, h: 297 })),
      (C = p(S, "hn-vang hn-nhe hn-giua", 400, 220.5, 444, 27)),
      (G = c({ x: 412, y: 276, w: 422, h: 87, vao: S })),
      G.noi.classList.add("hn-slab", "hn-giua"),
      (D = i("div", "hn-doan hn-mot-dong hn-c-trang")),
      G.noi.append(D));
    for (let Y of k(y("MarriageDinePanel#婚宴信息"))) G.noi.append(i("div", "hn-vang", Y));
    for (let a0 of k(y("MarriageDinePanel#婚宴信息2"))) G.noi.append(i("div", "hn-xanh", a0));
    (E(S, y("#今日食用婚宴所获得经验"), 427, 396, 210),
      E(S, y("#今日食用婚宴所获得真气"), 427, 435, 210),
      (H = p(S, "hn-so hn-cam", 646, 399, 130, 22)),
      (J = p(S, "hn-so hn-cam", 646, 440, 130, 22)));
    let X = f({
      chu: y("#食用餐桌上的菜肴"),
      kieu: "nho-vang",
      x: 545,
      y: 518,
      w: 149,
      h: 40,
      vao: S,
      onBam: () => {
        let a1 = O;
        (r.closeTablePanels(), r.send(1164, (a2) => a2.i32(a1)));
      },
    });
    A(X, 135, y("#食用餐桌上的菜肴"));
  }
  ((w.isOpen = () => !!B && B.mo),
    (w.close = () => B && B.an()),
    (w.show = (S) => {
      (r.closeTablePanels(),
        B || Q(),
        (O = S.tableId),
        (C.textContent = y("#本餐桌上现在食物人数") + ":\x20" + S.left),
        (D.textContent = S.name),
        (H.textContent = String(S.exp)),
        (J.textContent = String(S.zhenqi)),
        B.hien(),
        A(D, D.clientWidth, S.name),
        G.capNhat());
    }));
}
export { Z as dung };
