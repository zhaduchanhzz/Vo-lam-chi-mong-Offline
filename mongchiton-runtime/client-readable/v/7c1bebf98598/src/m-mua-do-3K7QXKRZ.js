import { c, d } from "./chunk-YPO2W6AR.js";
import { C, F as e, H as g, I as h, L as i, ba as l, p as m, q as n } from "./chunk-L26IDQ3S.js";
import { a as o } from "./chunk-LPP6337F.js";
import "./chunk-PPRKYOM2.js";
import { A as p, k as q, s as r, v as s, w as t, x as u, z as y } from "./chunk-QOWQA7Q5.js";
import { g as z, h as F } from "./chunk-3OOPEHBK.js";
import "./chunk-YEEUHTDB.js";
import "./chunk-TQ7FALG4.js";
import "./chunk-PTNL3QRW.js";
import "./chunk-XMENDNK5.js";
import "./chunk-ZGMMHQJC.js";
import "./chunk-YONW573M.js";
import "./chunk-LTSCT4IL.js";
import "./chunk-JDZN5XQZ.js";
import "./chunk-QG56HPWB.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-465FAI4E.js";
import "./chunk-KBIIUWAQ.js";
import { d as J } from "./chunk-6R4OMS7L.js";
import "./chunk-5WUPSKXB.js";
import "./chunk-4R5XLBLK.js";
import "./chunk-7POM45SP.js";
import "./chunk-PZ4QCT6Y.js";
import "./chunk-HROAJWRT.js";
import "./chunk-IHQ6HGSG.js";
import "./chunk-PYORAQIA.js";
import "./chunk-MBGQJ7I7.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import { x as O } from "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var K = {
  [z]: "/art/program526/skin/ui.tse/ui.ico.money.silver.png",
  [F]: "/art/program526/skin/ui.tse/ui.ico.money.lijin.png",
};
function x(Q) {
  let R = Q.game && Q.game.mall;
  if (!R || !R.buyPanel || !R.store) return;
  (Q.addStyle("css/m/hanh-ly.css"), Q.addStyle("css/m/thu-khoa.css"));
  let { buyPanel: V, store: Z } = R,
    { cuaSoHoi: a0, dongHop: a1 } = d(),
    a2 = null,
    a3 = () => {},
    a4 = () => {
      ((a2 = null), (a3 = () => {}), a1());
    },
    a5 = (a6, a7, a8, a9, aa, ab = "") => {
      let ac = n(m("div", "mtk-mua-chu " + ab, a7), { x: a8, y: a9, w: aa, h: 27 });
      return (a6.them(ac), ac);
    };
  ((V.show = (a6) => {
    a2 = a6;
    let a7 = Q.game.flashshop,
      [a8, a9] = (R.win && R.win.visible) || (a7 && a7.isOpen()) ? [299, -12] : [0, 0],
      aa = a0({
        tieuDe: r,
        x: 90 + a8,
        y: 191 + a9,
        w: 454,
        h: 391,
        tieuDeW: 268,
        ten: "mtk-mua",
        onDong: () => {
          ((a2 = null), (a3 = () => {}));
        },
      });
    (c(aa), C({ x: 109 + a8, y: 241 + a9, w: 416, h: 141, vao: aa.el }));
    let ab = l({
      x: 120 + a8,
      y: 252 + a9,
      hinh: a6.iconBig > 0 ? O("/res/data/ico_big/ico" + Math.floor(a6.iconBig) + ".png") : "",
      nhan: a6.name,
      vao: aa.el,
    });
    (J(ab.el, () => (a2 && a2.itemId > 0 ? { id: a2.itemId } : null)),
      a5(aa, "Tên vật phẩm", 190 + a8, 253.5 + a9, 100),
      g({ x: 290 + a8, y: 252 + a9, w: 224, h: 30, chu: a6.name, vao: aa.el }),
      a5(aa, "Giá vật phẩm", 190 + a8, 293.5 + a9, 100),
      g({ x: 290 + a8, y: 292 + a9, w: 224, h: 30, chu: a6.price, vao: aa.el }),
      a5(aa, "Số lượng mua", 190 + a8, 338 + a9, 100));
    let ac = i({
      x: 290 + a8,
      y: 332 + a9,
      w: 114,
      khe: 10,
      min: 0,
      max: o,
      giaTri: 1,
      vao: aa.el,
      onDoi: () => a3(),
    });
    (a5(aa, "Hiện có", 110 + a8, 402 + a9, 60),
      a5(aa, t[a6.money], 175 + a8, 402 + a9, 100, "mtk-vang"));
    let ad = h({
      x: (a6.money === F ? 275 : 230) + a8,
      y: 400 + a9,
      w: a6.money === F ? 140 : 185,
      h: 30,
      hinh: O(K[a6.money] || K[z]),
      so: 0,
      vao: aa.el,
    });
    e({
      kieu: "nho",
      chu: s,
      x: 421 + a8,
      y: 395.5 + a9,
      w: 103,
      vao: aa.el,
      onBam: () => {
        (a4(), Q.bus.emit("topup:open", {}));
      },
    }).classList.add("mtk-nap");
    let ae = a5(aa, "", 110 + a8, 447 + a9, 414, "mtk-giua");
    a5(aa, a6.left >= 0 ? p(a6.left) : "", 110 + a8, 470 + a9, 414, "mtk-giua").classList.toggle(
      "hidden",
      a6.left < 0,
    );
    let af = e({
      kieu: "to",
      chu: q,
      x: 217 + a8,
      y: 497 + a9,
      w: 200,
      vao: aa.el,
      onBam: () => {
        let ag = ac.giaTri,
          ah = a2;
        (a4(), ah && (ah.buy ? ah.buy(ag) : Z.buy(ah.rowId, ag)));
      },
    });
    ((a3 = () => {
      if (!a2) return;
      let ag = Z.balance(a2.money),
        ah = a2.price * ac.giaTri,
        ai = ah > ag;
      ((ad.el.lastElementChild.textContent = String(ag)),
        (ae.textContent = ai ? y(a2.money) : u(a2.money) + ah),
        ae.classList.toggle("mtk-do", ai),
        af.datTat(ai || ac.giaTri < 1));
    }),
      a3(),
      aa.hien());
  }),
    (V.close = a4),
    Object.defineProperty(V, "visible", { get: () => a2 !== null, configurable: !0 }),
    Object.defineProperty(V, "offer", { get: () => a2, configurable: !0 }),
    Z.onChange((a6) => {
      a6 === "wallet" ? a3() : a6 === "reset" && a4();
    }));
}
export { x as dung };
