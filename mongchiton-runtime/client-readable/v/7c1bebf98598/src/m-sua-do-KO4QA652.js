import { b as h, c as i } from "./chunk-YPO2W6AR.js";
import { A as j, F as l, p as m, q as o } from "./chunk-L26IDQ3S.js";
import { c as p, d as q } from "./chunk-HESLJQPC.js";
import { v as s, w as t } from "./chunk-XO7GRDPU.js";
import { c as u, k as v } from "./chunk-HFCGIUM3.js";
import "./chunk-7OQ5SQ62.js";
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
import "./chunk-6R4OMS7L.js";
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
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
function C(y) {
  (y.addStyle("css/m/hanh-ly.css"),
    y.addStyle("css/m/thu-khoa.css"),
    y.addStyle("css/m/cua-hang.css"));
  let z = !1,
    A = (B) => {
      z || !B || !B.repair || ((z = !0), T(y, B.repair));
    };
  (A(y.game && y.game.equip), y.bus.on("equip:ready", (B) => A(B)));
}
function T(y, z) {
  let B = z.store,
    E = j({
      tieuDe: u("#装备修理"),
      x: 389,
      y: 163,
      w: 450,
      h: 426,
      tieuDeW: 268,
      hoaVan: !1,
      ten: "mch-sua",
      onDong: () => z.close(),
    });
  ((E.el.dataset.stack = "modal"),
    (E.el.style.zIndex = "54"),
    E.el.insertBefore(m("div", "mk-che"), E.el.firstChild),
    i(E),
    h(
      E,
      u("#我将修理您身上和坐骑上的全部装备") + "\x0a" + u("#有不需要现在修理的装备，请提前脱下"),
      "mch-sua-note mhl-trai mch-sua-ngoc",
      452,
      203,
      322,
      50,
    ),
    E.them(o(m("div", "mch-sua-nen"), { x: 431, y: 264, w: 366, h: 220 })),
    h(
      E,
      u("#普通修理采用的工艺简便，费用低廉") + "\x0a" + u("#但修理后有可能减少装备的耐久度上限"),
      "mch-sua-note mhl-trai mch-sua-vang",
      451,
      274,
      326,
      50,
    ),
    h(
      E,
      "" + u("#特殊修理费用较贵，但不会减少耐久度上限"),
      "mch-sua-note mhl-trai mch-sua-vang",
      451,
      389,
      326,
      50,
    ));
  let F = (M, N, O, P, Q) => {
    let U = o(m("div", "mch-hop-nhan " + N, M), { x: O, y: P, w: Q, h: 27 });
    return (E.them(U), U);
  };
  (F(u("#普修价格："), "", 451, 335.5, 90), F(u("#特修价格："), "", 451, 450.5, 90));
  let G = [
      F(u("#城主税收"), "mch-thue", 743, 335.5, 60),
      F(u("#城主税收"), "mch-thue", 743, 450.5, 60),
    ],
    H = (M) => {
      let N = o(m("div", "mch-hop-so"), { x: 546, y: M, w: 190, h: 22 });
      return (E.them(N), N);
    },
    J = H(338),
    K = H(453);
  (l({
    kieu: "to",
    chu: u("#普通修理"),
    x: 409,
    y: 504,
    w: 200,
    vao: E.el,
    onBam: () => B.repair(s, z.npcId),
  }),
    l({
      kieu: "to",
      chu: u("#特殊修理"),
      x: 619,
      y: 504,
      w: 200,
      vao: E.el,
      onBam: () => B.repair(t, z.npcId),
    }));
  function L(M, N) {
    let O = p();
    for (let [P, Q] of [
      [J, M],
      [K, N],
    ])
      ((P.textContent = v(Q)), O && P.append(m("span", "mch-hop-thue", " + " + v(q(Q)))));
    G.forEach((U) => U.classList.toggle("hidden", !O));
  }
  ((z.showPrice = (M, N) => L(M, N)),
    (z.openAt = (M) => {
      ((z.npcId = M), (z.visible = !0), L(0, 0), E.hien(), B.repairInfo(M));
    }),
    (z.close = () => {
      z.visible && ((z.visible = !1), E.an());
    }));
}
export { C as dung };
