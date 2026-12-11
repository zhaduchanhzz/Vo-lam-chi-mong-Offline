import {
  A as c,
  B as d,
  C as e,
  E as g,
  F as h,
  G as i,
  L as k,
  T as l,
  ba as m,
  ea as n,
  p as o,
  q as p,
  r as q,
  t as s,
  u as t,
  z as u,
} from "./chunk-L26IDQ3S.js";
import {
  f as w,
  g as x,
  h as y,
  i as z,
  j as B,
  k as C,
  m as D,
  n as E,
  o as F,
  p as G,
  r as I,
  t as L,
  u as M,
} from "./chunk-3LTENEVM.js";
import { q as N } from "./chunk-XUEWC4VW.js";
import { d as O } from "./chunk-6R4OMS7L.js";
import { i as Q } from "./chunk-M2HFZX25.js";
import { a as S } from "./chunk-22EERFU2.js";
var lt = {
    green: "mkm-xanh",
    orange: "mkm-vang",
    yellow: "mkm-vang",
    gold: "mkm-vang",
    white: "mkm-trang",
    red: "mkm-do",
  },
  Rt = 9,
  _t = 1.33,
  Xt = M.title,
  A = (T, U, V, W, X, a0) => {
    let a1 = p(o("div", "mkm-i mkm-i-" + U), { x: V, y: W, w: X, h: a0 });
    return (T.append(a1), a1);
  },
  r = (T, U, V, W, X, a0, a1) => {
    let a2 = p(o("div", "mkm-t " + (V || ""), U), { x: W, y: X, w: a0, h: a1 });
    return (T.append(a2), a2);
  },
  zt = (T) => {
    let U = T.root.querySelector(".wp-tabs > button");
    return !(U && !U.classList.contains("is-down"));
  };
function H(T, U, V) {
  let W = T[U].bind(T);
  T[U] = (...X) => {
    let a0 = W(...X);
    return (V(...X), a0);
  };
}
function j(T, U) {
  T.replaceChildren();
  for (let [V, W] of U) {
    let X = /mr-c-(\w+)/.exec(W || "");
    String(V)
      .split("\x0a")
      .forEach((a0, a1) => {
        (a1 > 0 && T.append(document.createElement("br")),
          a0 !== "" && T.append(o("span", (X && lt[X[1]]) || "", a0)));
      });
  }
}
var $t = (T) => T.map(([U, V]) => [String(U).replace(/\n(?!$)/g, "\x20"), V]);
function qt(T) {
  let U = o("span", "mkm-vua", T.textContent);
  (T.replaceChildren(U), Ot.push([T, U]) === 1 && queueMicrotask(Vt));
}
var Ot = [];
function Vt() {
  let T = Ot.splice(0),
    U = T.map(([V, W]) => [W.offsetWidth, V.clientWidth, getComputedStyle(V).textAlign]);
  T.forEach(([, V], W) => {
    let [X, a0, a1] = U[W];
    X > a0 &&
      a0 > 0 &&
      ((V.style.transform = "scaleX(" + a0 / X + ")"),
      (V.style.transformOrigin =
        a1 === "center" ? "" : /right|end/.test(a1) ? "100% 50%" : "0 50%"));
  });
}
function It(T, U, V, W, X, a0, a1) {
  let a2 = p(o("div", "mkm-cell"), { x: V, y: W, w: X, h: a0 }),
    a3 = o("span", "mkm-cell-nhan", U),
    a4 = o("span", "mkm-cell-so", "0");
  return (
    a2.append(a3, a4),
    T.append(a2),
    a1 != null && (a2.style.paddingLeft = a1 + "px"),
    { el: a2, dat: (a5) => (a4.textContent = String(a5)) }
  );
}
function ht(T, U, V, W, X, a0, a1) {
  let a2 = [];
  return (
    U.forEach(([a3, a4], a5) => a2.push(It(T, E[a5], a3, W, a4, a0, a1))),
    V.forEach(([a3, a4], a5) => a2.push(It(T, E[4 + a5], a3, X, a4, a0, a1))),
    (a3) => a2.forEach((a4, a5) => a4.dat((a3 && a3[a5]) || 0))
  );
}
function jt(T) {
  let U = {};
  T.bus.emit("attr:m-noi", U);
  let V = {};
  if ((T.bus.emit("meridian:m-noi", V), !U.panel || !V.venation)) return;
  T.addStyle("css/m/kinh-mach.css");
  let { panel: W } = U,
    { venation: X, cx: a0 } = V,
    a1 = Pt(W, X, a0);
  (Wt(X, a0), Qt(X, a0), Ft(X, a0, a1));
}
function tn(T, U) {
  let V = U.view("meridian");
  return V ? (T.addStyle("css/m/kinh-mach.css"), Pt(U.panel, V.m.page, V.m.cx), !0) : !1;
}
function Pt(T, U, W) {
  let X = c({
    tieuDe: "Thuộc tính",
    x: 86,
    y: 51,
    w: 1108,
    h: 625,
    tieuDeW: 385,
    ten: "mkm-win",
    onDong: () => T.close(),
  });
  (e({ x: 94, y: 132, w: 1088, h: 534, vao: X.el }), A(X.el, "nen", 291, 141, 880, 516));
  let a0 = p(o("div", "mkm-the"), { x: 0, y: 0, w: 0, h: 0 });
  X.el.append(a0);
  let a1 = null,
    a2 = [],
    a3 = () => {
      ((a0.textContent = ""),
        (a2 = [...T.root.querySelectorAll(".cp-menu > .cp-menu-btn")].filter(
          (ax) => !ax.classList.contains("hidden"),
        )));
      let au = [...T.root.querySelectorAll(".wp-tabs > button")].filter(
          (ax) => !ax.classList.contains("hidden"),
        ),
        av = (ax) => (ax.textContent || "").trim();
      a1 = d({
        ds: a2.map(av),
        x: 104,
        y: 142,
        kieu: "trai",
        vao: a0,
        onChon: (ax) => a2[ax] && a2[ax].click(),
      });
      let aw = d({
        ds: au.map(av),
        x: au.length > 2 ? 369 : 459.5,
        y: 84,
        kieu: "ngang",
        vao: a0,
        onChon: (ax) => {
          (au[ax].click(), aw.datChon(0));
        },
      });
      aw.datChon(
        Math.max(
          0,
          au.findIndex((ax) => ax.classList.contains("is-down")),
        ),
      );
    },
    a4 = [];
  for (let au = 0; au < 9; au++) {
    let av = h({
      kieu: "nho",
      chu: "",
      x: 302,
      y: 152 + 50 * au,
      onBam: () => U.select(au),
      vao: X.el,
      khe: { y: au === 0 ? 4 : 10 },
    });
    (av.classList.add("mkm-menu"), a4.push(av));
  }
  let a5 = p(o("div", "mkm-abs"), { x: 0, y: 0, w: 0, h: 0 });
  X.el.append(a5);
  let a6 = A(a5, "tong-nen", 442, 152, 718, 494);
  g({ chu: "Tiến độ kinh mạch", x: 467, y: 162, w: 678, vao: a5 });
  let a7 = l({ x: 467, y: 199, w: 678, h: 8, vao: a5 });
  r(a5, y([0])[0][0].replace("\x0a", ""), "mkm-vang mkm-giua", 467, 217, 678, 27);
  let a8 = ht(
      a5,
      [
        [467, 165.8],
        [637.8, 165.8],
        [808.5, 165.8],
        [979.3, 165.8],
      ],
      [
        [467, 222.7],
        [694.7, 222.7],
        [922.3, 222.7],
      ],
      254,
      298,
      39,
      10,
    ),
    a9 = r(a5, "", "mkm-slab", 467, 357, 678, 100),
    aa = r(a5, "", "mkm-slab mkm-nho", 467, 489, 678, 66),
    ab = r(a5, "", "mkm-slab mkm-do-nhat", 467, 560, 678, 80),
    ac = h({
      kieu: "to",
      chu: D,
      x: 700,
      y: 561,
      onBam: () => U.breakPanel.open(U.cfg, U.st),
      vao: a5,
    }),
    ad = p(o("div", "mkm-abs"), { x: 0, y: 0, w: 0, h: 0 });
  (X.el.append(ad), A(ad, "chi-nen", 442, 152, 461, 494), A(ad, "bang-trang", 911, 151, 253, 497));
  let ae = p(o("div", "mkm-hinh"), { x: 466, y: 162, w: 0, h: 0 });
  ((ae.style.transform = "scale(" + _t + ")"),
    (U.chart.style.left = "0px"),
    (U.chart.style.top = "0px"),
    ae.append(U.chart),
    ad.append(ae));
  let af = p(o("div", "mkm-the-ten"), { x: 452, y: 512, w: 86, h: 37 });
  ad.append(af);
  let ag = r(ad, "", "mkm-ngoc mkm-giua", 452, 517, 86, 27),
    ah = r(ad, "", "mkm-slab mkm-trang", 452, 559, 441, 50),
    ai = r(ad, "", "mkm-slab mkm-nho mkm-thuong", 452, 607, 441, 38),
    aj = h({ kieu: "nho", chu: Xt, x: 726, y: 510, w: 166, onBam: () => U.openQihai(), vao: ad });
  aj.classList.add("mkm-khi-hai");
  let ak = "",
    al = n({
      x: 935,
      y: 160,
      w: 220,
      h: 291,
      dongCao: 43,
      kieu: "tron",
      vao: ad,
      veDong: (aw, ax, ay) => {
        (ay.classList.add("mkm-dong"),
          ax < al.xong
            ? (ay.classList.add("is-xong"), ay.append(o("span", "mkm-tick")))
            : ax > al.xong && ay.classList.add("is-chua"),
          ay.append(o("span", "mkm-dong-ten", aw.name)));
      },
      onChon: (aw) => {
        ((U.picked = aw), U.render());
      },
    });
  ((al.xong = 0), al.el.classList.add("mkm-ds"));
  let am = ["Tên huyệt", "Thuộc tính", "Chân khí cần"].map(
      (aw, ax) => (
        r(ad, aw, "mkm-reu", 925, 461.5 + 35 * ax, 90, 27),
        A(ad, "o-dien", 1014, 460 + 35 * ax, 136, 31),
        r(ad, "", "mkm-vang mkm-giua mkm-o", 1014, 460 + 35 * ax, 136, 30)
      ),
    ),
    an = h({
      kieu: "to",
      chu: G.ok,
      x: 937.5,
      y: 569,
      onBam: () => U.impact.open(U.cfg, U.st, an.node),
      vao: ad,
    }),
    ao = r(X.el, "", "mkm-slab mkm-cam", 467, 600, 678, 40);
  function ap() {
    let aw = U.woundBox && !U.woundBox.classList.contains("hidden");
    ao.textContent = aw ? (U.woundText.textContent + "\x20" + U.woundCure.textContent).trim() : "";
  }
  function aq() {
    let aw = U.cfg,
      ax = U.st;
    if (!aw || !ax) return;
    let ay = U.tier(),
      az = (ax.chanLong ? U.menuLabelsDragon : U.menuLabels).map((aG) =>
        aG.replace(/([a-zà-ỹ])(?=[A-ZĐ])/g, "$1 ").replace(/ +/g, "\x20"),
      );
    if (
      (a4.forEach((aG, aH) => {
        (aG.datChu(az[aH]), aG.classList.toggle("is-chon-menu", aH === U.branch));
      }),
      a5.classList.toggle("hidden", U.branch !== 0),
      ad.classList.toggle("hidden", U.branch === 0),
      ap(),
      U.branch === 0)
    ) {
      let aG = 0,
        aH = 0;
      for (let aL = 0; aL < 8; aL++)
        ((aG += U.doneCount(aL)), (aH += aw.branches[ay][aL].nodes.length));
      let aI = ax.chanLong ? U.tierTotal(0) : 0;
      (a7.datGiaTri(aG, aH),
        (a7.el.querySelector(".mk-thanh-chu").textContent = aI + aG + "/" + (aI + aH)),
        a8(ax.add),
        j(a9, $t(ax.chanLong ? B : z)),
        j(aa, $t(C(ax.share))));
      let aJ = !U.breakBtn.classList.contains("hidden");
      (ac.classList.toggle("hidden", !aJ),
        (a6.className = "mkm-i mkm-i-" + (aJ ? "tong-rong" : "tong-nen")));
      let aK = !U.hutiProgress.classList.contains("hidden");
      ab.textContent = aK ? U.hutiProgress.textContent + "\x0a" + U.hutiStats.textContent : "";
      return;
    }
    let aA = U.branch - 1,
      aB = aw.branches[ay][aA],
      aC = U.doneCount(aA),
      aD =
        U.picked && U.picked.branch === aA + 1 && U.picked.tier === ay
          ? U.picked
          : aB.nodes[aC] || null,
      aE = aD ? aB.nodes.indexOf(aD) : -1,
      aF = U.branch + "|" + ay + "|" + aC + "|" + aB.nodes.length;
    ((al.xong = aC),
      aF !== ak && (al.datDs(aB.nodes, ak.split("|")[0] === String(U.branch)), (ak = aF)),
      al.datChon(aE),
      al.rows.forEach((aM, aN) => aM.classList.toggle("is-ke", aN === aC)),
      aE >= 0 && al.cuonToi(aE),
      (ag.textContent = az[U.branch]),
      (af.style.width = Math.max(86, Math.round(8.6 * az[U.branch].length + 10)) + "px"),
      p(ag, { w: Math.max(86, Math.round(8.6 * az[U.branch].length + 10)) }),
      (ah.textContent = w[aA].replace(/\s*\n\s*/g, "\x20")),
      j(
        ai,
        x(aB.award ? F(aB.award.add) : "", ax.chanLong).map(([aM, aN]) => [
          aM.replace(/\n$/, "\x20"),
          aN,
        ]),
      ),
      (am[0].textContent = aD ? aD.name : ""),
      (am[1].textContent = aD ? F(aD.add) : ""),
      (am[2].textContent = aD ? String(aD.zhenqi) : ""));
    for (let aM of am) qt(aM);
    ((an.node = aD),
      an.datTat(!aD || aE !== aC || !!W.readOnly),
      aj.classList.toggle(
        "hidden",
        U.qihaiBtn.classList.contains("hidden") && U.qihaiDone.classList.contains("hidden"),
      ));
  }
  let ar = () => T.visible && !U.root.classList.contains("hidden") && zt(T);
  function as() {
    let aw = ar();
    if ((T.root.classList.toggle("mkm-an", aw), aw)) {
      X.mo || (a3(), X.hien());
      let ax = a2.findIndex((ay) => ay.classList.contains("is-down"));
      (a1.datChon(Math.max(0, ax)), aq());
    } else X.mo && (X.an(), T.visible && Q(T.root));
  }
  return (
    H(U, "render", aq),
    H(U, "renderWound", ap),
    new MutationObserver(as).observe(T.root, {
      attributes: !0,
      attributeFilter: ["class"],
      subtree: !0,
    }),
    as(),
    X
  );
}
function Wt(T, U) {
  let V = T.impact,
    W = u({ ten: "mkm-xh", an: !0 });
  (W.append(o("div", "mk-che mkm-toi")),
    A(W, "xh-nen", 409.25, 103, 461.5, 519.5),
    A(W, "xh-bang", 431, 80, 418, 501));
  let X = s(t(o("button", "mk-close mkm-xh-dong"), 80, 80));
  ((X.type = "button"),
    X.setAttribute("aria-label", "Đóng"),
    p(X, { x: 826, y: 69 }),
    X.addEventListener("click", () => V.close()),
    W.append(X));
  let a0 = [
      ["Tên huyệt", 148.5],
      ["Thuộc tính", 183.5],
      ["Chân khí cần", 218.5],
    ].map(
      ([ae, af]) => (
        r(W, ae, "mkm-ngoc", 515, af, 90, 27),
        r(W, "", "mkm-vang mkm-giua mkm-o mkm-o-xh", 604, af - 1.5, 161, 30)
      ),
    ),
    a1 = r(W, "", "mkm-slab mkm-vang mkm-deu", 443, 267, 394, 50),
    a2 = i({
      chu: "",
      x: 443,
      y: 341,
      bat: !1,
      vao: W,
      onDoi: (ae) => {
        ((V.useLuck = ae), V.render());
      },
    });
  a2.el.classList.add("mkm-tick-luck");
  let a3 = r(W, "", "mkm-cam mkm-giua mkm-ten-do", 443, 379, 72, 27),
    a4 = m({ x: 449, y: 406, vao: W }),
    a5 = 0;
  O(a4.el, () => (a5 ? { id: a5 } : null));
  let a6 = [
      ["Chân khí hiện có", 380.5],
      ["Tỷ lệ thành công", 420.5],
      ["Số lượng", 465],
    ].map(([ae, af]) => r(W, ae, "mkm-ngoc", 545, af, 110, 27)),
    a7 = r(W, "", "mkm-vang mkm-giua mkm-o mkm-o-xh", 655, 379, 182, 30),
    a8 = r(W, "", "mkm-vang mkm-giua mkm-o mkm-o-xh", 655, 419, 182, 30),
    a9 = k({
      x: 655,
      y: 459,
      w: 82,
      khe: 5,
      min: 1,
      max: Rt,
      giaTri: 1,
      vao: W,
      onDoi: (ae) => {
        ((V.luck = ae), V.render());
      },
    }),
    aa = r(W, "", "mkm-vang mkm-giua mkm-o mkm-o-xh", 655, 459, 182, 30),
    ab = h({ kieu: "to", chu: "Xác nhận", x: 540.5, y: 526, onBam: () => V.confirm(), vao: W });
  function ac() {
    let ae = V.node;
    if (!V.win.visible || !ae || !V.cfg || !V.st) return;
    let af = V.st.chanLong,
      ag = U.zhenqi.now,
      ah = U.bag ? U.bag() : null,
      ai = (ao) => (ah && ah.store ? ah.store.countOf(ao) : 0);
    ((a0[0].textContent = ae.name),
      (a0[1].textContent = F(ae.add)),
      (a0[2].textContent = String(ae.zhenqi)),
      a0[2].classList.toggle("mkm-do", ae.zhenqi > ag));
    for (let ao of a0) qt(ao);
    a1.textContent = af ? G.tipDragon : G.tip;
    let aj = !af && V.useLuck ? V.luck : 0;
    ((a7.textContent = String(ag)), (a8.textContent = Math.floor(ae.odds / 100) + aj * 5 + "%"));
    let ak = af ? V.cfg.itemLuckDragon : V.cfg.itemLuck,
      al = V.cfg.items.get(ak),
      am = ai(ak),
      an = af ? ae.itemCount : 0;
    ((a5 = ak),
      (a3.textContent = al ? al.name : ""),
      a2.el.classList.toggle("hidden", af),
      a2.datChu(G.use + "\x20[" + (al ? al.name : "") + "]"),
      a2.datBat(V.useLuck),
      a9.el.classList.toggle("hidden", af),
      (a6[2].textContent = af ? G.item.replace(/:$/, "") : "Số lượng"),
      aa.classList.toggle("hidden", !af),
      (aa.textContent = af ? (an > 0 ? String(an) : G.itemNone) : ""),
      aa.classList.toggle("mkm-do", af && an > am),
      a4.el.classList.toggle("hidden", af && an <= 0),
      a4.datDo({
        hinh: al ? N(al.icon) : "",
        so: af ? Math.min(am, an) || "" : am || "",
        tat: af ? am < an : am === 0,
      }),
      a9.datGiaTri(V.luck));
  }
  function ad() {
    let ae = V.win.visible;
    (V.win.root.classList.toggle("mkm-an", ae),
      ae && W.classList.contains("hidden")
        ? (W.classList.remove("hidden"), Q(W))
        : ae || W.classList.add("hidden"),
      ac());
  }
  (H(V, "render", ac),
    new MutationObserver(ad).observe(V.win.root, { attributes: !0, attributeFilter: ["class"] }),
    ad());
}
function Qt(T, U) {
  let V = T.breakPanel,
    W = c({
      tieuDe: "Thuộc tính",
      x: 86,
      y: 51,
      w: 1108,
      h: 625,
      tieuDeW: 385,
      ten: "mkm-lm",
      onDong: () => V.close(),
    });
  (A(W.el, "lm-nen", 104, 95, 1072, 573),
    g({ chu: I.title, x: 157, y: 117, w: 966, vao: W.el }),
    A(W.el, "lm-truc", 153.9, 156.4, 473.5, 138),
    A(W.el, "lm-chan", 665.9, 156.4, 473.5, 138),
    r(W.el, void 0 || "Trúc Long", "mkm-vang-vien mkm-giua", 551, 268, 84, 27),
    r(W.el, "Chân Long", "mkm-vang-vien mkm-giua", 1060, 269, 84, 27),
    r(W.el, I.cur.trim(), "mkm-vang mkm-giua", 131, 316, 505, 27),
    r(W.el, I.total.trim(), "mkm-slab mkm-vang mkm-giua", 646, 316, 504, 25));
  let X = ht(
      W.el,
      [
        [131, 120],
        [256, 120],
        [381, 120],
        [506, 120],
      ],
      [
        [131, 161.7],
        [297.7, 161.7],
        [464.3, 161.7],
      ],
      348,
      392,
      39,
      5,
    ),
    a0 = ht(
      W.el,
      [
        [646, 120],
        [771, 120],
        [896, 120],
        [1021, 120],
      ],
      [
        [646, 161.7],
        [812, 161.7],
        [978, 161.7],
      ],
      346,
      390,
      39,
      5,
    );
  r(W.el, I.keep + ".", "mkm-slab mkm-xanh", 131, 436, 505, 50);
  let a1 = r(W.el, "", "mkm-slab mkm-xanh", 646, 434, 480, 75);
  r(W.el, "Long châu", "mkm-vang-vien mkm-giua", 114, 554, 84, 27);
  let a2 = m({ x: 126, y: 581, vao: W.el }),
    a3 = 0;
  O(a2.el, () => (a3 ? { id: a3 } : null));
  let a4 = r(W.el, "", "mkm-slab mkm-vang", 206, 557, 520, 81),
    a5 = h({ kieu: "to", chu: I.title, x: 829, y: 571, onBam: () => V.confirm(), vao: W.el });
  function a6() {
    let a8 = T.cfg,
      a9 = T.st;
    if (!V.win.visible || !a8 || !a9) return;
    X(a9.add);
    let aa = [0, 0, 0, 0, 0, 0, 0];
    for (let ad of a8.branches[1])
      for (let ae of [...ad.nodes, ...(ad.award ? [{ add: ad.award.add }] : [])])
        ae.add.forEach((af, ag) => (aa[ag] += af));
    (a0(aa), (a1.textContent = I.skill.replace(/\n/g, "\x20")));
    let ab = U.bag ? U.bag() : null,
      ac = a8.items.get(a8.itemLongChau);
    ((a3 = a8.itemLongChau),
      a2.datDo({
        hinh: ac ? N(ac.icon) : "",
        so: ab && ab.store ? ab.store.countOf(a8.itemLongChau) : "",
      }),
      j(
        a4,
        L(a8.breakLongChau, String(a8.breakZhenqi), 100).map(([af, ag]) => [
          af,
          ag.replace("mr-c-blue50", "mr-c-green"),
        ]),
      ),
      a5.datTat(V.busy));
  }
  function a7() {
    let a8 = V.win.visible;
    (V.win.root.classList.toggle("mkm-an", a8),
      a8 && !W.mo ? W.hien() : !a8 && W.mo && W.an(),
      a6());
  }
  (H(V, "refresh", a6),
    H(V, "onResult", () => a5.datTat(V.busy)),
    new MutationObserver(a7).observe(V.win.root, { attributes: !0, attributeFilter: ["class"] }),
    a7());
}
function Ft(T, U, V) {
  let W = T.qihaiPanel,
    X = 409.25,
    a0 = 165,
    a1 = u({ ten: "mkm-kh", an: !0 });
  (a1.append(o("div", "mk-che mkm-toi")),
    A(a1, "pb-nen", X, a0, 461.5, 390.5),
    A(a1, "pa-tieu", X + 96.75, a0 - 24.5, 268, 60));
  let a2 = p(o("div", "mkm-tieu-hop"), { x: X + 96.75, y: a0 - 24.5, w: 268, h: 60 });
  (a2.append(q(M.title, "tieu-de")), a1.append(a2));
  let a3 = s(t(o("button", "mk-close mkm-xh-dong"), 80, 80));
  ((a3.type = "button"),
    a3.setAttribute("aria-label", "Đóng"),
    p(a3, { x: X + 414.75, y: a0 - 32 }),
    a3.addEventListener("click", () => W.close()),
    a1.append(a3));
  let a4 = r(a1, "", "mkm-slab mkm-pre mkm-trang", X + 31, a0 + 50, 400, 75),
    a5 = r(a1, "", "mkm-slab mkm-trang", X + 31, a0 + 138, 400, 25),
    a6 = r(a1, "", "mkm-slab mkm-trang", X + 31, a0 + 176, 400, 75),
    a7 = r(a1, "", "mkm-slab mkm-kq mkm-giua", X + 31, a0 + 256, 400, 32);
  S.on("notice", (ac) => {
    let ad = ac && ac.text;
    W.win.visible &&
      typeof ad == "string" &&
      ad.includes("Khí Hải") &&
      !ac.gm &&
      ((a7.textContent = ad),
      a7.classList.toggle("mkm-do", /thất bại/.test(ad)),
      a7.classList.toggle("mkm-xanh", !/thất bại/.test(ad)));
  });
  let a8 = h({
      kieu: "to",
      chu: M.ok,
      x: X + 130.75,
      y: a0 + 292,
      onBam: () => W.confirm(),
      vao: a1,
    }),
    a9 = (ac, ad) => {
      ad.replaceChildren();
      for (let ae of ac.childNodes) {
        if (ae.nodeName === "BR") {
          ad.append(document.createElement("br"));
          continue;
        }
        let af = /mr-c-(\w+)/.exec(ae.className || ""),
          ag = document.createElement("span");
        ((ag.textContent = ae.textContent),
          af && lt[af[1]] && (ag.className = lt[af[1]]),
          ad.append(ag));
      }
    };
  function aa() {
    W.win.visible &&
      (a9(W.up, a4),
      (a5.textContent = W.zhufu.textContent),
      a9(W.down, a6),
      a8.datTat(W.ok.disabled));
  }
  function ab() {
    let ac = W.win.visible;
    (W.win.root.classList.toggle("mkm-an", ac),
      V.el.classList.toggle("mkm-an", ac),
      ac && a1.classList.contains("hidden")
        ? (a1.classList.remove("hidden"), Q(a1), (a7.textContent = ""))
        : ac || a1.classList.add("hidden"),
      aa());
  }
  (H(W, "refresh", aa),
    H(W, "onResult", aa),
    H(W, "confirm", aa),
    new MutationObserver(ab).observe(W.win.root, { attributes: !0, attributeFilter: ["class"] }),
    ab());
}
export { A as a, r as b, zt as c, H as d, j as e, qt as f, jt as g, tn as h };
