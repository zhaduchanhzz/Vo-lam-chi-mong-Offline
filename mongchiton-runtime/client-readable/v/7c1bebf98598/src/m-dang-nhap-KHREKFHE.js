import { b as c, d, e, f, i as g } from "./chunk-AF7YNM7Y.js";
import { A as i, C as j, F as l, ea as n, p as o, q } from "./chunk-L26IDQ3S.js";
import { b as r } from "./chunk-4MXPQOSL.js";
import "./chunk-QZCL2KT6.js";
import { b as s, d as t } from "./chunk-RHQ63NIH.js";
import "./chunk-4R5XLBLK.js";
import "./chunk-MBGQJ7I7.js";
import "./chunk-VX66INII.js";
import "./chunk-7L5GGQ6D.js";
import "./chunk-2FIECZBC.js";
import "./chunk-JFBACHMP.js";
import { N as v, u } from "./chunk-DIDV7LM4.js";
import "./chunk-AW75MBJ3.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-ZLX4FFQG.js";
import "./chunk-NP2TEURA.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import { A as w } from "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var T = ["Kênh ", " vắng người: vào nhanh, ít giật. Kênh xếp càng về cuối càng đông."];
function V(x, y) {
  let z = x.closest(".lg-screen") || x;
  z.insertBefore(y, [...z.children].find((F) => F.classList.contains("lg-alerts")) || null);
}
var p = class {
  constructor(x, z, F, J = {}) {
    let Q = J.phoneOK !== !1,
      R = typeof J.onBlocked == "function" ? J.onBlocked : () => {};
    ((this.nen = o("div", "mk-dn-nen")),
      V(x, this.nen),
      (this.screen = x.closest(".lg-screen")),
      this.screen?.classList.add("mk-dn-co-kenh"),
      (this.w = i({
        tieuDe: "Mời chọn kênh",
        x: 230,
        y: 78,
        w: 820,
        h: 560,
        tieuDeW: 327,
        onDong: () => this.back && this.back(),
      })),
      (this.w.el.style.zIndex = "0"),
      this.w.el.classList.remove("hidden"),
      (this.w.nutDong.hidden = !0),
      V(x, this.w.el),
      (this.node = this.w.el));
    let W = q(o("img", "mk-dn-tuoi"), { x: 20, y: 16, w: 230, h: 55 });
    if (((W.src = v.age.set[0][0]), (W.alt = v.age.alt), this.w.el.append(W), J.tenMay)) {
      let a2 = q(o("div", "mkm-dau", J.tenMay), { x: 264, y: 130, w: 600, h: 34 });
      (J.taiKhoan && a2.append(o("small", "", "·\x20" + J.taiKhoan)), this.w.el.append(a2));
    }
    ((this.lien = o("button", "mkm-lien hidden", "Đổi máy chủ")),
      (this.lien.type = "button"),
      q(this.lien, { x: 880, y: 130, w: 136, h: 34 }),
      this.lien.addEventListener("click", () => this.back && this.back()),
      this.w.el.append(this.lien),
      j({ x: 254, y: 174, w: 772, h: 320, vao: this.w.el }),
      (this.cells = []),
      (this.selected = null));
    let X = [];
    for (let a3 = 0; a3 < z.length; a3 += 2) X.push(z.slice(a3, a3 + 2));
    let Y = J.vuaChoi > 0 ? J.vuaChoi : -1,
      a0 = (a4) => (a4.channel !== void 0 ? a4.channel : a4.id);
    this.list = n({
      x: 266,
      y: 186,
      w: 755,
      h: 296,
      dongCao: 90,
      khe: 10,
      kieu: "tron",
      ds: X,
      vao: this.w.el,
      veDong: (a4, a5, a6) => {
        a4.forEach((a7, a8) => {
          let a9 = s(a7),
            aa = u[a7.status] || u[1],
            ab = t(a7, Q),
            ac = a0(a7) === Y,
            ad = [];
          (ac && ad.push({ chu: "Vừa chơi", lop: "vua" }),
            a7.mobile && ad.push({ chu: "Điện thoại", lop: "dt" }));
          let ae = a9 ? 4 : Math.min(4, Math.max(1, a7.status | 0)),
            af = d({
              x: a8 * 370,
              y: 0,
              w: 356,
              h: 90,
              ten: a7.name,
              lop: c[ae],
              tt: a9 ? u[4].text : aa.text,
              nhan: ad,
              tat: a9 || ab,
            });
          (af.classList.add("mk-kenh"), ab && af.classList.add("is-chi-dt"), e(af, f(ae)));
          let ag = { row: a7, cell: af, full: a9, blocked: ab, laVua: ac };
          (af.addEventListener("click", () => {
            ab ? R(a7) : a9 || (this.select(ag), F(a7));
          }),
            this.cells.push(ag),
            a6.append(af));
        });
      },
    });
    let a1 = (a4) => !a4.full && !a4.blocked;
    (this.cells.length > 0 &&
      this.select(
        this.cells.find((a4) => a4.laVua && a1(a4)) ||
          this.cells.find(a1) ||
          this.cells.find((a4) => !a4.blocked) ||
          this.cells[0],
      ),
      this.w.el.append(g({ x: 264, y: 504 }, T[0], T[1])),
      (this.ok = l({
        chu: "Xuất Chiến Giang Hồ",
        kieu: "vang",
        x: 490,
        y: 548,
        w: 300,
        h: 65,
        vao: this.w.el,
        onBam: () => {
          this.selected && this.selected.blocked
            ? R(this.selected.row)
            : this.selected && !this.selected.full && F(this.selected.row);
        },
      })));
  }
  ["select"](x) {
    (this.selected && this.selected.cell.classList.remove("is-chon"),
      (this.selected = x),
      x.cell.classList.add("is-chon"));
  }
  ["setBack"](x) {
    ((this.back = x), this.lien.classList.remove("hidden"));
  }
  ["destroy"]() {
    (this.screen?.classList.remove("mk-dn-co-kenh"), this.nen.remove(), this.w.huy());
  }
};
function G(x) {
  return new Promise((y) => {
    let z = document.createElement("link");
    ((z.rel = "stylesheet"),
      (z.href = w(x)),
      (z.onload = z.onerror = () => y()),
      document.head.appendChild(z));
  });
}
async function Z() {
  (await Promise.all([G("css/m/dang-nhap.css"), G("css/m/the-may.css")]), r("ChannelPanel", p));
}
export { T as GOI_Y_KENH, p as MChannelPanel, Z as dung };
