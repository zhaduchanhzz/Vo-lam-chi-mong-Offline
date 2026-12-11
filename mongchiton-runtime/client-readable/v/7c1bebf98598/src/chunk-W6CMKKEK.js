import {
  B as c,
  D as d,
  F as e,
  T as i,
  U,
  da as j,
  ea as k,
  p as l,
  q as m,
  r as n,
  s as o,
  t as p,
  u as q,
  z as r,
} from "./chunk-L26IDQ3S.js";
import { b as s, d as t } from "./chunk-SJH4PNTV.js";
import { a as u, b as v, c as w } from "./chunk-E7IVD3HZ.js";
import { a as y } from "./chunk-QNHFWYD3.js";
import { i as F } from "./chunk-M2HFZX25.js";
var J = (() => {
    let V = {};
    for (let Y = 0; Y < 6; Y++)
      ((V[1 + Y] = [304.5, 152 + 72 * Y]), (V[7 + Y] = [629.5, 152 + 72 * Y]));
    return ((V[13] = [468.5, 512]), (V[14] = [360.5, 584.5]), V);
  })(),
  T = 1.6;
function O(V, Y, a0, a1, a2, a3) {
  let a4 = m(l("div", "mnv-i mnv-i-" + Y), { x: a0, y: a1, w: a2, h: a3 });
  return (V.append(a4), a4);
}
function x(V, Y, a0, a1, a2, a3, a4) {
  let a5 = m(l("div", "mnv-t " + (a0 || ""), Y), { x: a1, y: a2, w: a3, h: a4 });
  return (V.append(a5), a5);
}
function Q(V) {
  (O(V, "nen", 293, 141, 880, 516), O(V, "trai", 293, 141, 404, 516));
  let Y = m(l("div", "mnv-hinh"), { x: 498 - 115 * T, y: 480 - 260 * T, w: 0, h: 0 });
  Y.style.transform = "scale(" + T + ")";
  let a0 = m(l("div", "mnv-trang-bi"), { x: 0, y: 0, w: 0, h: 0 });
  return (V.append(Y, a0), { hinhNv: Y, trangBi: a0 });
}
function Z(V, Y, a0, a1 = {}) {
  let a2 = [],
    a3 = a1.dongCao || 37;
  return (
    k({
      x: Y,
      y: a1.y || 229,
      w: 225 + j + 4,
      h: a1.h || 222,
      dongCao: a3,
      ds: a0,
      vao: V,
      veDong: (a4, a5, a6) => {
        a6.classList.add("mnv-dong");
        let a7 = l("span", "mnv-dong-nhan", a4.nhan);
        if ((a6.append(a7), a4.kieu === "thanh")) {
          let a8 = i({ x: a1.thanhX || 112, y: (a3 - 8) / 2, giaTri: 0, toiDa: 1, vao: a6 });
          a2[a5] = { datChu: () => {}, thanh: a8 };
        } else {
          let a9 = l("span", "mnv-dong-gt");
          (a6.append(a9),
            (a2[a5] = {
              el: a9,
              datChu: (aa, ab) => {
                ((a9.textContent = aa), (a9.dataset.mau = ab || a4.kieu || "chu"));
              },
            }));
        }
      },
    }),
    a2
  );
}
function nn(V) {
  let Y = r({ ten: "mnv-so", an: !0 }),
    a0 = m(l("div", "mnv-abs"), { x: V.x, y: V.y, w: 305, h: 421 });
  (Y.append(a0), O(a0, "so-nen", -3.75, 0, 312.5, 421), O(a0, "so-tieu-de", 47, 0, 212, 60));
  let a1 = m(l("div", "mnv-so-td"), { x: 47, y: 9, w: 212, h: 42 }),
    a2 = n("Tăng sức mạnh", "tieu-de");
  (a1.append(a2), a0.append(a1));
  let a3 = x(a0, "", "mnv-ngoc mnv-giua", 0, 80, 305, 27),
    a4 = x(a0, "0", "mnv-so-gt mnv-giua", 35, 133, 236, 27),
    a5 = p(q(l("button", "mk-close mnv-so-dong"), 80, 80));
  ((a5.type = "button"),
    a5.setAttribute("aria-label", "Đóng"),
    m(a5, { x: 261, y: -4 }),
    a0.append(a5));
  let a6 = "",
    a7 = 0,
    a8 = () => {
      a4.textContent = a6 === "" ? "0" : a6;
    },
    a9 = () => Y.classList.add("hidden");
  a5.addEventListener("click", a9);
  let aa = (ac, ad, ae, af) => {
      let ag = p(
        q(l("button", "mnv-phim" + (/^\d$/.test(ac) ? " mnv-phim-so" : ""), ac), 68, 39, {
          x: 16,
          y: 15,
        }),
      );
      ((ag.type = "button"),
        m(ag, { x: ad, y: ae, w: 68, h: 39 }),
        ag.addEventListener("click", af),
        a0.append(ag));
    },
    ab = [35, 119, 203];
  for (let ac = 1; ac <= 9; ac++)
    aa(String(ac), ab[(ac - 1) % 3], 186 + 54 * Math.floor((ac - 1) / 3), () => {
      let ad = (a6 + ac).replace(/^0+/, "");
      ((a6 = String(Math.min(Number(ad), a7))), a8());
    });
  return (
    aa("Xoá", ab[0], 348, () => {
      ((a6 = a6.slice(0, -1)), a8());
    }),
    aa("0", ab[1], 348, () => {
      a6 !== "" && ((a6 = String(Math.min(+(a6 + "0"), a7))), a8());
    }),
    aa(y["确定"], ab[2], 348, () => {
      (a9(), V.onDongY(Number(a6) || 0));
    }),
    {
      el: Y,
      mo(ad, ae, af = 0, ag = "") {
        (ag && o(a2, ag),
          (a3.textContent = ""),
          a3.append(l("span", "", ad + ":\x20"), l("span", "mnv-vang", String(ae))),
          (a7 = Math.max(0, ae)),
          (a6 = af > 0 ? String(Math.min(af, a7)) : ""),
          a8(),
          Y.classList.remove("hidden"),
          F(Y));
      },
      an: a9,
    }
  );
}
function tn(V) {
  let Y = r({ ten: "mnv-khac", an: !0 });
  ((Y.dataset.stack = "none"), (Y.style.zIndex = "56"));
  let a0 = m(l("div", "mnv-abs"), { x: 0, y: 0, w: 1280, h: 720 });
  (a0.addEventListener("pointerdown", () => Y.classList.add("hidden")), Y.append(a0));
  let a1 = d({ x: 645, y: 163, w: 350, h: 542, kieu: "toi", vao: Y });
  a1.addEventListener("pointerdown", (a9) => a9.stopPropagation());
  let a2 = (a9) => a9 - 645,
    a3 = (a9) => a9 - 163,
    a4 = (a9, aa = 27) => {
      let ab = m(l("div", "mnv-khac-dong"), { x: a2(665), y: a3(a9), w: 310, h: aa });
      a1.append(ab);
    };
  x(a1, y["战纹属性"], "mnv-ngoc", a2(665), a3(173), 310, 27);
  let a5 = [];
  (["攻击增强比例", "伤害反弹比例", "忽视防御比例", "伤害减免比例"].forEach((a9, aa) => {
    let ab = 200 + 27 * aa;
    (a4(ab, aa === 3 ? 54 : 27),
      x(a1, y[a9], "mnv-cam", a2(665), a3(ab), 170, 27),
      a5.push([
        x(a1, "", "mnv-trang mnv-phai mnv-so", a2(835), a3(ab), 55, 27),
        x(a1, "", "mnv-xanh mnv-phai mnv-so", a2(890), a3(ab), 55, 27),
      ]));
  }),
    x(a1, y["抵抗加成"], "mnv-ngoc", a2(665), a3(345), 310, 27));
  let a6 = [
    "爆击伤害减免比例",
    "暗器伤害减免比例",
    "抵抗对方暗器几率",
    "抵抗对方弓箭几率",
    "抵抗丹田武学几率",
  ].map((a9, aa) => {
    let ab = 372 + 27 * aa;
    return (
      a4(ab),
      x(a1, y[a9], "mnv-cam", a2(665), a3(ab), 170, 27),
      x(a1, "", "mnv-trang mnv-phai mnv-so", a2(835), a3(ab), 55, 27)
    );
  });
  (x(a1, y["拥有声望点数"], "mnv-ngoc", a2(665), a3(517), 310, 27),
    a4(544),
    x(a1, y["襄阳城战声望"], "mnv-cam", a2(665), a3(544), 170, 27));
  let a7 = x(a1, "", "mnv-trang mnv-phai mnv-so", a2(835), a3(544), 110, 27);
  e({
    kieu: "nho",
    chu: y["城战声望商店"],
    x: a2(665),
    y: a3(645),
    w: 150,
    tat: !V.onShop,
    khe: { x: 10 },
    onBam: () => V.onShop && V.onShop(),
    vao: a1,
  });
  let a8 = e({
    kieu: "nho",
    chu: y["MyConsort#弹出详细资料"],
    x: a2(825),
    y: a3(645),
    w: 150,
    khe: { x: 10 },
    onBam: () => V.onDetail && V.onDetail(),
    vao: a1,
  });
  return (
    V.onDetail || a8.classList.add("hidden"),
    {
      el: Y,
      get mo() {
        return !Y.classList.contains("hidden");
      },
      dat(a9, aa, ab) {
        (a5.forEach(([ac, ad], ae) => {
          ((ac.textContent = a9 && a9[2 * ae] > 0 ? "+" + a9[2 * ae] + "%" : ""),
            (ad.textContent = a9 && a9[2 * ae + 1] > 0 ? "+" + a9[2 * ae + 1] + "%" : ""));
        }),
          a6.forEach((ac, ad) => (ac.textContent = s((aa || [])[ad] || 0))),
          (a7.textContent = String(ab || 0)));
      },
      hien() {
        Y.classList.remove("hidden");
      },
      an() {
        Y.classList.add("hidden");
      },
    }
  );
}
function an() {
  let V = r({ ten: "mnv-bo", an: !0 });
  ((V.dataset.stack = "none"), (V.style.zIndex = "56"));
  let Y = m(l("div", "mnv-abs"), { x: 0, y: 0, w: 1280, h: 720 });
  (Y.addEventListener("pointerdown", () => V.classList.add("hidden")), V.append(Y));
  let a0 = d({ x: 667, y: 10, w: 470, h: 700, kieu: "toi", vao: V });
  (a0.addEventListener("pointerdown", (a2) => a2.stopPropagation()),
    x(a0, u["【组合套装自动激活效果列表】"], "mnv-cam mnv-giua", 20, 10, 430, 27));
  let a1 = k({
    x: 20,
    y: 47,
    w: 430 + j + 4,
    h: 643,
    dongCao: 27,
    kieu: "tron",
    ds: [],
    vao: a0,
    veDong: (a2, a3, a4) => {
      a4.classList.add("mnv-bo-dong");
      for (let a5 of a2) {
        let a6 = l("span", "", a5.text);
        ((a6.dataset.mau = a5.mau), a4.append(a6));
      }
    },
  });
  return (
    a1.el.classList.add("mnv-bo-ds"),
    {
      el: V,
      hien(a2) {
        let a3 = [],
          a4 = !1;
        for (let a5 of w(a2)) {
          let a6 = a5[0].color;
          if (a5.length === 2) {
            let a7 = a6 === "#ffff00";
            a3.push([
              { text: a5[0].text, mau: a7 ? "vang" : "ngoc" },
              { text: "\x20" + a5[1].text, mau: a7 ? "xanh" : "xam" },
            ]);
          } else
            a6 === "#b0e0e6"
              ? (a3.push([{ text: a5[0].text, mau: a4 ? "vang" : "cam" }]), (a4 = !0))
              : a3.push([{ text: a5[0].text, mau: a6 === "#5c5c5c" ? "toi" : "xanh" }]);
        }
        (a1.datDs(a3), V.classList.remove("hidden"));
      },
      an() {
        V.classList.add("hidden");
      },
    }
  );
}
var z = {
    "cp-fdetail-head": 38,
    "cp-fdetail-note": 34,
    "cp-fdetail-line": 34,
    "cp-fdetail-none": 32,
  },
  G = 10;
function R(V) {
  let Y = 0,
    a0 = r({ ten: "mnv-ct", an: !0 });
  ((a0.dataset.stack = "none"), (a0.style.zIndex = "57"));
  let a1 = m(l("div", "mnv-abs"), { x: 0, y: 0, w: 1280, h: 720 });
  (a1.addEventListener("pointerdown", () => V.close()), a0.append(a1));
  let a2 = d({ x: 330, y: 10, w: 620, h: 700, kieu: "toi", vao: a0 });
  (a2.addEventListener("pointerdown", (a5) => a5.stopPropagation()),
    x(a2, y["MyConsort#弹出详细资料"], "mnv-cam mnv-giua", 20, 10, 530, 27));
  let a3 = p(q(l("button", "mk-close mnv-ct-nut"), 80, 80));
  ((a3.type = "button"),
    a3.setAttribute("aria-label", "Đóng"),
    m(a3, { x: 576, y: -4 }),
    a3.addEventListener("click", () => V.close()),
    a2.append(a3));
  let a4 = k({
    x: 20,
    y: 60,
    w: 580 + j,
    h: 630,
    rong: 552,
    thanh: { x: 580, y: 20, h: 610 },
    dongCao: 34,
    kieu: "tron",
    ds: [],
    vao: a2,
    veDong: (a5, a6, a7) => {
      (a7.classList.add("mnv-ct-dong", ...a5.cls.replace(/cp-fdetail-/g, "mnv-ct-").split("\x20")),
        a7.classList.toggle("mnv-ct-cuoi", !!a5.cuoi),
        a7.classList.toggle(
          "mnv-ct-tiep",
          a5.cls === "cp-fdetail-line" &&
            a4.rows.length > 0 &&
            a4.rows[a4.rows.length - 1].classList.contains("mnv-ct-line"),
        ));
      let a8 = z[a5.cls] + (a5.cls === "cp-fdetail-line" && a5.sub ? 20 : 0) + (a5.cuoi ? G : 0);
      ((a7.style.height = a8 + "px"),
        a7.append(l("span", "mnv-ct-trai", a5.left)),
        a5.sub && a7.append(l("span", "mnv-ct-phu", a5.sub)),
        a5.right !== void 0 && a7.append(l("span", "mnv-ct-phai", a5.right)),
        (Y += a8));
    },
  });
  return (
    a4.el.classList.add("mnv-ct-ds"),
    {
      el: a0,
      get mo() {
        return !a0.classList.contains("hidden");
      },
      hien() {
        ((Y = 0),
          a4.datDs(t(V.lines), !0),
          a4.vs.update(Y, !0),
          a0.classList.remove("hidden"),
          F(a0));
      },
      an() {
        a0.classList.add("hidden");
      },
    }
  );
}
function en(V) {
  let Y = R(V),
    a0 = (a1, a2) => {
      let a3 = V[a1].bind(V);
      V[a1] = (...a4) => {
        let a5 = a3(...a4);
        return (a2(), a5);
      };
    };
  return (
    a0("render", () => {
      V.visible && (V.root.classList.add("mnv-an"), Y.hien());
    }),
    a0("close", () => Y.an()),
    Y
  );
}
function on(V, Y) {
  let a0 = U({ x: 560, y: 151, cap: 1, vao: V });
  return (
    (a0.el.dataset.vlTap = "1"),
    a0.el.classList.add("mnv-sao-cham"),
    q(a0.el, 58, 57, { x: 10, y: 6 }),
    a0.el.addEventListener("click", Y),
    { el: a0.el, dat: (a1) => a0.datCap(v(a1) + 1) }
  );
}
function sn(V, Y, a0, a1) {
  let a2 = m(l("div", "mnv-the"), { x: 0, y: 0, w: 0, h: 0 });
  V.append(a2);
  let a3 = (a5) => (a5.textContent || "").trim(),
    a4 = 70;
  return {
    get buoc() {
      return a4;
    },
    dung() {
      a2.textContent = "";
      let a5 = Y().filter((a9) => !a9.classList.contains("hidden")),
        a6 = a0().filter((a9) => !a9.classList.contains("hidden")),
        a7 = c({
          ds: a5.length ? a5.map(a3) : [y["基础"]],
          x: 104,
          y: 142,
          kieu: "trai",
          vao: a2,
          onChon: (a9) => {
            (a1(a5[a9]), a7.datChon(0));
          },
        });
      a4 = a7.buoc;
      let a8 = c({
        ds: a6.length ? a6.map(a3) : [y["角色"]],
        x: a6.length > 2 ? 369 : 459.5,
        y: 84,
        kieu: "ngang",
        vao: a2,
        onChon: (a9) => {
          (a1(a6[a9]), a8.datChon(0));
        },
      });
    },
  };
}
export { O as a, x as b, Q as c, Z as d, nn as e, tn as f, an as g, en as h, on as i, sn as j };
