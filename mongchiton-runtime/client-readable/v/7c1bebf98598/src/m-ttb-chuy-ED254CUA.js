import { a as g, b as h, c as i, e as j, f as k, g as m } from "./chunk-OQS73VSI.js";
import "./chunk-EWN7VH5J.js";
import { A as n, F as o, Q as p, T as r, p as s, q as t, u } from "./chunk-L26IDQ3S.js";
import { d as v } from "./chunk-HFCGIUM3.js";
import "./chunk-R7R6YKHH.js";
import "./chunk-JPJB2LUO.js";
import "./chunk-G7DFYPEP.js";
import "./chunk-JDZN5XQZ.js";
import "./chunk-QG56HPWB.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-465FAI4E.js";
import "./chunk-KBIIUWAQ.js";
import "./chunk-6R4OMS7L.js";
import "./chunk-5WUPSKXB.js";
import "./chunk-7POM45SP.js";
import "./chunk-PZ4QCT6Y.js";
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
var U = "QianchuiBailianPanel#宝剑锋从磨砺出，梅花香自苦寒来";
function H(w) {
  w.bus.on("twitchgift:hammer", (x) => W(w, x));
}
function W(z, J) {
  z.addStyle("css/m/ttb.css");
  let K = J.env.t,
    M = n({
      tieuDe: K("#千锤百炼"),
      x: 53,
      y: 77,
      w: 518,
      h: 592,
      tieuDeW: 300,
      ten: "ttb-chuy",
      onDong: () => J.win.close(),
    }),
    R = M.el;
  g(R, "chuy-nen", 73, 116, 478, 468);
  let V = h(
    R,
    v(K(U))
      .map((ab) => ab.text)
      .join(""),
    "ttb-trang ttb-giua ttb-slab",
    83,
    144,
    458,
    75,
  );
  (J.movie.node.classList.add("ttb-bua"),
    t(J.movie.node, { x: 188 - 87.5, y: 361 - 92.5 }),
    R.append(J.movie.node));
  let X = k(R, 158, 315),
    Z = o({
      kieu: "nho",
      x: 124,
      y: 398,
      w: 126,
      h: 40,
      khe: { y: 20 },
      vao: R,
      onBam: () => J.onPut(),
    }),
    a0 = (ab) =>
      String(ab || "")
        .replace(/[:：]\s*$/, "")
        .trim();
  (h(R, K("#选择锻造项"), "ttb-nhan", 301.5, 261, 94, 27),
    h(R, K("#选择锻造锤"), "ttb-nhan", 301.5, 295, 94, 27));
  let a1 = h(R, "", "ttb-cam ttb-giua ttb-nho ttb-cat", 400.5, 261, 100, 27),
    a2 = h(R, "", "ttb-cam ttb-giua ttb-nho ttb-cat", 400.5, 295, 100, 27);
  (g(R, "mui", 502.5, 269.5, 20, 10), g(R, "mui", 502.5, 303.5, 20, 10));
  let a3 = (ab, ac, ad, ae) => {
    let af = t(s("button", "ttb-o-chon"), { x: 400.5, y: ab, w: 130, h: 30 });
    return (
      (af.type = "button"),
      u(af, 130, 30, { y: 4 }),
      af.addEventListener("click", () => {
        if (ac.disabled) return;
        let ag = [...ad.querySelectorAll("button")];
        p({
          neo: af,
          ds: ag.map((ah) => ({ chu: ah.textContent, onBam: () => ah.click() })),
          chon: ag.findIndex((ah) => ah.textContent === ae()),
        });
      }),
      R.append(af),
      af
    );
  };
  (a3(259.5, J.opBtn, J.list, () => a1.textContent),
    a3(293.5, J.hammerBtn, J.hammerList, () => a2.textContent));
  let a4 = k(R, 385.5, 339),
    a5 = h(R, "", "ttb-ngoc ttb-giua ttb-cat", 328.5, 404, 174, 27);
  h(R, a0(K("#锻造成功几率：")), "ttb-ngoc", 302.5, 438, 105, 27);
  let a6 = r({ x: 417.5, y: 447, w: 112, h: 8, chu: "phan-tram", vao: R }),
    a7 = i(R, "ttb-vang ttb-giua", 83, 503, 458, 54),
    a8 = o({ kieu: "to", chu: "Đúc tạo", x: 103, y: 594, vao: R, onBam: () => J.onForge() }),
    a9 = o({ kieu: "to", x: 323, y: 594, vao: R, onBam: () => J.onAuto() });
  function aa() {
    let ab = J.env.items();
    Z.datChu(J.putBtn.textContent);
    let ac = J.equip && J.shown && ab ? ab.store.slots.get(J.equip.slot) : null;
    (X.dat(ac ? ab.def(ac.id) : void 0, ac),
      (a1.textContent = J.opLabel.textContent),
      (a2.textContent = J.hammerLabel.textContent));
    let ad = ab ? ab.def(J.hammer) : void 0,
      ae = ab && J.hammer > 0 ? ab.store.countOf(J.hammer) : 0;
    (a4.dat(ad, ad ? { count: ae, quality: 1 } : null, ae <= 0),
      (a5.textContent = J.nameText.textContent));
    let af = J.rate.node.querySelector(".tg-bar-num");
    (a6.datGiaTri(parseInt(af ? af.textContent : "0", 10) || 0, 100),
      (a7.noi.textContent = J.help.textContent.replace(/\s+/g, "\x20")),
      a7.capNhat(!0),
      a8.datTat(J.forgeBtn.disabled),
      a9.datChu(J.autoBtn.textContent),
      a9.datTat(J.autoBtn.disabled),
      Z.datTat(!1));
  }
  (m(J.win.root, () => J.visible, M, aa), j(J.win.root, aa));
}
export { H as dung };
