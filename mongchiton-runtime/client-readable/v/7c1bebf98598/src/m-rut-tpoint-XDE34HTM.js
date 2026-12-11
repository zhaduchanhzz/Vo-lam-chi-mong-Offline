import {
  A as e,
  F as f,
  L as g,
  R as h,
  p as l,
  q as m,
  t as n,
  u as p,
} from "./chunk-L26IDQ3S.js";
import {
  a as q,
  b as r,
  c as t,
  d as v,
  f as w,
  h as x,
  i as z,
  k as A,
} from "./chunk-GGPOOTDX.js";
import "./chunk-3OOPEHBK.js";
import "./chunk-MBGQJ7I7.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import { x as F } from "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var G = "/art/program526/skin/ui.tse/ui.ico.money.silver.png",
  o = 143;
function j(J) {
  let { bus: K } = J;
  (J.addStyle("css/m/hanh-ly.css"), J.addStyle("css/m/nguyen-bao.css"));
  let O = null,
    P = null,
    Q = null,
    R = null,
    U = null,
    V = null,
    W = () => J.game.withdraw;
  function X() {
    ((O = e({ tieuDe: r, x: 290, y: 115 + o, w: 700, h: 251, tieuDeW: 300, ten: "mhl-rut" })),
      O.them(m(l("div", "mnb-rut-nen"), { x: 310, y: 157 + o, w: 660, h: 104 })));
    let a0 = (a3, a4, a5, a6, a7, a8 = 27) => {
      let a9 = m(l("div", a4, a3), { x: a5, y: a6 + o, w: a7, h: a8 });
      return (O.them(a9), a9);
    };
    ((P = a0("", "mhl-nhan-tien", 310, 172, 330)),
      (R = m(l("div", "mnb-rut-so"), { x: 349, y: 213 + o, w: 256, h: 30 })));
    let a1 = l("i", "mnb-xu");
    ((a1.style.backgroundImage = 'url("' + F(G) + "\x22)"),
      (U = l("span", "", "")),
      R.append(a1, U),
      O.them(R),
      (Q = a0("", "mnb-rut-min", 315, 243, 320, 14)),
      a0(v, "mhl-nhan-tien", 670, 172, 270),
      (V = g({ x: 695, y: 203 + o, w: 110, khe: 10, min: 0, max: 0, giaTri: 0, vao: O.el })),
      V.el.classList.add("mnb-rut-nhap"));
    let a2 = m(l("button", "mnb-lm"), { x: 920, y: 203 + o, w: 45, h: 39 });
    ((a2.type = "button"),
      a2.setAttribute("aria-label", q["取出金币5"]),
      p(a2, 45, 39, { x: 5 }),
      n(a2),
      a2.addEventListener("click", () => W().refresh()),
      O.them(a2),
      f({
        kieu: "vang",
        chu: q["确定"],
        x: 435,
        y: 281 + o,
        w: 190,
        onBam: () => Z(),
        vao: O.el,
        khe: { x: 30 },
      }).classList.add("mnb-rut-dongy"),
      f({
        kieu: "to",
        chu: q["取消"],
        x: 655,
        y: 281 + o,
        w: 190,
        onBam: () => O.dong(),
        vao: O.el,
        khe: { x: 30 },
      }),
      f({
        kieu: "nho",
        chu: t,
        x: 860,
        y: 286 + o,
        w: 105,
        khe: { y: 11 },
        vao: O.el,
        onBam: () => W().guide && W().guide.replay(),
      }),
      W().onChange((a3) => {
        O.mo && (a3 === "balance" ? Y(!0) : a3 === "reset" && O.dong());
      }));
  }
  function Y(a0) {
    let a1 = W().state;
    ((P.textContent = x(a1.tpoint)),
      (U.textContent = w(Math.floor(Math.max(0, a1.tpoint)))),
      (Q.textContent = a1.min > 0 ? z(a1.min) : ""),
      V.datMax(Math.max(0, a1.tpoint)),
      a0 && V.datGiaTri(0));
  }
  function Z() {
    let a0 = W(),
      a1 = A(String(V.giaTri), a0.state.tpoint, a0.state.min);
    if ("error" in a1) {
      h({ tieuDe: r, chu: a1.error, huy: null });
      return;
    }
    h({ tieuDe: r, chu: a1.confirm, dongY: q["确定"], huy: q["取消"] }).then((a2) => {
      a2 && a0.withdraw(a1.amount);
    });
  }
  (K.on("mall:m-rut", () => {
    let a0 = W();
    !a0 || !a0.state.available || (O || X(), Y(!0), O.hien());
  }),
    K.on("self:info", () => O && O.an()));
}
export { j as dung };
