import { a as e, b as i, e as j, f as l, g as n } from "./chunk-OQS73VSI.js";
import "./chunk-EWN7VH5J.js";
import { c as o } from "./chunk-YPO2W6AR.js";
import { A as p, F as q, p as r, q as s } from "./chunk-L26IDQ3S.js";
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
function T(x) {
  let z = {};
  (x.bus.emit("luckycard:m-noi", z),
    z.api ? v(x, z.api) : x.bus.on("luckycard:ready", (A) => v(x, A)));
}
function v(x, z) {
  x.addStyle("css/m/ttb.css");
  let A = z.t,
    E = p({
      tieuDe: A("#属性打造卡"),
      x: 399,
      y: 164,
      w: 450,
      h: 257,
      tieuDeW: 250,
      ten: "ttb-bua",
      onDong: () => z.win.close(),
    }),
    F = E.el;
  ((F.dataset.stack = "modal"), o(E), e(F, "bua-o", 441.5, 201, 134, 128));
  let G = l(F, 478.5, 211, 0),
    H = q({
      kieu: "nho-vang",
      x: 452,
      y: 279,
      w: 113,
      h: 40,
      khe: { y: 8 },
      vao: F,
      onBam: () => z.onPut(),
    }),
    I = i(F, "", "ttb-bua-chu", 587.5, 213.5, 219, 101),
    J = s(r("div", "ttb-ke"), { x: 425, y: 336.5, w: 398, h: 1 });
  (F.append(J), q({ kieu: "to", chu: A("#确定"), x: 524, y: 347, vao: F, onBam: () => z.onOk() }));
  function K() {
    let M = z.items(),
      N = z.equip.slot > 0 && M ? M.store.slots.get(z.equip.slot) : null;
    (G.dat(N ? M.def(z.equip.id) : void 0, N), H.datChu(z.putBtn.textContent));
    let O = z.win.canvas.querySelector(".lk-guide");
    I.textContent = O ? O.textContent : "";
  }
  let L = () => F.classList.toggle("ttb-bua-lui", E.mo && x.ui.classList.contains("it-mode-pick"));
  (new MutationObserver(L).observe(x.ui, { attributes: !0, attributeFilter: ["class"] }),
    n(
      z.win.root,
      () => z.win.visible,
      E,
      () => {
        (K(), L());
      },
    ),
    j(z.win.root, K));
}
export { T as dung };
