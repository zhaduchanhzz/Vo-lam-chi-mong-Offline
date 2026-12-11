import { a as c, b as d, c as e, d as f, f as g } from "./chunk-OYULOURX.js";
import {
  A as h,
  B as i,
  C as k,
  F as l,
  G as m,
  T as n,
  ba as o,
  p,
  q as s,
  t,
  u,
  z as w,
} from "./chunk-L26IDQ3S.js";
import { h as x, i as A, o as B } from "./chunk-R36NKMCD.js";
import { a as C, v as D, w as E, x as J, z as K } from "./chunk-3LTENEVM.js";
import { q as L } from "./chunk-XUEWC4VW.js";
import { a as M, c as O } from "./chunk-6FNWBOG3.js";
import { d as S } from "./chunk-6R4OMS7L.js";
import "./chunk-5WUPSKXB.js";
import "./chunk-7POM45SP.js";
import "./chunk-PZ4QCT6Y.js";
import "./chunk-PYORAQIA.js";
import { w as T } from "./chunk-MBGQJ7I7.js";
import "./chunk-QNC2KIPX.js";
import { i as U } from "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var Lt = [0, 1, 2, 3, 4, 5, 6, 9, 7, 8],
  bt = [
    [587, 203.5],
    [717, 219],
    [819, 312],
    [717, 404.5],
    [587, 420.5],
    [457, 404.5],
    [368, 312],
    [457, 219],
  ],
  R = 88,
  ct = (V) => C["Lianti_MaincharLiantiPanelMediator#" + V],
  xt = 260,
  Dt = 4000,
  Ct = {
    green: "mkm-xanh",
    yellow: "mkm-vang",
    orange: "mkm-cam",
    red: "mkm-do-nhat",
    white: "mkm-trang",
    teal: "mkm-ngoc-nhat",
  };
function G(V, X) {
  V.replaceChildren();
  for (let [Y, a0] of X)
    String(Y)
      .split("\x0a")
      .forEach((a1, a2) => {
        (a2 > 0 && V.append(document.createElement("br")),
          a1 !== "" && V.append(p("span", Ct[a0] || "", a1)));
      });
}
function Ft(V) {
  let X = {};
  V.bus.emit("attr:m-noi", X);
  let Y = {};
  if ((V.bus.emit("meridian:m-noi", Y), !X.panel || !Y.lianti)) return;
  V.addStyle("css/m/kinh-mach.css");
  let { lianti: a0, cx: a1 } = Y,
    a2 = a0.drawer,
    a3 = At(a0, a1, a2),
    a4 = $t(a0, a2, a3),
    a5 = Nt(a0, a1),
    a6 = a3.dongNeuMo;
  ((a3.dongNeuMo = () => {
    (a6(), a5.dong());
  }),
    It(X.panel, a0, a1, a3, a5));
}
function Gt(V, X) {
  let Y = X.view("lianti");
  return Y
    ? (V.addStyle("css/m/kinh-mach.css"),
      It(X.panel, Y.m.page, Y.m.cx, { dongNeuMo() {} }, { mo() {} }),
      !0)
    : !1;
}
function It(V, X, Y, a0, a1) {
  let a2 = h({
    tieuDe: "Thuộc tính",
    x: 86,
    y: 51,
    w: 1108,
    h: 625,
    tieuDeW: 385,
    ten: "mkm-rl",
    onDong: () => V.close(),
  });
  (k({ x: 94, y: 132, w: 1088, h: 534, vao: a2.el }),
    c(a2.el, "rl-nen", 291, 143.5, 880, 451),
    c(a2.el, "rl-sao", 312, 162, 562, 303));
  let a3 = s(p("div", "mkm-the"), { x: 0, y: 0, w: 0, h: 0 });
  a2.el.append(a3);
  let a4 = null,
    a5 = [],
    a6 = () => {
      ((a3.textContent = ""),
        (a5 = [...V.root.querySelectorAll(".cp-menu > .cp-menu-btn")].filter(
          (an) => !an.classList.contains("hidden"),
        )));
      let ak = [...V.root.querySelectorAll(".wp-tabs > button")].filter(
          (an) => !an.classList.contains("hidden"),
        ),
        al = (an) => (an.textContent || "").trim();
      a4 = i({
        ds: a5.map(al),
        x: 104,
        y: 142,
        kieu: "trai",
        vao: a3,
        onChon: (an) => a5[an] && a5[an].click(),
      });
      let am = i({
        ds: ak.map(al),
        x: ak.length > 2 ? 369 : 459.5,
        y: 84,
        kieu: "ngang",
        vao: a3,
        onChon: (an) => {
          (ak[an].click(), am.datChon(0));
        },
      });
      am.datChon(
        Math.max(
          0,
          ak.findIndex((an) => an.classList.contains("is-down")),
        ),
      );
    },
    a7 = X.realmBtns.map((ak, al) => {
      let am = s(p("div", "mkm-vong"), { x: bt[al][0] - R / 2, y: bt[al][1] - R / 2, w: R, h: R });
      return (
        u(am, R, R),
        (ak.style.left = "0px"),
        (ak.style.top = "0px"),
        am.append(ak),
        am.addEventListener("click", () => X.setView(al + 1)),
        a2.el.append(am),
        { o: am, btn: ak }
      );
    }),
    a8 = () => {
      for (let { btn: ak } of a7) {
        let al = Math.max(ak.offsetWidth, ak.offsetHeight);
        al > 0 && (ak.style.transform = "scale(" + R / al + ")");
      }
    },
    a9 = [],
    aa = Lt.map((ak, al) => {
      a9.push(d(a2.el, D[ak], "mkm-ngoc mkm-nhan-rl", 902, 155 + 32 * al, 96, 27));
      let am = n({ x: 998, y: 164 + 32 * al, w: 151, h: 8, chu: "khong", vao: a2.el });
      return (
        am.el.classList.add("mkm-rl-thanh"),
        (am.chu = am.el.querySelector(".mk-thanh-chu")),
        am
      );
    });
  for (let ak of a2.el.querySelectorAll(".mkm-nhan-rl")) g(ak);
  d(a2.el, "Cảnh giới", "mkm-ngoc", 307, 490, 90, 27);
  let ab = d(a2.el, "", "mkm-vang mkm-o", 392, 490, 180, 27);
  d(a2.el, "Trạng thái", "mkm-ngoc", 308, 547, 90, 27);
  let ac = d(a2.el, "", "mkm-o", 392, 547, 180, 27);
  d(a2.el, "Mô tả", "mkm-ngoc", 577, 489, 60, 27);
  let ad = d(a2.el, "", "mkm-slab mkm-trang mkm-mo-ta", 647, 477, 503, 100);
  ad.addEventListener("click", (al) => {
    let am = al.target && al.target.dataset ? al.target.dataset.go : "";
    if (am && !Y.readOnly) {
      let [an, ao, ap] = am.split(",").map(Number);
      Y.travel(an, ao, ap);
    }
  });
  let ae = !1,
    af = l({
      kieu: "to",
      chu: J.upgrade,
      x: 631,
      y: 596,
      onBam: () => (ae ? X.openDrawer() : a1.mo()),
      vao: a2.el,
    }),
    ag = c(a2.el, "da-dat", 636, 584.5, 184, 88);
  function ah() {
    let al = X.cfg,
      am = X.st;
    if (!al || !am) return;
    let an = X.viewRealm(),
      ao = al.levels[an - 1];
    if (!ao) return;
    (a7.forEach(({ btn: as }, au) => {
      (as.classList.toggle("is-down", au + 1 === an),
        as.classList.toggle("mr-gray", au + 1 > am.realm));
    }),
      a8(),
      Lt.forEach((as, au) => {
        let av = ao.values[as],
          aw = an < am.realm ? av : an === am.realm ? Math.min(am.values[as], av) : 0;
        (aa[au].datGiaTri(aw, av),
          (aa[au].chu.textContent = E(as, aw, av)),
          aa[au].el.classList.toggle("hidden", av <= 0),
          a9[au].classList.toggle("hidden", av <= 0));
      }),
      (ab.textContent = "[" + ao.name + "]"),
      g(ab));
    let [ap, aq] =
      an < am.realm
        ? [lt(ct("铸造状态")), "mkm-xanh"]
        : an === am.realm
          ? [lt(ct("铸造状态1")), "mkm-vang"]
          : [lt(ct("铸造状态2")), "mkm-do-nhat"];
    ((ac.textContent = ap),
      (ac.className = "mkm-t mkm-o " + aq),
      g(ac),
      Mt(ad, ao, (am.realm === an || an < am.realm, ao)));
    let ar =
      an < am.realm ||
      (an === am.realm && am.realm >= al.top && ao.values.every((as, au) => am.values[au] >= as));
    (ag.classList.toggle("hidden", !ar),
      af.classList.toggle("hidden", ar),
      (ae = am.used >= (al.levels[am.realm - 1] || ao).foodCount),
      af.datChu(ae ? J.upgrade : "Sử Dụng"),
      af.datTat(!!Y.readOnly || !(an === am.realm && (!ae || am.realm < al.top))));
  }
  let ai = () => V.visible && !X.root.classList.contains("hidden") && e(V);
  function aj() {
    let al = ai();
    if ((V.root.classList.toggle("mkm-an-rl", al), al)) {
      a2.mo || (a6(), a2.hien());
      let am = a5.findIndex((an) => an.classList.contains("is-down"));
      (a4.datChon(Math.max(0, am)), ah());
    } else a2.mo && (a2.an(), a0.dongNeuMo(), V.visible && U(V.root));
  }
  (f(X, "render", T(ah)),
    new MutationObserver(aj).observe(V.root, {
      attributes: !0,
      attributeFilter: ["class"],
      subtree: !0,
    }),
    aj());
}
function lt(V) {
  return String(O(V, [""]))
    .replace(/<[^>]*>/g, "")
    .replace(/^\s*\n/, "")
    .replace(/^Trạng thái rèn luyện:\s*/, "");
}
function Mt(V, X) {
  let Y = "【" + X.foodName + "】",
    a0 = "【" + X.foodMap + "】【" + X.foodMonster + "】",
    a1 = O(C["LiantiResManager#当前炼体境界描述"], ["\x01", "\x01", "\x02", "\x01"]);
  V.replaceChildren();
  for (let a2 of a1.split(/([\u0001\u0002])/))
    if (a2 === "\x01" || a2 === "\x02") {
      let a3 = p("span", "mkm-xanh mkm-gach", a2 === "\x01" ? Y : a0);
      (a2 === "\x02" && X.location && ((a3.dataset.go = X.location), a3.classList.add("mkm-bam")),
        V.append(a3));
    } else a2 && V.append(document.createTextNode(a2));
  V.title = "";
}
function At(X, Y, a0) {
  let a1 = w({ ten: "mkm-rl-pa", an: !0 });
  a1.append(p("div", "mk-che mkm-toi"));
  let a2 = c(a1, "pa-nen", 428.25, 65, 461.5, 350),
    a3 = c(a1, "pa-tieu", 525, 41, 268, 60),
    a4 = c(a1, "pa-chu", 580.75, 48, 156.5, 41),
    a5 = c(a1, "pb-nen", 385.25, 171, 461.5, 390.5),
    a6 = c(a1, "pb-tieu", 482, 146.5, 268, 60),
    a7 = s(p("div", "mkm-abs"), { x: 0, y: 0, w: 0, h: 0 });
  a1.append(a7);
  let a8 = t(u(p("button", "mk-close mkm-xh-dong"), 80, 80));
  ((a8.type = "button"),
    a8.setAttribute("aria-label", "Đóng"),
    a8.addEventListener("click", () => a0.close()),
    a1.append(a8));
  let a9 = k({ x: 409, y: 219, w: 414, h: 236, vao: a7 }),
    aa = [233, 273].map((ap) => {
      let aq = s(p("div", "mkm-ocell"), { x: 631, y: ap, w: 182, h: 30 });
      return (a7.append(aq), aq);
    }),
    ab = d(a7, "", "mkm-cam mkm-giua", 405, 233, 100, 27),
    ac = o({ x: 425, y: 260, vao: a7 }),
    ad = 0;
  (S(ac.el, () => (ad ? { id: ad } : null)), d(a7, "Cần", "mkm-ngoc", 521, 235, 105, 27));
  let ae = d(a7, "", "mkm-xanh mkm-o", 641, 235, 172, 27);
  d(a7, "Tỷ lệ thành công", "mkm-ngoc mkm-nhan-pa", 521, 275, 120, 27);
  let af = d(a7, "", "mkm-vang mkm-so", 641, 275, 172, 27);
  d(a7, J.zhufu.trim(), "mkm-ngoc", 521, 313, 105, 27);
  let ag = n({ x: 632, y: 323, w: 181, h: 8, chu: "so", vao: a7 }),
    ah = s(p("div", "mkm-abs mkm-slab mkm-loi"), { x: 425, y: 352, w: 368, h: 57 });
  a7.append(ah);
  for (let [ap, aq] of K) {
    let ar = p("div", "mkm-loi-dong");
    (ar.append(p("span", Ct[aq.replace("mr-c-", "")] || "", ap.replace(/\n$/, ""))), ah.append(ar));
  }
  let ai = m({
      chu: "",
      x: 425,
      y: 411,
      bat: !1,
      khe: { y: 22 },
      vao: a7,
      onDoi: (as) => {
        (a0.check.click(), as !== X.magic && ai.datBat(X.magic));
      },
    }),
    aj = d(a7, J.useMagic, "mkm-vang mkm-bam mkm-nhan-tick", 460, 414, 300, 27);
  aj.addEventListener("click", () => am.hien());
  let ak = l({
      kieu: "to",
      chu: J.start,
      x: 411,
      y: 465,
      onBam: () => a0.startBtn.click(),
      vao: a7,
    }),
    al = l({ kieu: "to", chu: J.auto, x: 621, y: 465, onBam: () => an.xinTuDong(), vao: a7 }),
    am = St(X, Y),
    an = {
      el: a1,
      xinTuDong: () => a0.toggleAuto(),
      dongNeuMo: () => {
        (a0.visible && a0.close(), am.an());
      },
      tenVatPham: () => ab.textContent,
    };
  function ao() {
    let as = X.cfg,
      au = X.st;
    if (!(X.root && !X.root.classList.contains("hidden") && a0.visible) || !as || !au) {
      a1.classList.toggle("hidden", !0);
      return;
    }
    let av = as.levels[au.realm - 1];
    if (!av) return;
    let aw = au.realm >= as.magicMinRealm,
      ax = aw && X.magic,
      ay = ax ? as.itemMagic : av.itemId,
      az = ax ? 1 : av.itemCount,
      aA = as.items.get(ay),
      aB = aA ? aA.name : J.item,
      aC = Y.countItem(ay),
      aD = aC < 0 || aC >= az,
      aE = aw;
    (a5.classList.toggle("hidden", !aE),
      a6.classList.toggle("hidden", !aE),
      a2.classList.toggle("hidden", aE),
      a3.classList.toggle("hidden", aE),
      a4.classList.toggle("hidden", aE),
      s(a7, aE ? { x: 0, y: 0 } : { x: 43, y: -107 }),
      s(a8, aE ? { x: 800, y: 139 } : { x: 854, y: 35 }));
    for (let aG of [a9, ...aa]) aG.classList.toggle("hidden", !aE);
    (ai.el.classList.toggle("hidden", !aE),
      aj.classList.toggle("hidden", !aE),
      s(ah, aE ? { y: 352 } : { y: 341 }),
      s(ak, aE ? { y: 465 } : { y: 425 }),
      s(al, aE ? { y: 465 } : { y: 425 }),
      aE && ai.datBat(!!X.magic),
      (ab.textContent = aB),
      g(ab),
      (ad = ay),
      ac.datDo({ hinh: aA ? L(aA.icon) : "", so: aC >= 0 ? aC : "", tat: aC === 0 }),
      (ae.textContent = "[" + aB + "] x " + az),
      ae.classList.toggle("mkm-do", !aD),
      g(ae),
      (af.textContent = av.prob / 100 + "%"),
      ag.datGiaTri(au.lucky, as.luckyGoal));
    for (let aH of ah.children) g(aH);
    (ak.datTat(a0.startBtn.disabled),
      al.datChu(a0.autoBtn.textContent),
      al.datTat(a0.autoBtn.disabled));
    let aF = a1.classList.contains("hidden");
    (a1.classList.remove("hidden"), aF && U(a1));
  }
  return (
    f(X, "renderDrawer", T(ao)),
    new MutationObserver(ao).observe(a0.root, {
      attributes: !0,
      subtree: !0,
      childList: !0,
      characterData: !0,
    }),
    new MutationObserver(ao).observe(X.root, { attributes: !0, attributeFilter: ["class"] }),
    an
  );
}
function Nt(V, X) {
  let Y = w({ ten: "mkm-rl-tl", an: !0 });
  (Y.append(p("div", "mk-che mkm-toi")),
    c(Y, "tl-nen", 403.25, 233, 461.5, 287.5),
    c(Y, "tl-trong", 407, 233, 454, 276),
    c(Y, "tl-tieu", 500, 209, 268, 60),
    c(Y, "tl-chu", 538.5, 216, 191, 41));
  let a0 = t(u(p("button", "mk-close mkm-xh-dong"), 80, 80));
  ((a0.type = "button"),
    a0.setAttribute("aria-label", "Đóng"),
    s(a0, { x: 829, y: 203 }),
    Y.append(a0));
  let a1 = d(Y, "", "mkm-cam mkm-giua", 423, 294, 100, 27),
    a2 = o({ x: 443, y: 321, vao: Y }),
    a3 = 0;
  (S(a2.el, () => (a3 ? { id: a3 } : null)), d(Y, "Tiêu hao", "mkm-ngoc", 539, 316, 105, 27));
  let a4 = d(Y, "", "mkm-xanh mkm-o", 659, 316, 162, 27);
  d(Y, "Tỷ lệ thành công", "mkm-ngoc mkm-nhan-pa", 539, 356, 110, 27);
  let a5 = d(Y, "", "mkm-vang mkm-so", 659, 356, 162, 27);
  for (let ak of Y.querySelectorAll(".mkm-nhan-pa")) g(ak);
  let a6 = l({ kieu: "to", chu: "Sử Dụng", x: 429, y: 424, onBam: () => af(), vao: Y }),
    a7 = l({ kieu: "to", chu: "Dùng Tất Cả", x: 639, y: 424, onBam: () => ag(), vao: Y }),
    a8 = !1,
    a9 = null,
    aa = 0,
    ab = () => (V.cfg && V.st ? V.cfg.levels[V.st.realm - 1] : null),
    ac = (al) => {
      let am = X.bag ? X.bag() : null;
      return am && am.store ? am.store.countOf(al) : -1;
    },
    ad = () => {
      let al = ab();
      return !al || V.st.used >= al.foodCount;
    };
  function ae() {
    (a9 && clearTimeout(a9.hen), (a9 = null), clearTimeout(aa), (aa = 0), ah());
  }
  function af() {
    if (!(!ab() || aa || ad())) {
      if (X.send.lianti(B.Feed, 1) === !1) {
        (a9 && (a9.hen = setTimeout(() => a9 && af(), xt)), ah());
        return;
      }
      ((aa = setTimeout(ae, Dt)), ah());
    }
  }
  function ag() {
    a9 || aa || ad() || ac(ab().foodId) === 0 || ((a9 = { realm: V.st.realm, hen: 0 }), af());
  }
  f(V, "onResult", (al) => {
    al.act !== B.Feed ||
      al.system !== x.Lianti ||
      (clearTimeout(aa),
      (aa = 0),
      a9 && al.status === A.OK && V.st.realm === a9.realm && !ad() && ac(ab().foodId) !== 0
        ? (a9.hen = setTimeout(() => a9 && af(), xt))
        : (a9 = null),
      ah());
  });
  function ah() {
    let al = V.cfg,
      am = ab();
    if (!a8 || !am || !V.root || V.root.classList.contains("hidden")) {
      Y.classList.add("hidden");
      return;
    }
    let an = al.items.get(am.foodId),
      ao = an ? an.name : am.foodName,
      ap = ac(am.foodId);
    ((a3 = am.foodId),
      (a1.textContent = ao),
      g(a1),
      a2.datDo({ hinh: an ? L(an.icon) : "", so: ap >= 0 ? ap : "", tat: ap === 0 }),
      (a4.textContent = "[" + ao + "]"),
      g(a4),
      (a5.textContent = "100%"));
    let aq = !!aa || !!a9 || ad() || ap === 0;
    (a6.datTat(aq), a7.datTat(aq));
    let ar = Y.classList.contains("hidden");
    (Y.classList.remove("hidden"), ar && U(Y));
  }
  let ai = {
    mo() {
      ((a8 = !0), ah());
    },
    dong() {
      ((a8 = !1), ae(), Y.classList.add("hidden"));
    },
  };
  (a0.addEventListener("click", ai.dong), f(V, "render", T(ah)));
  let aj = X.bag ? X.bag() : null;
  return (
    aj &&
      aj.onChange &&
      aj.onChange((al) => {
        a8 && al === "bag" && ah();
      }),
    ai
  );
}
function $t(V, X, Y) {
  let a0 = w({ ten: "mkm-rl-hoi", an: !0 });
  ((a0.dataset.stack = "modal"),
    (a0.style.zIndex = "55"),
    a0.append(p("div", "mk-che")),
    c(a0, "hoi-nen", 362.25, 430, 593.5, 272));
  let a1 = d(a0, "", "mkm-slab mkm-hoi-do", 419, 450, 476, 27),
    a2 = d(a0, "", "mkm-slab mkm-hoi-ds", 419, 487, 476, 108),
    a3 = () => a0.classList.add("hidden");
  return (
    l({
      kieu: "to",
      chu: "Xác Nhận",
      x: 452,
      y: 605,
      onBam: () => {
        (a3(), X.toggleAuto());
      },
      vao: a0,
    }),
    l({ kieu: "to", chu: "Hủy Bỏ", x: 662, y: 605, onBam: a3, vao: a0 }),
    (Y.xinTuDong = () => {
      if (X.auto || V.magic) {
        X.toggleAuto();
        return;
      }
      let a4 = V.cfg,
        a5 = V.st,
        a6 = a4 && a5 ? a4.levels[a5.realm - 1] : null,
        a7 = a6 ? a4.items.get(a6.itemId) : null;
      ((a1.textContent =
        "Muốn tự động dùng [" + (a7 ? a7.name : J.item) + "] trong túi để tăng cảnh giới không ?"),
        G(a2, [
          [
            "Dừng tự động tăng khi:\n1. Đạo cụ tăng trong túi đã dùng hết.\n2. Cảnh giới tăng thành công đến cấp tiếp theo.\n3. Thử tăng bằng tay hoặc tiếp tục tăng tự động.",
            "yellow",
          ],
        ]),
        a0.classList.remove("hidden"),
        U(a0),
        g(a1));
    }),
    { dong: a3 }
  );
}
function St(V) {
  let X = w({ ten: "mkm-rl-tip", an: !0 });
  c(X, "tip-nen", 571.25, 66, 593.5, 624.5);
  let Y = t(u(p("button", "mk-close mkm-xh-dong"), 80, 80));
  ((Y.type = "button"),
    Y.setAttribute("aria-label", "Đóng"),
    s(Y, { x: 1121, y: 15 }),
    Y.addEventListener("click", () => a5.an()),
    X.append(Y),
    d(X, "Bồ Đề Đơn Thần Kỳ", "mkm-slab mkm-trang mkm-giua mkm-tip-tieu", 612, 102, 511, 25));
  let a0 = d(X, "", "mkm-slab mkm-tip-k", 612, 147, 511, 50),
    a1 = d(X, "", "mkm-slab mkm-tip-k", 612, 212, 511, 100),
    a2 = d(X, "", "mkm-slab mkm-tip-k", 612, 327, 511, 200),
    a3 = d(X, "", "mkm-slab mkm-tip-k", 612, 537, 511, 50),
    a4 = d(X, "", "mkm-slab mkm-tip-k", 612, 597, 511, 50),
    a5 = {
      hien() {
        let a6 = V.cfg;
        if (!a6) return;
        let a7 = a6.magicMinRealm,
          a8 = a6.levels[a7 - 1],
          a9 = [];
        for (let aa = a7; aa < a6.top; aa++)
          a9.push([
            "\n •  Khi cảnh giới rèn luyện đạt cấp " +
              aa +
              ": 1 Bồ Đề Đơn thần kỳ = " +
              a6.levels[aa - 1].itemCount +
              " Bồ Đề Đơn",
            "green",
          ]);
        (G(a0, [
          ["Khi cảnh giới rèn luyện đạt đến cấp " + a7 + "\x20", "teal"],
          ["[" + (a8 ? a8.name : "") + "]", "green"],
          [", có thể sử dụng ", "teal"],
          ["[Bồ Đề Đơn thần kỳ]", "orange"],
          [" để nâng đến cảnh giới rèn luyện tiếp theo", "teal"],
        ]),
          G(a1, [
            ["Tác dụng của Bồ Đề Đơn thần kỳ: ", "yellow"],
            [
              "Có thể thay thế cho toàn bộ Bồ Đề Đơn cần thiết khi nâng cảnh giới rèn luyện; khi sử dụng Bồ Đề Đơn thần kỳ, sẽ không hao phí Bồ Đề Đơn cho lần nâng cấp này.",
              "green",
            ],
          ]),
          G(a2, [
            ["Ví dụ:", "yellow"],
            ...a9,
            [
              "\nKhi sử dụng ở mức thành tựu càng cao, thì hiệu quả càng hiển nhiên.\nCảnh giới khi chưa đạt đến cấp " +
                a7 +
                " không thể dùng Bồ Đề Đơn thần kỳ.",
              "yellow",
            ],
          ]),
          G(a3, [
            ["[Đặc biệt] ", "yellow"],
            [
              "Cảnh giới tu luyện chưa đạt cấp " + a7 + " không thể sử dụng Bồ Đề Đơn thần kỳ.",
              "green",
            ],
          ]),
          G(a4, [
            ["[Thật đáng tiếc] ", "yellow"],
            [
              "Cảnh giới tu luyện chưa đạt cấp " + a7 + " không thể sử dụng Bồ Đề Đơn thần kỳ.",
              "green",
            ],
          ]),
          X.classList.remove("hidden"),
          U(X));
      },
      an() {
        X.classList.add("hidden");
      },
    };
  return a5;
}
export { Ft as dung, Gt as dungXem };
