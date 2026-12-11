import { c as e, d as f } from "./chunk-HDPJI22V.js";
import { H as h, R as i, p as j, q as l } from "./chunk-L26IDQ3S.js";
import {
  a as m,
  b as n,
  c as o,
  d as r,
  e as s,
  f as t,
  g as u,
  h as w,
  i as x,
  j as z,
  k,
  l as C,
} from "./chunk-XBLYFBR6.js";
import "./chunk-PPRKYOM2.js";
import "./chunk-VN7XARSE.js";
import { k as D, q as F, r as G } from "./chunk-QOWQA7Q5.js";
import "./chunk-3OOPEHBK.js";
import "./chunk-TQLU2S5M.js";
import "./chunk-5MABBOYB.js";
import "./chunk-WMJD3VX7.js";
import "./chunk-TTMNW7ZS.js";
import "./chunk-HK34K3E6.js";
import "./chunk-R3SUXC4Y.js";
import { c as J } from "./chunk-6R4OMS7L.js";
import "./chunk-5WUPSKXB.js";
import "./chunk-7POM45SP.js";
import "./chunk-PZ4QCT6Y.js";
import "./chunk-RT7KKQA7.js";
import "./chunk-53P25WNB.js";
import "./chunk-HROAJWRT.js";
import "./chunk-IHQ6HGSG.js";
import "./chunk-PYORAQIA.js";
import "./chunk-MBGQJ7I7.js";
import "./chunk-DIDV7LM4.js";
import "./chunk-AW75MBJ3.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
function Q(K) {
  let O = K.game && K.game.flashshop;
  if (!O || !O.frame || typeof O.rows != "function") return;
  (K.addStyle("css/m/hanh-ly.css"), K.addStyle("css/m/nguyen-bao.css"));
  let P = O.frame,
    S = P.onClose,
    { w: V, ds: W } = e({ tieuDe: n, ten: "mtp-tran-pham", onDong: () => P.onClose(), veDong: Z });
  (V.them(l(j("div", "mnb-ghi", o), { x: 240, y: 587, w: 800, h: 27 })),
    V.them(l(j("div", "mhl-nhan-tien", r.trim()), { x: 109, y: 639.5, w: 200, h: 27 })));
  let X = h({ x: 314, y: 636.5, w: 120, h: 30, chu: "", vao: V.el });
  function Z(a3, a4, a5) {
    a3.forEach((a6, a7) => {
      let a8 = a6.origin > a6.price,
        a9 = a6.left <= 0,
        aa = a6.perRole > 0 && a6.roleLeft <= 0,
        ab = w(a6),
        ac =
          a6.total > 0
            ? [t(a6.total - a6.left, a6.total), F(O.resetMs())]
            : ab
              ? [x(a6.roleLeft, a6.perRole, !0)]
              : [u(a6.saleLeft, a6.saleTotal)];
      (a6.total > 0 && a6.saleTotal > 0 && ac.push(u(a6.saleLeft, a6.saleTotal)),
        a6.perRole > 0 && !ab && ac.push(x(a6.roleLeft, a6.perRole)),
        a5.append(
          f({
            j: a7,
            id: a6.id,
            ten: a6.hours > 0 ? a6.name + "\x20(" + k(a6.hours) + ")" : a6.name,
            iconBig: a6.iconBig,
            tip: () => (a6.item > 0 ? { id: a6.item, hours: a6.hours } : null),
            gioiHan: ac,
            giam: a8,
            goc: a6.origin,
            gia: a6.price,
            tien: a6.money,
            chuMua: a9 ? s : aa ? G : D,
            tat: a9 || aa,
            vang: a8,
            onMua: () => O.buy(a6),
          }),
        ));
    });
  }
  function a0() {
    let a3 = O.resetMs();
    X.datChu(C(a3 / 1000));
    let a4 = new Set(
      O.rows()
        .filter((a5) => a5.total > 0)
        .map((a5) => String(a5.id)),
    );
    W.el.querySelectorAll(".mnb-lam-moi").forEach((a5) => {
      let a6 = a5.closest(".mnb-the");
      a6 && a4.has(a6.dataset.row) && (a5.textContent = F(a3));
    });
  }
  let a1 = 0;
  ((P.isOpen = () => V.mo),
    (P.open = () => {
      (V.hien(), clearInterval(a1), (a1 = setInterval(a0, 1000)), a0());
    }));
  let a2 = null;
  ((P.onClose = () => {
    (a2 && (a2.dong(), (a2 = null)), V.an(), clearInterval(a1), (a1 = 0), W.datDs([]), S && S());
  }),
    (O.render = () => {
      if (!V.mo) return;
      let a3 = O.rows(),
        a4 = [];
      for (let a5 = 0; a5 < a3.length; a5 += 3) a4.push(a3.slice(a5, a5 + 3));
      (W.datDs(a4, !0), J(a3.map((a6) => a6.item)), a0());
    }),
    (O.ask = (a3, a4, a5 = n) => {
      if (!(a4 > 0)) return;
      a2 && a2.dong();
      let a6 = i({ tieuDe: a5, chu: z(a3, a4), dongY: m["确定"], huy: m["取消"] });
      ((a2 = a6),
        a6.then((a7) => {
          (a2 === a6 && (a2 = null), a7 && O.send(a3, a4));
        }));
    }));
}
export { Q as dung };
