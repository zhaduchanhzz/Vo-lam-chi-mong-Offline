import {
  a as c,
  b as e,
  c as f,
  d as g,
  e as i,
  f as k,
  g as l,
  h as m,
  i as n,
  j as o,
} from "./chunk-W6CMKKEK.js";
import {
  A as s,
  C as t,
  E as u,
  F as v,
  H as w,
  p as y,
  q as B,
  r as C,
  t as D,
  u as E,
  z as G,
} from "./chunk-L26IDQ3S.js";
import { p as H } from "./chunk-EPVNXJQC.js";
import { a as L, b as M } from "./chunk-LFML3SOD.js";
import { a as N } from "./chunk-WKYB46DC.js";
import { a as O } from "./chunk-QNHFWYD3.js";
import { i as P } from "./chunk-M2HFZX25.js";
var xn = 120,
  kn = ["Tăng tấn công", "Tăng phòng thủ", "Tăng thân pháp", "Tăng sức khoẻ"],
  K = H.map((S) => S.name.replace(/(^|\s)\S/g, (T) => T.toUpperCase()));
function p(S, T, U) {
  let V = S[T].bind(S);
  S[T] = (...W) => {
    let Y = V(...W);
    return (U(...W), Y);
  };
}
function Dn(S) {
  let T = {};
  (S.bus.emit("attr:m-noi", T), T.panel && (S.addStyle("css/m/thuoc-tinh.css"), bn(T), pn(T)));
}
function bn({ panel: a0, detailWin: a1 }) {
  let a2 = a0.plan;
  m(a1);
  let a3 = s({
    tieuDe: O["人物属性"],
    x: 86,
    y: 51,
    w: 1108,
    h: 625,
    tieuDeW: 385,
    ten: "mnv-win",
    onDong: () => a0.close(),
  });
  t({ x: 96, y: 132, w: 1088, h: 534, vao: a3.el });
  let { hinhNv: a4, trangBi: a5 } = f(a3.el);
  (a4.append(a0.flag.node, a0.figure.node), a5.append(a0.equipHost));
  let a6 = o(
    a3.el,
    () => [...a0.root.querySelectorAll(".cp-menu > .cp-menu-btn")],
    () => [...a0.root.querySelectorAll(".wp-tabs > button")],
    (aA) => aA && aA.click(),
  );
  c(a3.el, "ten", 699, 149, 466, 46);
  let a7 = e(a3.el, "", "mnv-xanh", 712, 158.5, 360, 27),
    a8 = e(a3.el, "", "mnv-phai", 1012, 158, 138, 27);
  (u({ chu: "Thông tin", x: 702, y: 197, w: 225, vao: a3.el }),
    u({ chu: "Chỉ số", x: 937, y: 197, w: 225, vao: a3.el }));
  let a9 = g(a3.el, 702, [
      { nhan: "Phái" },
      { nhan: O["帮派"], kieu: "nhat" },
      { nhan: O["配偶"], kieu: "nhat" },
      { nhan: "Thành tựu", kieu: "so" },
      { nhan: O["当前经验"], kieu: "thanh" },
      { nhan: O["需要真气"], kieu: "thanh" },
    ]),
    aa = g(a3.el, 937, [
      { nhan: O["攻　　击"], kieu: "so" },
      { nhan: O["防　　御"], kieu: "so" },
      { nhan: O["暴　　击"], kieu: "so" },
      { nhan: O["闪　　避"], kieu: "so" },
      { nhan: O["攻击速度"], kieu: "xanh" },
      { nhan: O["移动速度"], kieu: "xanh" },
      { nhan: "Sinh lực", kieu: "so" },
      { nhan: "Nội lực", kieu: "so" },
      { nhan: "Thể lực", kieu: "so" },
    ]);
  u({ chu: "Thuộc tính", x: 702, y: 456, w: 460, vao: a3.el });
  let ab = i({
      x: 513,
      y: 139,
      onDongY: (aA) => {
        ac >= 0 &&
          aA > 0 &&
          !a0.busy &&
          a2.pending === 0 &&
          (a2.give(ac, aA), a0.renderPoints(), a0.actions.onConfirm(), av());
      },
    }),
    ac = -1,
    ad = (aA) => {
      a0.busy ||
        !a0.sheet ||
        a2.left <= 0 ||
        a2.pending > 0 ||
        ((ac = aA), ab.mo("Điểm tiềm năng còn", a2.left, 0, kn[aA]));
    },
    ae = (aA) => () => {
      !a0.busy && aA() && (a0.renderPoints(), av());
    },
    af = [
      [702, 494],
      [942, 494],
      [702, 553],
      [942, 553],
    ],
    ag = H.map((aA, aB) => {
      let [aC, aD] = af[aB],
        aE = e(a3.el, K[aB], "mnv-ngoc", aC, aD, 80, 27),
        aF = w({
          x: aC + 80,
          y: aD - 6,
          w: 95,
          chu: 0,
          giua: !0,
          mau: "var(--mk-cam)",
          vao: a3.el,
        });
      aF.el.classList.add("mnv-o-nhom");
      let aG = v({
        kieu: "cong",
        x: aC + 175,
        y: aD - 6,
        khe: { y: 20 },
        onBam: () => ad(aB),
        nhan: "Thêm điểm " + K[aB],
        vao: a3.el,
      });
      return { x: aC, y: aD, nhan: aE, o: aF, cong: aG };
    });
  e(a3.el, "Tiềm năng", "mnv-ngoc", 702, 612, 80, 27);
  let ah = w({ x: 782, y: 606, w: 140, chu: 0, giua: !0, mau: "var(--mk-cam)", vao: a3.el }),
    ai = v({
      kieu: "nho-vang",
      chu: O["推荐"].trim(),
      x: 942,
      y: 606,
      w: 99,
      khe: { x: 20, y: 20 },
      onBam: ae(() => a2.recommend()),
      vao: a3.el,
    }),
    aj = v({
      kieu: "nho-vang",
      chu: "Chi tiết",
      x: 1061,
      y: 606,
      w: 99,
      khe: { x: 20, y: 20 },
      onBam: () => as(),
      vao: a3.el,
    }),
    ak = v({
      kieu: "nho",
      chu: "Chi tiết",
      x: 884,
      y: 606,
      w: 80,
      khe: { x: 6, y: 20 },
      onBam: () => as(),
      vao: a3.el,
    }),
    al = v({
      kieu: "nho-vang",
      chu: O["确定"],
      x: 970,
      y: 606,
      w: 92,
      khe: { x: 6, y: 20 },
      onBam: () => !a0.busy && a0.actions.onConfirm(),
      vao: a3.el,
    }),
    am = v({
      kieu: "nho-vang",
      chu: "Hủy",
      x: 1068,
      y: 606,
      w: 92,
      khe: { x: 6, y: 20 },
      onBam: ae(() => (a2.clear(), !0)),
      vao: a3.el,
    });
  for (let aA of [ai, aj, ak, al, am]) aA.classList.add("mnv-nut-khac");
  function ao(aB) {
    B(ah.el, { w: aB ? 96 : 140 });
    for (let aC of [ai, aj]) aC.classList.toggle("hidden", aB);
    for (let aD of [ak, al, am]) aD.classList.toggle("hidden", !aB);
  }
  let ap = [0, 0, 0, 0, 0, 0, 0, 0],
    aq = k({
      onShop: () => a0.actions.onShop(),
      onDetail: () => {
        (aq.an(), a1.toggle());
      },
    }),
    ar = () => aq.dat(ap, a0.other.resistTotals, a0.other.prestigeValue);
  function as() {
    a0.sheet && (ar(), aq.hien());
  }
  let at = l(),
    au = n(a3.el, () => at.hien(a0.star.counts));
  [0, 1].forEach((aB) => {
    let aC = N(a3.el, 0, 0, 60, 98);
    (aC.classList.add("cross-mask--m"),
      (aC.style.left = ag[aB].x + 175 + "px"),
      (aC.style.top = ag[0].y - 6 + "px"));
  });
  function av() {
    let aB = a0.sheet;
    if (!aB) return;
    let aC = a0.info;
    ((a7.textContent = a0.name),
      (a8.textContent = ""),
      a8.append(y("span", "mnv-vang", "Cấp: "), y("span", "mnv-xanh", String(aB.level))),
      a9[0].datChu((aC && O[L[aC.party]]) || "", "chu"),
      a9[1].datChu(aC ? aC.guild : ""),
      a9[2].datChu(aC ? aC.spouse : ""),
      a9[3].datChu(aC ? String(aC.achieve) : ""),
      aB.level === xn ? a9[4].thanh.datGiaTri(1, 1) : a9[4].thanh.datGiaTri(aB.exp, aB.expNeed),
      a9[5].thanh.datGiaTri(aC ? aC.qi : 0, aC ? aC.qiMax : 0),
      [aB.atk, aB.def, aB.crit, aB.dodge, aB.attackSpeed, aB.moveSpeed].forEach((aE, aF) =>
        aa[aF].datChu(M(aE)),
      ),
      aa[6].datChu(Math.floor(aB.hp) + "/" + Math.floor(aB.maxHp)),
      aa[7].datChu(aC ? aC.mp + "/" + aC.mpMax : aB.maxMp + "/" + aB.maxMp),
      aa[8].datChu(aC ? aC.pp + "/" + aC.ppMax : aB.maxPp + "/" + aB.maxPp));
    let aD = a2.pending > 0;
    (ao(aD),
      ag.forEach((aE, aF) => {
        (aE.o.datChu(a2.base[aF] + a2.add[aF]), aE.cong.datTat(a0.busy || a2.left <= 0));
      }),
      ah.datChu(a2.left));
    for (let aE of [ai, al, am]) aE.datTat(a0.busy);
    (au.dat(a0.star.counts), aq.mo && ar());
  }
  (p(a0, "render", av),
    p(a0, "setName", av),
    p(a0, "setBusy", av),
    p(a0.star, "set", av),
    p(a0.other, "setFight", (aB) => {
      ((ap = Array.isArray(aB) ? aB.slice() : ap), aq.mo && ar());
    }),
    p(a0.other, "setDetail", () => aq.mo && ar()));
  let aw = a0.page,
    ax = a0.root.querySelector(".cp-body"),
    ay = () => {
      let aB = a0.root.querySelector(".wp-tabs > button");
      return (
        !aw.classList.contains("hidden") &&
        !(ax && ax.classList.contains("hidden")) &&
        !(aB && !aB.classList.contains("is-down"))
      );
    };
  function az() {
    let aB = a0.visible && ay();
    (a0.root.classList.toggle("mnv-an", aB),
      aB && !a3.mo
        ? (a6.dung(), a3.hien(), av())
        : !aB && a3.mo && (a3.an(), ab.an(), aq.an(), at.an(), a0.visible && P(a0.root)));
  }
  (new MutationObserver(az).observe(a0.root, {
    attributes: !0,
    attributeFilter: ["class"],
    subtree: !0,
  }),
    az());
}
function pn({ panel: S, resetWin: W }) {
  let Y = W.plan,
    a0 = s({
      tieuDe: "Tẩy điểm",
      x: 335,
      y: 53,
      w: 610,
      h: 625,
      tieuDeW: 385,
      ten: "mnv-tay",
      onDong: () => W.close(),
    });
  (t({ x: 355, y: 92, w: 570, h: 501, vao: a0.el }),
    c(a0.el, "tay-nen", 355, 92, 570, 576),
    e(a0.el, "Tẩy điểm", "mnv-ngoc", 370, 107, 60, 27));
  let a1 = [...W.root.querySelectorAll(".cp-reset-intro, .cp-reset-note")].map(
      (aj) => aj.textContent,
    ),
    a2 = B(y("div", "mnv-tay-dan"), { x: 365, y: 144, w: 550, h: 50 });
  (a2.append(y("div", "mnv-trang", a1[0] || ""), y("div", "mnv-vang", a1.slice(1).join("\x20"))),
    a0.them(a2),
    e(a0.el, "Hiện tại phân phối như sau", "mnv-reu mnv-giua", 552, 214, 177, 27));
  let a3 = i({
      x: 931,
      y: 134,
      onDongY: (aj) => {
        a4 >= 0 && !W.busy && (Y.keepAll(a4), Y.remove(a4, aj), W.render(), ab());
      },
    }),
    a4 = -1,
    a5 = (aj) => () => {
      !W.busy && aj() && (W.render(), ab());
    },
    a6 = (aj, ak, al, am, ao) => {
      let ap = D(E(y("button", "mnv-nut-anh mnv-nut-" + aj), 45, 39, { x: 10, y: 20 }));
      return (
        (ap.type = "button"),
        ap.setAttribute("aria-label", ao),
        B(ap, { x: ak, y: al, w: 45, h: 39 }),
        ap.addEventListener("click", am),
        a0.them(ap),
        ap
      );
    },
    a7 = H.map((aj, ak) => {
      let al = 261 + 59 * ak;
      (e(a0.el, K[ak], "mnv-vang-vien", 375, al + 6, 80, 27),
        a6(
          "len",
          770,
          al,
          a5(() => Y.removeAll(ak)),
          "Tẩy toàn bộ điểm " + aj.name,
        ));
      let am = v({
          kieu: "cong",
          x: 715,
          y: al,
          khe: { x: 10, y: 20 },
          onBam: a5(() => Y.remove(ak, 1)),
          nhan: "Tẩy 1 điểm " + aj.name,
          vao: a0.el,
        }),
        ao = e(a0.el, "0", "mnv-so mnv-cam mnv-giua mnv-o-so", 575, al, 130, 39);
      ((ao.dataset.vlTap = "1"),
        ao.addEventListener("click", () => {
          W.busy || ((a4 = ak), a3.mo("Điểm tiềm năng còn", Y.have[ak], Y.take[ak]));
        }));
      let ap = v({
        kieu: "tru",
        x: 520,
        y: al,
        khe: { x: 10, y: 20 },
        onBam: a5(() => Y.keep(ak, 1)),
        nhan: "Giữ lại 1 điểm " + aj.name,
        vao: a0.el,
      });
      a6(
        "xuong",
        465,
        al,
        a5(() => Y.keepAll(ak)),
        "Giữ nguyên điểm " + aj.name,
      );
      let aq = e(a0.el, "0", "mnv-so mnv-vang mnv-giua", 825, al + 8.5, 80, 22);
      return { cong: am, tru: ap, tay: ao, co: aq };
    });
  e(a0.el, "Điểm tiềm năng sẽ nhận", "mnv-ngoc mnv-phai", 380, 503, 278, 27);
  let a8 = e(a0.el, "0", "mnv-so mnv-cam mnv-giua", 668, 505.5, 146, 22),
    a9 = W.root.querySelector(".cp-reset-hint");
  e(a0.el, a9 ? a9.textContent : "", "mnv-vang mnv-giua", 405, 556, 470, 27);
  let aa = v({
    kieu: "to",
    chu: "Bắt đầu",
    x: 405,
    y: 603,
    onBam: () => !W.busy && W.start(),
    vao: a0.el,
  });
  v({ kieu: "to", chu: "Suy nghĩ", x: 675, y: 603, onBam: () => W.close(), vao: a0.el });
  function ab() {
    (a7.forEach((aj, ak) => {
      ((aj.tay.textContent = String(Y.take[ak])),
        (aj.co.textContent = String(Y.have[ak])),
        aj.cong.datTat(W.busy || Y.take[ak] >= Y.have[ak]),
        aj.tru.datTat(W.busy || Y.take[ak] <= 0));
    }),
      (a8.textContent = String(Y.total)),
      aa.datTat(W.busy));
  }
  let ac = G({ ten: "mnv-hoi", an: !0 });
  (c(ac, "hoi-nen", 398.25, 122, 477.5, 467), c(ac, "hoi-tieu-de", 505, 104, 268, 60));
  let ad = B(y("div", "mnv-so-td"), { x: 505, y: 113, w: 268, h: 42 });
  (ad.append(C("Tẩy điểm", "tieu-de")), ac.append(ad));
  let ae = D(E(y("button", "mk-close mnv-so-dong"), 80, 80));
  ((ae.type = "button"),
    ae.setAttribute("aria-label", "Đóng"),
    B(ae, { x: 834, y: 98 }),
    ae.addEventListener("click", () => W.hideConfirm()),
    ac.append(ae),
    c(ac, "hoi-bang", 430, 178, 414, 311));
  let af = K.map(
    (aj, ak) => (
      e(ac, aj, "mnv-ngoc", 462, 195 + 39 * ak, 120, 27),
      e(ac, "", "mnv-so mnv-vang mnv-phai", 587, 197.5 + 39 * ak, 225, 22)
    ),
  );
  e(ac, "Điểm tiềm năng nhận được", "mnv-vang-vien", 452, 381, 190, 27);
  let ag = e(ac, "", "mnv-so mnv-cam mnv-giua", 642, 383.5, 190, 22);
  e(ac, "Tẩy Tủy Đơn cần có", "mnv-vang-vien", 452, 445, 190, 27);
  let ah = e(ac, "", "mnv-so mnv-cam mnv-giua", 642, 447.5, 190, 22);
  (v({
    kieu: "to",
    chu: "Đồng ý",
    x: 432,
    y: 498,
    onBam: () => {
      (W.hideConfirm(), W.actions.onStart());
    },
    vao: ac,
  }),
    v({ kieu: "to", chu: "Hủy", x: 642, y: 498, onBam: () => W.hideConfirm(), vao: ac }),
    p(W, "render", ab),
    p(W, "setBusy", ab));
  function ai() {
    let aj = W.visible;
    (W.root.classList.toggle("mnv-an", aj),
      aj && !a0.mo ? (a0.hien(), ab()) : !aj && a0.mo && (a0.an(), a3.an()));
    let ak = aj && W.confirming;
    ak && ac.classList.contains("hidden")
      ? (Y.take.forEach((al, am) => (af[am].textContent = String(al))),
        (ag.textContent = String(Y.total)),
        (ah.textContent = String(Y.cost(W.level))),
        ac.classList.remove("hidden"),
        P(ac))
      : ak || ac.classList.add("hidden");
  }
  return (
    new MutationObserver(ai).observe(W.root, {
      attributes: !0,
      attributeFilter: ["class"],
      subtree: !0,
    }),
    ai(),
    S
  );
}
export { K as a, p as b, Dn as c };
