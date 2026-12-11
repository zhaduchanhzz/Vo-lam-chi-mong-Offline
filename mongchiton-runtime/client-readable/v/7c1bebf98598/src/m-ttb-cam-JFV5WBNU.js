import { a as i, b as j, c as k, d, e as m, f as n, g as o } from "./chunk-OQS73VSI.js";
import "./chunk-EWN7VH5J.js";
import { A as p, B as q, F as r } from "./chunk-L26IDQ3S.js";
import { c, d as s } from "./chunk-HFCGIUM3.js";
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
function J(u) {
  let v = {};
  u.bus.emit("equip:m-noi", v);
  let w = (x) => x && x.orange && G(u, x.orange);
  v.ui ? w(v.ui) : u.bus.on("equip:ready", w);
}
function G(w, z) {
  w.addStyle("css/m/ttb.css");
  let A = p({
      tieuDe: c("#装备炼制"),
      x: 64,
      y: 35,
      w: 544,
      h: 677,
      tieuDeW: 300,
      ten: "ttb-cam",
      onDong: () => z.close(),
    }),
    B = A.el;
  i(B, "cam-nen", 93, 139, 504, 492);
  let H = q({
    ds: ["", ""],
    x: 102,
    y: 76,
    buoc: 239,
    vao: B,
    onChon: (a4) => {
      (z.cover.classList.contains("hidden") && z.showTab(a4), a3());
    },
  });
  ((H.nodes[1].style.width = "223px"),
    H.nodes.forEach((a4) => {
      (a4.classList.add("ttb-tab"), a4.style.setProperty("--mk-khe-y", "0px"));
    }));
  let I = k(B, "", 113, 154, 457, 50),
    K = k(B, "", 238, 239, 341, 125),
    M = j(B, "", "ttb-giua ttb-sum", 150, 450, 390, 27),
    Q = r({
      kieu: "nho",
      x: 111,
      y: 235,
      w: 102,
      h: 35,
      khe: { y: 15 },
      vao: B,
      onBam: () => z.onPut(),
    }),
    T = n(B, 132, 285),
    U = j(B, "", "ttb-nhan ttb-giua", 127, 508, 70, 27),
    V = n(B, 132, 535),
    X = j(B, "", "ttb-ngoc", 217, 529.5, 114, 27),
    Z = j(B, "", "ttb-so ttb-giua", 341, 531, 222, 22),
    a0 = j(B, "", "ttb-ngoc", 217, 564.5, 115, 27),
    a1 = j(B, "", "ttb-so ttb-giua", 342, 566, 221, 22),
    a2 = r({ kieu: "to", x: 233, y: 637, vao: B, onBam: () => z.onStart() });
  function a3() {
    let a4 = z.def;
    (H.datChon(z.tab),
      H.datChu(0, c("#橙装打造")),
      H.datChu(1, c("#橙装属性重置")),
      d(I.noi, s(a4.notes()), !0),
      d(K.noi, s(a4.steps())),
      I.capNhat(!0),
      K.capNhat(!0),
      d(M, s(a4.sum()), !0, !1),
      Q.datChu(z.putBtn.textContent));
    let a5 = z.items.store;
    (T.dat(z.equipFace.def, z.equipFace.inst), (U.textContent = z.tab === 0 ? "Tinh luyện" : ""));
    let a6 = a5.countOf(a4.material),
      a7 = a5.def(a4.material);
    V.dat(a7, a7 ? { count: a6, quality: 1 } : null, a6 <= 0);
    let a8 = s(c(a4.cost, ["", a5.nameOf(a4.material), "", 100]))
        .map((ab) => ab.text)
        .join("")
        .split("\x0a"),
      a9 = (ab, ac, ad) => {
        let ae = (ab || "").indexOf(":");
        ((ac.textContent = ae < 0 ? ab || "" : ab.slice(0, ae)),
          (ad.textContent = ae < 0 ? "" : ab.slice(ae + 1).trim()));
      };
    (a9(a8[0], X, Z), a9(a8[1], a0, a1));
    let aa = !z.cover.classList.contains("hidden");
    (a2.datChu(z.startBtn.textContent), a2.datTat(z.startBtn.disabled || aa), Q.datTat(aa));
  }
  (o(z.root, () => z.visible, A, a3), m(z.root, a3));
}
export { J as dung };
