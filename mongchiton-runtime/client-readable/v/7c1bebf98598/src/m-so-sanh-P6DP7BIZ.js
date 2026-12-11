import { b as f } from "./chunk-RJU2TUBK.js";
import "./chunk-W6CMKKEK.js";
import { A as g, B as j, C as k, p as l, q as m } from "./chunk-L26IDQ3S.js";
import "./chunk-EPVNXJQC.js";
import "./chunk-LFML3SOD.js";
import "./chunk-RISS3N4M.js";
import "./chunk-SJH4PNTV.js";
import "./chunk-WKYB46DC.js";
import "./chunk-SSHGDYFI.js";
import "./chunk-RMEIXAO2.js";
import "./chunk-MJOOGOQ6.js";
import "./chunk-E7IVD3HZ.js";
import "./chunk-ZSJPWQZ5.js";
import "./chunk-Y6JUPMT3.js";
import "./chunk-QNHFWYD3.js";
import "./chunk-5KNA3AGO.js";
import "./chunk-6FNWBOG3.js";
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
import "./chunk-5LYL4IQS.js";
import "./chunk-WOT6VMZA.js";
function b(p) {
  let q = p.game && p.game.compare,
    v = q && q.window;
  if (!v) return;
  (p.addStyle("css/m/so-sanh.css"), v.root.classList.add("mss-an"));
  let w = g({
    tieuDe: "So sánh",
    x: 86,
    y: 51,
    w: 1108,
    h: 625,
    tieuDeW: 385,
    ten: "mss",
    onDong: () => v.close(),
  });
  k({ x: 96, y: 132, w: 1088, h: 534, vao: w.el });
  let x = j({
      ds: ["Lực chiến", "Trang bị"],
      x: 104,
      y: 142,
      kieu: "trai",
      vao: w.el,
      onChon: (A) => v.setTab(A === 1 ? "equip" : "power"),
    }),
    y = m(l("div", "mss-noi"), { x: 300, y: 144, w: 870, h: 516 });
  (v.view.root.classList.add("cmp--m"),
    y.append(v.view.root),
    w.them(y),
    f(v, "setTab", () => x.datChon(v.view.tab === "equip" ? 1 : 0)));
  function z() {
    v.visible && !w.mo
      ? (x.datChon(v.view.tab === "equip" ? 1 : 0), w.hien())
      : !v.visible && w.mo && w.an();
  }
  (new MutationObserver(z).observe(v.root, { attributes: !0, attributeFilter: ["class"] }),
    f(v, "open", () => {
      (z(), w.hien());
    }),
    z());
}
export { b as dung };
