import { b as d, c as e, e as i, f as j, g as k } from "./chunk-OQS73VSI.js";
import "./chunk-EWN7VH5J.js";
import { c as l } from "./chunk-YPO2W6AR.js";
import { A as n, F as o, G as p, p as q, q as s } from "./chunk-L26IDQ3S.js";
import "./chunk-R7R6YKHH.js";
import "./chunk-JPJB2LUO.js";
import "./chunk-G7DFYPEP.js";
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
var N = ["#青龙战纹攻击增强", "#朱雀战纹伤害反弹", "#白虎战纹忽视防御", "#玄武战纹伤害减免"];
function A(u) {
  let z = {};
  (u.bus.emit("tuteng:m-noi", z), z.api ? x(u, z.api) : u.bus.on("tuteng:ready", (B) => x(u, B)));
}
function x(u, z) {
  u.addStyle("css/m/ttb.css");
  let E = z.t,
    F = n({
      tieuDe: E("#图腾属性替换卡"),
      x: 399,
      y: 80,
      w: 450,
      h: 583,
      tieuDeW: 300,
      ten: "ttb-dd",
      onDong: () => z.win.close(),
    }),
    G = F.el;
  ((G.dataset.stack = "modal"), l(F));
  let H = j(G, 425, 150, 0),
    I = o({
      kieu: "nho-vang",
      x: 500,
      y: 160,
      w: 113,
      h: 40,
      khe: { y: 34 },
      vao: G,
      onBam: () => z.onPut(),
    });
  d(G, E("#请选择图腾战纹：").trim(), "ttb-cam", 630, 150, 210, 27);
  let J = d(G, "", "ttb-vang", 630, 182, 210, 27),
    K = d(G, N.map((W) => E(W)).join("\x0a"), "ttb-slab ttb-dd-tac", 415, 225, 420, 100);
  K.style.whiteSpace = "pre-line";
  let M = z.kinds.map(([W, X], Y) => {
      let Z = p({
        chu: E(X),
        x: Y % 2 === 0 ? 425 : 640,
        y: 338 + Math.floor(Y / 2) * 72,
        khe: { y: 40 },
        vao: G,
        onDoi: () => {
          (z.onPick(W), U());
        },
      });
      return (Z.el.style.setProperty("--mk-w", "200px"), (Z.el.dataset.kind = String(W)), Z);
    }),
    O = e(G, "ttb-dd-loi", 415, 446, 395, 125),
    Q = s(q("div", "ttb-ke"), { x: 425, y: 576, w: 398, h: 1 });
  G.append(Q);
  let R = o({ kieu: "to", chu: E("#确定"), x: 524, y: 584, vao: G, onBam: () => z.onOk() });
  function U() {
    let W = z.items(),
      X = z.equip.slot > 0 && W ? W.store.slots.get(z.equip.slot) : null;
    (H.dat(X ? W.def(z.equip.id) : void 0, X),
      I.datChu(z.putBtn.textContent),
      R.datTat(z.okBtn.disabled));
    let Y = z.kinds.find(([Z]) => Z === z.pick);
    ((J.textContent = E(Y ? Y[1] : "#请选择")),
      M.forEach((Z, a0) => Z.datBat(z.kinds[a0][0] === z.pick)),
      (O.noi.textContent = z.guide.textContent),
      F.mo && O.capNhat(!0));
  }
  let V = () => G.classList.toggle("ttb-dd-lui", F.mo && u.ui.classList.contains("it-mode-pick"));
  (new MutationObserver(V).observe(u.ui, { attributes: !0, attributeFilter: ["class"] }),
    k(
      z.win.root,
      () => z.win.visible,
      F,
      () => {
        (U(), V());
      },
    ),
    i(z.win.root, U));
}
export { A as dung };
