import {
  A as c,
  B as d,
  C as e,
  D as f,
  F as g,
  G as h,
  M as l,
  O as m,
  T as n,
  ba as o,
  ea as p,
  p as q,
  q as r,
  r as s,
  t,
  u,
  z as v,
} from "./chunk-L26IDQ3S.js";
import {
  C as w,
  D as x,
  F as y,
  G as A,
  I as B,
  J as C,
  L as D,
  M as E,
  a as F,
  b as H,
  c as I,
  d as L,
  e as M,
  f as N,
  g as O,
  i as R,
  j as T,
  k as U,
  l as W,
  m as X,
} from "./chunk-X7RXBXQZ.js";
import { a as Y } from "./chunk-QNHFWYD3.js";
import "./chunk-ZGMMHQJC.js";
import { d as Z } from "./chunk-6R4OMS7L.js";
import "./chunk-5WUPSKXB.js";
import "./chunk-7POM45SP.js";
import "./chunk-PZ4QCT6Y.js";
import "./chunk-PYORAQIA.js";
import { w as a0 } from "./chunk-MBGQJ7I7.js";
import "./chunk-QNC2KIPX.js";
import { i as a1 } from "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
function V(a2, a3, a4) {
  let a5 = a2[a3].bind(a2);
  a2[a3] = (...a6) => {
    let a7 = a5(...a6);
    return (a4(...a6), a7);
  };
}
function j(a2, a3, a4, a5, a6, a7) {
  let a8 = r(q("div", "mbk-i mbk-i-" + a3), { x: a4, y: a5, w: a6, h: a7 });
  return (a2.append(a8), a8);
}
function i(a2, a3, a4, a5, a6, a7, a8) {
  let a9 = r(q("div", "mbk-t " + (a4 || ""), a3), { x: a5, y: a6, w: a7, h: a8 });
  return (a2.append(a9), a9);
}
function et(a2, a3) {
  let a4 = q("div", "mbk-trang " + (a3 || ""));
  return (a2.append(a4), a4);
}
function dt(a2, a3) {
  let a4 = r(q("div", "mbk-tranh"), { x: a3.x, y: a3.y, w: a3.w, h: a3.h }),
    a5 = a3.s || Math.min(a3.w / a3.cw, a3.h / a3.ch),
    a6 = q("div", "mbk-neo");
  ((a6.style.left = (a3.w - a3.cw * a5) / 2 + "px"),
    (a6.style.top = (a3.h - a3.ch * a5) / 2 + "px"),
    (a6.style.transform = "scale(" + a5 + ")"));
  let a7 = new N("");
  return (a6.append(a7.root), a4.append(a6), a2.append(a4), { fb: a7, el: a4 });
}
function gt(a2, a3) {
  let a4 = h({ chu: a3.chu, x: a3.x, y: a3.y, onDoi: a3.onDoi, khe: a3.khe || { x: 10, y: 8 } });
  return (
    a4.el.classList.add("mbk-tick"),
    a3.kieu && a4.el.classList.add("mbk-tick--" + a3.kieu),
    a2.append(a4.el),
    a4
  );
}
function pt(a2, a3, a4) {
  let a5 = o({
    khe: { x: 10, y: 10 },
    x: a3.x,
    y: a3.y,
    co: a3.co || 60,
    hinh: L(a3.icon),
    so: a3.count,
    tat: a3.tat,
    onBam: a3.onBam,
    vao: a2,
  });
  return (a3.id > 0 && Z(a5.el, () => ({ id: a3.id, count: a3.count > 0 ? a3.count : 1 }), a4), a5);
}
function Gt(a2, a3) {
  let a4 = a3.buoc - 33,
    a5 = r(q("div", "mbk-muc-lop"), { x: 920, y: a3.y, w: 206, h: a3.h }),
    a6 = q("div", "mbk-i mbk-i-muc");
  (r(a6, { x: 0, y: 0, w: 228, h: 33 }), a5.append(a6), a2.append(a5));
  let a7 = p({
      x: 920,
      y: a3.y,
      w: 235,
      h: a3.h,
      dongCao: 33,
      khe: a4,
      kieu: "tron",
      vao: a2,
      veDong: (ab, ac, ad) => {
        let ae = a3.veChu(ab, ac);
        ad.classList.add("mbk-dong");
        let af = q("div", "mbk-dong-trong");
        ae.dau && af.append(q("span", "mbk-dau mbk-dau--" + ae.dau));
        let ag = q("span", "mbk-dong-chu", ae.chu);
        (ae.mau && (ag.style.color = ae.mau),
          ag.classList.add("mbk-co-" + Math.min(20, Math.floor(300 / Math.max(1, ae.chu.length)))),
          af.append(ag),
          ad.append(af));
      },
      onChon: (ab, ac) => a3.onChon(ac),
    }),
    a8 = () => {
      let ab = a7.chon,
        ac = ab * a3.buoc - a7.vs.offset - 2;
      ((a6.style.display = ab >= 0 && ac > -33 && ac < a3.h ? "" : "none"),
        (a6.style.top = ac + "px"));
    },
    a9 = a7.vs.setOffset.bind(a7.vs);
  a7.vs.setOffset = (ab) => {
    (a9(ab), a8());
  };
  let aa = a7.datChon.bind(a7);
  return (
    (a7.datChon = (ab) => {
      (aa(ab), a8());
    }),
    {
      ds: a7,
      dat(ab, ac, ad = !0) {
        (a7.datDs(ab, ad), a7.datChon(ac));
      },
    }
  );
}
function rt(a2) {
  let a3 = v({ ten: "mbk-pop " + a2.ten, an: !0 });
  (a3.append(q("div", "mbk-toi")), j(a3, a2.nen[0], a2.nen[1], a2.nen[2], a2.nen[3], a2.nen[4]));
  let a4 = et(a3),
    a5 = t(u(q("button", "mk-close mbk-dong-x"), 80, 80));
  return (
    (a5.type = "button"),
    a5.setAttribute("aria-label", "Đóng"),
    a2.dong ? r(a5, { x: a2.dong[0], y: a2.dong[1] }) : (a5.style.display = "none"),
    a5.addEventListener("click", () => a2.onDong()),
    a3.append(a5),
    {
      el: a3,
      g: a4,
      get mo() {
        return !a3.classList.contains("hidden");
      },
      hien() {
        (a3.classList.remove("hidden"), a1(a3));
      },
      an() {
        a3.classList.add("hidden");
      },
    }
  );
}
function Dt(a2, a3, a4, a5, a6, a7) {
  j(a2, a3, a4, a5, a6, 42);
  let a8 = r(q("div", "mbk-tieu-de"), { x: a4, y: a5 - 2, w: a6, h: 42 });
  (a8.append(s(a7, "tieu-de")), a2.append(a8));
}
function Rt(a2, a3, a4 = 0) {
  a2.className = a2.className.replace(/\s*mbk-co-\d+/g, "");
  let a5 = a2.getBoundingClientRect().width / (a2.offsetWidth || 1);
  if (!a2.offsetWidth || !a5) return;
  let a6 = document.createRange();
  a6.selectNodeContents(a2);
  let a7 = a6.getBoundingClientRect().width / a5,
    a8 = a2.offsetWidth - 2 * a4;
  a7 > a8 && a2.classList.add("mbk-co-" + Math.max(6, Math.floor((a3 * a8) / a7)));
}
function Cn() {
  let a2 = null,
    a3 = rt({
      ten: "mbk-hoi",
      nen: ["hoi-nen", 347, 219, 586, 287],
      dong: null,
      onDong: () => a7(!1),
    }),
    a4 = r(q("div", "mbk-hoi-chu"), { x: 402, y: 239, w: 476, h: 172 });
  a3.g.append(a4);
  let a5 = null,
    a6 = null,
    a7 = (a8) => {
      let a9 = a2;
      ((a2 = null), a3.an(), a9 && a8 && a9());
    };
  return (
    (a5 = g({
      khe: { x: 10, y: 10 },
      kieu: "to",
      chu: "Đồng ý",
      x: 435,
      y: 421,
      onBam: () => a7(!0),
      vao: a3.g,
    })),
    (a6 = g({
      khe: { x: 10, y: 10 },
      kieu: "to",
      chu: "Hủy",
      x: 645,
      y: 421,
      onBam: () => a7(!1),
      vao: a3.g,
    })),
    {
      get visible() {
        return a3.mo;
      },
      ask(a8, a9, aa = {}) {
        (a3.mo && a7(!1),
          X(a4, a8),
          (a4.scrollTop = 0),
          a5.datChu(aa.okLabel || "Đồng ý"),
          a6.datChu(aa.cancelLabel || "Hủy"),
          (a2 = a9),
          a3.hien(),
          Rt(a5, 22, 8),
          Rt(a6, 22, 8));
      },
      answer(a8) {
        a3.mo && a7(!!a8);
      },
      get message() {
        return a3.mo ? a4 : null;
      },
      get okButton() {
        return a3.mo ? a5 : null;
      },
      get cancelButton() {
        return a3.mo ? a6 : null;
      },
    }
  );
}
var K = x,
  bt = w,
  St = K.bottomLabels.split("\x0a").map((a2) => a2.replace(/:\s*$/, "").trim());
function Zt(a2, a3) {
  let { win: a4, env: a5 } = a2,
    a6 = a4.pages.anqi,
    { store: a7 } = a5,
    a8 = et(a3.el, "mbk-anqi");
  (a8.classList.add("hidden"),
    j(a8, "am-nen", 302, 152, 858, 492),
    j(a8, "phai", 915, 155, 245, 489));
  let a9 = dt(a8, { x: 311.5, y: 161, w: 210, h: 210, cw: 120, ch: 120 });
  a9.fb.play();
  let aa = (aR) => 157 + 37 * aR;
  (["Tên", "Cấp", St[1], St[2], St[3], St[4], St[5], St[6]].forEach((aR, aS) =>
    i(a8, aR, "mbk-ngoc", 551, aa(aS)),
  ),
    i(a8, K.targets.replace(/:\s*$/, ""), "mbk-ngoc", 551, aa(8)),
    i(a8, St[7], "mbk-ngoc", 551, 511.5));
  let ab = i(a8, "", "mbk-gt", 646, aa(0), 246),
    ac = i(a8, "", "mbk-so", 646, aa(1) + 2.5, 246),
    ad = n({ x: 646, y: 240.5, w: 246, h: 8, chu: "khong", vao: a8 }),
    ae = ad.el.querySelector(".mk-thanh-chu"),
    af = n({ x: 646, y: 277.5, w: 246, h: 8, chu: "khong", vao: a8 }),
    ag = af.el.querySelector(".mk-thanh-chu"),
    ah = i(a8, "", "mbk-gt", 646, aa(4), 246),
    ai = i(a8, "", "mbk-so", 646, aa(5) + 2.5, 246),
    aj = i(a8, "", "mbk-so", 646, aa(6) + 2.5, 246),
    ak = i(a8, "", "mbk-so", 646, aa(7) + 2.5, 246),
    al = i(a8, "", "mbk-so", 646, aa(8) + 2.5, 246),
    am = [0, 1, 2].map((aR) => r(q("div", "mbk-neo"), { x: 646 + 70 * aR, y: 495 }));
  (am.forEach((aR) => a8.append(aR)),
    (i(a8, "", "mbk-slab mbk-mo-ta", 302, 592, 600, 50).textContent = (
      K.intro0 +
      K.intro1 +
      K.intro2
    )
      .replace(/\s+/g, "\x20")
      .trim()));
  let ao = Gt(a8, {
      y: 160,
      h: 336,
      buoc: 43,
      veChu: (aR, aS) => {
        let aT = as();
        return {
          chu: aR.name,
          mau: aS < aT ? "#6e9e97" : aS === a6.shown ? "#73eebb" : "#145146",
          dau: aS < aT ? "xam" : aS === aT ? "xanh" : "",
        };
      },
      onChon: (aR) => {
        a6.env.readOnly || ((a6.shown = aR), a6.render(), aQ());
      },
    }),
    ap = gt(a8, { chu: K.use, x: 925, y: 522, onDoi: () => a6.useCheck.box.click() }),
    aq = g({
      khe: { x: 10, y: 10 },
      kieu: "to",
      chu: K.train,
      x: 937.5,
      y: 569,
      onBam: () => {
        a6.trainBtn.disabled ? a6.upBtn.disabled || a6.upBtn.click() : a6.trainBtn.click();
      },
      vao: a8,
    }),
    ar = g({
      khe: { x: 10, y: 10 },
      kieu: "nho",
      chu: K.grant,
      x: 770,
      y: 600,
      onBam: () => a6.grantBtn.click(),
      vao: a8,
    });
  function as() {
    let aR = a7.hidden,
      aS = aR && aR.have ? a5.data.hiddenById.get(aR.id) : null;
    return aS ? aS.grade - 1 : -1;
  }
  let au = rt({
    ten: "mbk-am-tang",
    nen: ["am-tang-nen", 413, 189, 454, 340],
    dong: [837, 176],
    onDong: () => a6.train.panel.setOpen(!1),
  });
  i(au.g, "Đá ám khí", "mbk-cam mbk-giua", 443, 267, 72);
  let av = r(q("div", "mbk-neo"), { x: 449, y: 294 });
  (au.g.append(av),
    ["Tên", "Cấp", "Độ luyện"].forEach((aR, aS) => i(au.g, aR, "mbk-ngoc", 545, 268.5 + 40 * aS)));
  let aw = i(au.g, "", "mbk-gt mbk-xanh", 620, 268.5, 210),
    ax = i(au.g, "", "mbk-so", 620, 311, 210),
    ay = i(au.g, "", "mbk-so", 620, 351, 210);
  i(au.g, bt.trainHint, "mbk-slab mbk-giua", 482, 387, 316, 27);
  let az = (aR, aS, aT) =>
    g({
      khe: { x: 10, y: 10 },
      kieu: "to",
      chu: aR,
      x: aS,
      y: 444,
      onBam: () => a6.train.panel.body.querySelectorAll(".wp-btn2")[aT].click(),
      vao: au.g,
    });
  (az(bt.train, 435, 0), az(bt.useAll, 645, 1));
  let aA = rt({
    ten: "mbk-am-nang",
    nen: ["am-nang-nen", 413, 41, 454, 646],
    dong: [836, 10],
    onDong: () => a6.upgrade.panel.setOpen(!1),
  });
  Dt(aA.g, "td-268", 506, 25, 268, bt.upTitle);
  let aB = [81, 239].map((aR) => dt(aA.g, { x: 438, y: aR + 5, w: 105, h: 105, cw: 120, ch: 120 }));
  [
    ["Tên", "Cấp", "Tiến độ"],
    ["Tên", "Cấp"],
  ].forEach((aR, aS) =>
    aR.forEach((aT, aU) => i(aA.g, aT, "mbk-ngoc", 568, [88, 246][aS] + 37 * aU)),
  );
  let aC = [88, 246].map((aR) => i(aA.g, "", "mbk-gt", 633, aR, 204)),
    aD = [125, 283].map((aR) => i(aA.g, "", "mbk-so", 633, aR + 2.5, 204)),
    aE = n({ x: 633, y: 171.5, w: 204, h: 8, chu: "khong", vao: aA.g });
  ((aE.el.querySelector(".mk-thanh-chu").textContent = bt.full),
    (i(aA.g, "Nâng cấp thất bại sẽ tăng điểm may mắn.", "mbk-gt", 568, 320, 270).style.whiteSpace =
      "normal"),
    i(aA.g, "Tiêu hao", "mbk-ngoc", 443, 389.5),
    i(aA.g, "Chân khí", "mbk-ngoc", 443, 429.5),
    i(aA.g, "Đồng", "mbk-ngoc", 443, 469.5));
  let aF = i(aA.g, "", "mbk-gt", 528, 389.5, 205),
    aG = i(aA.g, "", "mbk-so", 528, 432, 205),
    aH = i(aA.g, "", "mbk-so", 528, 472, 205),
    aI = i(aA.g, "", "mbk-cam mbk-giua", 757, 388, 88),
    aJ = r(q("div", "mbk-neo"), { x: 771, y: 415 });
  (aA.g.append(aJ),
    i(aA.g, "Tỉ lệ thành công", "mbk-ngoc", 443, 508),
    i(aA.g, "Điểm may mắn", "mbk-ngoc", 443, 545));
  let aK = n({ x: 563, y: 517.5, w: 172, h: 8, vao: aA.g }),
    aL = n({ x: 563, y: 554.5, w: 172, h: 8, chu: "so", vao: aA.g }),
    aM = g({
      khe: { x: 10, y: 10 },
      kieu: "to",
      chu: bt.start,
      x: 435,
      y: 602,
      onBam: () => a6.upgrade.startBtn.click(),
      vao: aA.g,
    }),
    aN = g({
      khe: { x: 10, y: 10 },
      kieu: "to",
      chu: bt.auto,
      x: 645,
      y: 602,
      onBam: () => a6.upgrade.autoBtn.click(),
      vao: aA.g,
    });
  function aO() {
    let aR = a7.hidden,
      aS = aR && aR.have ? a5.data.hiddenById.get(aR.id) : null;
    if (!aS || !a6.train.panel.open) return;
    ((aw.textContent = aS.name),
      (ax.textContent = aS.grade + bt.gradeUnit.toLowerCase()),
      (ay.textContent = aR.level + "/" + aR.levelMax),
      (av.textContent = ""));
    let aT = a7.count(O.hiddenStone);
    pt(
      av,
      {
        x: 0,
        y: 0,
        icon: a5.data.itemIcon(O.hiddenStone),
        count: aT,
        id: O.hiddenStone,
        tat: aT <= 0,
      },
      a5.items,
    );
  }
  function aP() {
    let aR = a7.hidden,
      aS = aR && aR.have ? a5.data.hiddenById.get(aR.id) : null,
      aT = aS ? a5.data.hiddenNext(aS.id) : null;
    if (!aS || !aT || !a6.upgrade.panel.open) return;
    ((aC[0].textContent = aS.name),
      (aD[0].textContent = String(aS.grade)),
      aE.datGiaTri(aR.progress, aS.mastery),
      (aC[1].textContent = aT.name),
      (aD[1].textContent = String(aT.grade)),
      aB[0].fb.show(F(aS.grade)),
      aB[1].fb.show(F(aT.grade)));
    let aU = a7.count(aS.upGoodsId) + a7.count(O.advanced),
      aV = (aX) => (aX ? "rgb(56, 255, 38)" : "rgb(255, 36, 36)");
    ((aF.textContent = a5.data.itemName(aS.upGoodsId) + "×" + aS.upGoodsCount),
      (aF.style.color = aV(aU >= aS.upGoodsCount)),
      (aG.textContent = String(aS.upZhenqi)),
      (aG.style.color = a7.zhenqi < 0 || a7.zhenqi >= aS.upZhenqi ? "" : aV(!1)),
      (aH.textContent = String(aS.upCopper)),
      (aH.style.color = a7.attr.copper >= aS.upCopper ? "" : aV(!1)),
      (aI.textContent = a5.data.itemName(aS.upGoodsId)),
      (aJ.textContent = ""),
      pt(
        aJ,
        {
          x: 0,
          y: 0,
          icon: a5.data.itemIcon(aS.upGoodsId),
          count: a7.count(aS.upGoodsId),
          id: aS.upGoodsId,
          tat: aU < aS.upGoodsCount,
        },
        a5.items,
      ),
      aK.datGiaTri(aS.upRate, 10000));
    let aW = aS.upMaxCnt * 5;
    (aL.datGiaTri(Math.min(aR.luck, aW), aW),
      aN.datChu(a6.upgrade.autoBtn.textContent),
      aM.datTat(a6.upgrade.startBtn.disabled));
  }
  for (let [aR, aS, aT] of [
    [a6.train, au, aO],
    [a6.upgrade, aA, aP],
  ]) {
    let aU = aR.panel;
    (aU.win.classList.add("mbk-an"),
      V(aU, "setOpen", (aV) => {
        aV ? (aS.hien(), aT()) : aS.an();
      }),
      V(aR, "render", aT));
  }
  V(a6.upgrade, "onResult", () => aP());
  function aQ() {
    if (!a4.visible || a4.current !== "anqi" || !a5.data.ready) return;
    let aV = a7.hidden,
      aW = !!(aV && aV.have),
      aX = (aW && a5.data.hiddenById.get(aV.id)) || null,
      aY = a5.data.hiddenGrades,
      aZ = aY[a6.shown];
    if (!aZ) return;
    let b0;
    if (
      (aX && aZ.grade === aX.grade
        ? ((aZ = aX), (b0 = [aV.progress, aX.mastery, aV.level, aV.levelMax, !0]))
        : aX && aX.grade > aZ.grade
          ? (b0 = [aZ.mastery, aZ.mastery, 2, 1, !0])
          : (b0 = [0, aZ.mastery, 0, 0, !1]),
      a9.fb.show(F(a6.shown + 1)),
      ao.dat(aY, a6.shown),
      aW)
    )
      ((ab.textContent = aZ.name),
        (ac.textContent = String(aZ.grade)),
        ad.datGiaTri(b0[4] ? b0[0] : 0, b0[1]),
        (ae.textContent = b0[4] ? b0[0] + "/" + b0[1] : K.untrained),
        af.datGiaTri(Math.min(b0[2], b0[3]), b0[3]),
        (ag.textContent = b0[4] ? a6.barText.textContent || b0[2] + "/" + b0[3] : ""),
        (ah.textContent = ""),
        ah.append(q("span", "mbk-xanh", aZ.method)),
        (ai.textContent = R(a7.attr.atk, aZ.coef)),
        Rt(ai, 16),
        (aj.textContent = aZ.attackDis + "\x20" + K.tile),
        (ak.textContent = aZ.tribLv / 100 + "%"),
        (al.textContent = String(aZ.attackTargets)));
    else {
      for (let b3 of [ab, ac, ai, aj, ak, al]) b3.textContent = "";
      (ad.datGiaTri(0, 1),
        (ae.textContent = ""),
        af.datGiaTri(0, 1),
        (ag.textContent = ""),
        (ah.textContent = ""),
        ah.append(q("span", "mbk-xanh", K.quest)));
    }
    (aW ? aZ.buffs : []).slice(0, 3).forEach((b4, b5) => {
      let b6 = a5.data.buffById.get(b4);
      am[b5].textContent = "";
      let b7 = o({ khe: { x: 10, y: 10 }, x: 0, y: 0, hinh: b6 ? L(b6.icon) : "", vao: am[b5] }),
        b8 = a5.skills ? a5.skills() : null;
      b8 &&
        b8.bindTip &&
        b8.bindTip(b7.el, () => ({ skill: { id: b4, isLearn: 1, isAnqiSkill: 1 } }));
    });
    for (let b4 = aW ? Math.min(3, aZ.buffs.length) : 0; b4 < 3; b4++) am[b4].textContent = "";
    (ap.datBat(a6.useCheck.on), ap.datTat(a6.useCheck.box.disabled));
    let b1 = !a6.trainBtn.disabled,
      b2 = !a6.upBtn.disabled;
    (aq.datChu(
      b1
        ? K.train
        : b2
          ? K.upgrade
          : a6.barText.textContent === K.done
            ? K.done
            : a6.trainBtn.textContent,
    ),
      aq.datTat(!b1 && !b2),
      aq.classList.toggle("hidden", !!a6.env.readOnly),
      ar.classList.toggle("hidden", a6.grantBtn.classList.contains("hidden")));
  }
  return {
    el: a8,
    ve: aQ,
    bat(aV) {
      (a8.classList.toggle("hidden", !aV), aV ? (a9.fb.play(), aQ()) : a9.fb.stop());
    },
  };
}
var kt = A,
  at = y,
  Ht = (a2) => a2.replace(/\s+/g, "\x20").replace(/:\s*$/, "").trim(),
  Tn = 7;
function Bn(a2) {
  let a3 = /^(.*\S)\s+(\S+)$/.exec(a2);
  return a3 ? { nhan: a3[1], gt: a3[2] } : { nhan: a2, gt: "" };
}
function Ln(a2, a3, a4, a5, a6) {
  let a7 =
    a2 && a2.tipModel
      ? a2.tipModel({ id: a4.id, isLearn: a5 ? 1 : 0, level: 1, isGongJian: 1 })
      : null;
  if (!a7) return;
  let a8 = [{ chu: a7.name, mau: "rgb(255, 186, 47)" }];
  for (let af of a7.lines)
    af.rule
      ? a8.push(
          {
            chu: a7.desc.map((ag) => ag.text).join(""),
            kieu: "mo-ta",
            mau: a7.desc[0] ? a7.desc[0].color : void 0,
          },
          { kieu: "ke" },
        )
      : af.text.trim() && a8.push({ chu: af.text, mau: af.color });
  let a9 = l({ neo: a3, w: 327, dong: a8, xuyen: a6 }),
    [aa, ...ab] = [...a9.noiDung.children],
    ac = q("div");
  ac.style.cssText = "display:flex;align-items:flex-start;gap:15px;margin-bottom:20px";
  let ad = o({ co: 60, hinh: L(a4.icon) });
  ad.el.style.cssText += ";position:relative;left:auto;top:auto;flex:none";
  let ae = q("div");
  return (
    ae.append(aa),
    !a5 &&
      ab[0] &&
      !ab[0].classList.contains("mk-chu-giai-mo-ta") &&
      !ab[0].classList.contains("mk-chu-giai-ke") &&
      ae.append(ab[0]),
    ac.append(ad.el, ae),
    a9.noiDung.prepend(ac),
    a9.datCho(),
    a9
  );
}
function Kt(a2, a3) {
  let { win: a4, env: a5 } = a2,
    a6 = a4.pages.bow,
    { store: a7 } = a5,
    a8 = et(a3.el, "mbk-cung");
  (a8.classList.add("hidden"),
    j(a8, "cung-nen", 302, 152, 858, 494),
    j(a8, "phai", 915, 155, 245, 489));
  let a9 = dt(a8, { x: 311, y: 161, w: 174, h: 232, cw: 135, ch: 161 }),
    aa = q("div", "wp-art wp-bow-stamp hidden");
  ((aa.style.left = "8px"), (aa.style.top = "18px"), a9.el.firstChild.append(aa), a9.fb.play());
  let ab = q("img", "mbk-ong");
  ((ab.alt = ""), (ab.draggable = !1), r(ab, { x: 312.5, y: 415, w: 104, h: 128 }), a8.append(ab));
  let ac = [412, 481].map((aM, aN) => ({ y: aM, i: aN, el: null })),
    ad = f({ x: 500, y: 410, w: 260, h: 120, kieu: "toi", vao: a8 });
  (ad.classList.add("hidden", "mbk-chon"),
    i(a8, kt.name, "mbk-ngoc", 514, 157),
    i(a8, "Cấp", "mbk-ngoc", 514, 194));
  let ae = i(a8, "", "mbk-gt", 579, 157, 313),
    af = i(a8, "", "mbk-so", 579, 196.5, 313);
  i(a8, kt.bonus, "mbk-ngoc", 514, 231, 380);
  let ag = et(a8);
  i(a8, kt.history, "mbk-ngoc", 514, 428);
  let ah = i(a8, "", "mbk-slab mbk-gt", 579, 428, 313, 75);
  ah.style.whiteSpace = "normal";
  let ai = Gt(a8, {
      y: 160,
      h: 294,
      buoc: 43,
      veChu: (aM, aN) => {
        let aO = a7.bow ? a7.bow.id : 0;
        return {
          chu: aM.name,
          mau: aN + 1 < aO ? "#6e9e97" : aN + 1 === a6.page ? "#73eebb" : "#145146",
          dau: aN + 1 < aO ? "xam" : aN + 1 === aO ? "xanh" : "",
        };
      },
      onChon: (aM) => {
        a6.env.readOnly || ((a6.page = aM + 1), a6.closePicker(), a6.render(), aL());
      },
    }),
    aj = gt(a8, { chu: Ht(kt.show), x: 925, y: 480, onDoi: () => a6.showCheck.box.click() }),
    ak = gt(a8, { chu: kt.use, x: 925, y: 522, onDoi: () => a6.useCheck.box.click() }),
    al = g({
      khe: { x: 10, y: 10 },
      kieu: "to",
      chu: kt.upgrade,
      x: 937.5,
      y: 569,
      onBam: () => a6.upBtn.click(),
      vao: a8,
    }),
    am = g({
      khe: { x: 10, y: 10 },
      kieu: "nho",
      chu: kt.grant,
      x: 770,
      y: 600,
      onBam: () => a6.grantBtn.click(),
      vao: a8,
    }),
    ao = i(a8, "", "mbk-giua", 317, 569, 90, 60);
  ao.style.whiteSpace = "normal";
  let ap = et(a8),
    aq = rt({
      ten: "mbk-cung-nang",
      nen: ["cung-nang-nen", 413, 41, 454, 646],
      dong: [836, 10],
      onDong: () => a6.upgrade.panel.setOpen(!1),
    });
  Dt(aq.g, "td-268", 506, 25, 268, at.title);
  let ar = [465, 676.4].map((aM) =>
    dt(aq.g, { x: aM + 5, y: 115, w: 128, h: 170, cw: 135, ch: 161 }),
  );
  (i(aq.g, Ht(at.current), "mbk-ngoc mbk-giua", 491, 300, 86),
    i(aq.g, Ht(at.next), "mbk-ngoc mbk-giua", 689.9, 300, 111));
  let as = [465, 676.4].map((aM) => i(aq.g, "", "mbk-gt mbk-giua", aM, 327, 138)),
    au = g({
      khe: { x: 10, y: 10 },
      kieu: "nho",
      chu: at.god,
      x: 676.4,
      y: 357,
      w: 138,
      h: 28,
      onBam: () => a6.upgrade.godBtn.click(),
      vao: aq.g,
    });
  au.classList.add("mbk-than");
  let av = i(aq.g, "", "mbk-cam mbk-giua", 435, 388, 88),
    aw = r(q("div", "mbk-neo"), { x: 449, y: 415 });
  aq.g.append(aw);
  let ax = at.labels.split("\x0a").map(Ht);
  [ax[3], ax[1].replace(/\s*may mắn$/i, ""), ax[2]].forEach((aM, aN) =>
    i(aq.g, aM, "mbk-ngoc", 545, 389.5 + 40 * aN),
  );
  let ay = i(aq.g, "", "mbk-gt", 630, 389.5, 205),
    az = i(aq.g, "", "mbk-so", 630, 432, 205),
    aA = i(aq.g, "", "mbk-so", 630, 472, 205),
    aB = i(aq.g, Ht(at.rateLabel), "mbk-ngoc", 545, 508),
    aC = i(aq.g, ax[0].replace(/\s*may mắn$/i, ""), "mbk-ngoc", 545, 545),
    aD = n({ x: 665, y: 517.5, w: 172, h: 8, vao: aq.g }),
    aE = n({ x: 665, y: 554.5, w: 172, h: 8, chu: "so", vao: aq.g }),
    aF = i(aq.g, at.sure, "mbk-cam", 545, 508, 292),
    aG = i(aq.g, at.noAdvanced, "mbk-cam", 545, 545, 292);
  for (let aM of [aF, aG]) ((aM.style.whiteSpace = "normal"), aM.classList.add("hidden"));
  let aH = g({
      khe: { x: 10, y: 10 },
      kieu: "to",
      chu: at.start,
      x: 435,
      y: 602,
      onBam: () => a6.upgrade.startBtn.click(),
      vao: aq.g,
    }),
    aI = g({
      khe: { x: 10, y: 10 },
      kieu: "to",
      chu: at.auto,
      x: 645,
      y: 602,
      onBam: () => a6.upgrade.autoBtn.click(),
      vao: aq.g,
    });
  function aJ() {
    let aN = a7.bow,
      aO = aN ? a5.data.bowById.get(aN.id) : null,
      aP = aO ? a5.data.bowById.get(aO.id + 1) : null;
    if (!aO || !aP || !a6.upgrade.panel.open) return;
    ((as[0].textContent = aO.name),
      (as[1].textContent = aP.name),
      ar[0].fb.show(H(aO.id)),
      ar[1].fb.show(H(aP.id)));
    let aQ = aO.id >= Tn,
      aR = a7.count(aO.goodsId) + (aQ ? 0 : a7.count(O.advanced)) >= aO.goodsCount,
      aS = (aT) => (aT ? "" : "rgb(255, 36, 36)");
    ((ay.textContent = (a5.data.itemName(aO.goodsId) || aO.goodsName) + "×" + aO.goodsCount),
      (ay.style.color = aR ? "rgb(56, 255, 38)" : "rgb(255, 36, 36)"),
      (az.textContent = String(aN.lucky)),
      (aA.textContent = String(aO.copper)),
      (aA.style.color = aS(a7.attr.copper >= aO.copper)),
      (av.textContent = a5.data.itemName(aO.goodsId) || aO.goodsName),
      (aw.textContent = ""),
      pt(
        aw,
        {
          x: 0,
          y: 0,
          icon: a5.data.itemIcon(aO.goodsId),
          count: a7.count(aO.goodsId),
          id: aO.goodsId,
          tat: !aR,
        },
        a5.items,
      ));
    for (let aT of [aB, aD.el]) aT.classList.toggle("hidden", aQ);
    (aF.classList.toggle("hidden", !aQ),
      aG.classList.toggle("hidden", !aQ),
      aC.classList.toggle("hidden", aQ),
      aE.el.classList.toggle("hidden", aQ),
      aD.datGiaTri(aO.rate, 10000),
      aE.datGiaTri(Math.min(10, a6.upgrade.lastGain || 0), 10),
      aI.datChu(a6.upgrade.autoBtn.textContent),
      aH.datTat(a6.upgrade.startBtn.disabled),
      au.datTat(!1));
  }
  let aK = a6.upgrade.panel;
  (aK.win.classList.add("mbk-an"),
    V(aK, "setOpen", (aN) => {
      aN ? (aq.hien(), aJ()) : aq.an();
    }),
    V(a6.upgrade, "render", aJ),
    V(a6.upgrade, "floatGain", (aN) => {
      let aO = i(aq.g, "+" + aN, "mbk-cam mbk-giua mbk-bay", 665, 524, 172);
      aO.addEventListener("animationend", () => aO.remove());
    }));
  function aL() {
    if (!a4.visible || a4.current !== "bow" || !a5.data.ready) return;
    let aN = a7.bow,
      aO = aN ? aN.id : 0,
      aP = a6.page >= 1 ? a6.page : aO > 0 ? aO : 1,
      aQ = a5.data.bowById.get(aP);
    if (!aQ) return;
    let aR = aO > 0 && aP === aO;
    a9.fb.show(H(aP));
    let aS = aO <= 0 ? (aP > 1 ? 2 : 1) : aP > aO ? 2 : 0;
    (aa.classList.toggle("hidden", aS === 0),
      aa.classList.toggle("wp-bow-stamp-2", aS === 2),
      ai.dat(a5.data.bow, aP - 1),
      (ae.textContent = aQ.name),
      (af.textContent = String(aQ.step)),
      (ag.textContent = ""),
      T(aQ)
        .map(Bn)
        .forEach((b0, b1) => {
          let b2 = b1 < 4,
            b3 = b2 ? (b1 % 2 === 0 ? 514 : 708) : 514,
            b4 = b2 ? 263 + 32 * Math.floor(b1 / 2) : 327 + 32 * (b1 - 4);
          (i(ag, b0.nhan, "mbk-cam", b3, b4, b2 ? 110 : 170),
            i(ag, b0.gt, "mbk-so mbk-trang", b2 ? b3 + 110 : 684, b4 + 2.5, 70));
        }),
      (ah.textContent = aQ.history || ""));
    let aT = aN ? aN.slots : [],
      aU = aT.some((b0) => b0.item > 0);
    ((ab.src = M(aP, aU)),
      ac.forEach((b0) => {
        let b1 = aT[b0.i],
          b2 = !!b1 && b1.item > 0;
        (b0.el && b0.el.el.remove(),
          (b0.el = pt(
            a8,
            {
              x: 436,
              y: b0.y,
              icon: b2 ? a5.data.itemIcon(b1.item) : 0,
              count: b2 ? b1.count : void 0,
              id: b2 ? b1.item : 0,
              tat: !aR,
              onBam: () => {
                (a6.clickArrow(b0.i + 1), aL());
              },
            },
            a5.items,
          )));
      }));
    let aV = a6.picking ? [...a6.picker.querySelectorAll(".wp-picker-row")] : [];
    ((ad.textContent = ""),
      aV.length &&
        (r(ad, { x: 500, y: a6.picking === 1 ? 330 : 400, w: 260, h: 14 + 48 * aV.length }),
        aV.forEach((b0, b1) => {
          let b2 = q("button", "mbk-chon-dong");
          ((b2.type = "button"), r(b2, { x: 10, y: 7 + 48 * b1, w: 240, h: 46 }));
          let b3 = b0.querySelector("img"),
            b4 = q("span", "mbk-chon-hinh");
          (b3 && b3.src && (b4.style.backgroundImage = 'url("' + b3.src + "\x22)"),
            b2.append(b4, q("span", "mbk-chon-chu", (b0.querySelector("span") || b0).textContent)),
            b2.addEventListener("click", () => {
              (b0.click(), aL());
            }),
            ad.append(b2));
        })),
      ad.classList.toggle("hidden", aV.length === 0));
    let aW = a5.data.bowSkillsOf(aP),
      aX = aN ? aN.books : [],
      aY = aW.filter((b0) => aX.includes(b0.id)).length;
    ((ao.textContent = kt.skills.replace("$0", String(aY)).replace("$1", String(aW.length))),
      (ap.textContent = ""));
    let aZ = aW.length > 6 ? (834 - 429.5) / (aW.length - 1) : 79.6;
    (aW.forEach((b0, b1) => {
      let b2 = aX.includes(b0.id),
        b3 = !b2 && aR,
        b4 = o({
          khe: { x: 10, y: 10 },
          x: 429.5 + aZ * b1,
          y: 567,
          hinh: L(b0.icon),
          tat: !b2,
          vao: ap,
          onBam: b3
            ? () => {
                (a6.learn(b0), aL());
              }
            : void 0,
        });
      m(b4.el, (b5) => Ln(a5.skills ? a5.skills() : null, b4.el, b0, b2, b5));
    }),
      aj.datBat(a6.showCheck.on),
      aj.datTat(a6.showCheck.box.disabled),
      ak.datBat(a6.useCheck.on),
      ak.datTat(a6.useCheck.box.disabled),
      al.datTat(a6.upBtn.disabled),
      al.classList.toggle("hidden", !!a6.env.readOnly),
      am.classList.toggle("hidden", a6.grantBtn.classList.contains("hidden")));
  }
  return {
    el: a8,
    ve: aL,
    bat(aN) {
      (a8.classList.toggle("hidden", !aN),
        aN ? (a9.fb.play(), aL()) : (a9.fb.stop(), ad.classList.add("hidden")));
    },
  };
}
var z = C,
  P = B,
  nt = (a2) => a2.replace(/\s+/g, "\x20").replace(/:\s*$/, "").trim();
function Sn(a2) {
  let a3 = /^(.*\S)\s+(\S+)$/.exec(a2);
  return a3 ? { nhan: a3[1], gt: a3[2] } : { nhan: a2, gt: "" };
}
function jt(a2, a3) {
  let { win: a4, env: a5 } = a2,
    a6 = a4.pages.xiao,
    { store: a7 } = a5,
    a8 = et(a3.el, "mbk-tieu");
  (a8.classList.add("hidden"),
    j(a8, "xt-nen", 302, 155, 858, 491),
    j(a8, "khung-hinh", 302, 152, 229, 229));
  let a9 = dt(a8, { x: 311.5, y: 161.5, w: 210, h: 210, cw: 137, ch: 132 });
  (a9.fb.play(), j(a8, "xt-o", 539, 151, 366, 84));
  let aa = [539, 719],
    ab = [];
  for (let aQ = 0; aQ < 5; aQ++)
    for (let aR = 0; aR < 2; aR++) {
      let aS = 151 + 28 * aQ;
      ab.push({
        nhan: i(a8, "", "mbk-ngoc", aa[aR] + 10, aS + 0.5, 100),
        gt: i(a8, "", "mbk-so mbk-phai", aa[aR] + 80, aS + 3, 90),
      });
    }
  ab[0].gt.style.width = "270px";
  let ac = i(a8, "", "mbk-slab mbk-tieu-moi", 539, 299, 360, 85);
  (ac.classList.add("mbk-cuon"), i(a8, z.progress, "mbk-ngoc", 540, 393));
  let ad = n({ x: 629, y: 402.5, w: 256, h: 8, chu: "so", vao: a8 });
  (i(
    a8,
    z.intro.replace(/\s*\n\s*/g, "\x20"),
    "mbk-slab mbk-ngoc",
    312,
    425,
    583,
    88,
  ).classList.add("mbk-cuon"),
    i(a8, z.skills, "mbk-vang", 312, 539));
  let ae = et(a8),
    af = () => {
      let aT = [];
      for (let aU of a5.data.dongxiao) aT.some((aV) => aV.grade === aU.grade) || aT.push(aU);
      return aT;
    },
    ag = Gt(a8, {
      y: 160,
      h: 260,
      buoc: 38,
      veChu: (aT) => {
        let aU = a7.xiao,
          aV = aU && aU.id > 0 ? a5.data.xiaoById.get(aU.id) : null,
          aW = a5.data.xiaoById.get(a6.shown);
        return {
          chu: aT.name,
          mau:
            aV && aT.grade < aV.grade
              ? "#74cfc2"
              : aW && aT.grade === aW.grade
                ? "#73eebb"
                : "#145146",
        };
      },
      onChon: (aT) => {
        let aU = af()[aT];
        if (aU) {
          let aV = a7.xiao,
            aW = aV && aV.id > 0 ? a5.data.xiaoById.get(aV.id) : null;
          ((a6.shown = aW && aW.grade === aU.grade ? aW.id : aU.id), a6.render(), aP());
        }
      },
    });
  i(a8, "Bậc", "mbk-vang-vien", 937, 440);
  let ah = g({
      khe: { x: 10, y: 10 },
      kieu: "x",
      chu: "",
      x: 987,
      y: 436,
      w: 17.5,
      h: 35,
      nhan: z.prev,
      onBam: () => a6.prev.click(),
      vao: a8,
    }),
    ai = g({
      khe: { x: 10, y: 10 },
      kieu: "x",
      chu: "",
      x: 1114.5,
      y: 436,
      w: 17.5,
      h: 35,
      nhan: z.next,
      onBam: () => a6.next.click(),
      vao: a8,
    });
  (ah.classList.remove("mk-nut", "mk-nut--x"),
    ai.classList.remove("mk-nut", "mk-nut--x"),
    ah.classList.add("mbk-mui", "mbk-mui-trai"),
    ai.classList.add("mbk-mui", "mbk-mui-phai"));
  let aj = r(q("div", "mbk-bac"), { x: 1019.5, y: 438.5, w: 80, h: 30 });
  a8.append(aj);
  let ak = gt(a8, {
      chu: nt(z.show),
      x: 937,
      y: 487,
      kieu: "vang",
      onDoi: () => a6.showCheck.box.click(),
    }),
    al = gt(a8, { chu: z.use, x: 937, y: 527, kieu: "vang", onDoi: () => a6.useCheck.box.click() }),
    am = g({
      khe: { x: 10, y: 10 },
      kieu: "to",
      chu: z.train,
      x: 937.5,
      y: 571,
      onBam: () => a6.actBtn.click(),
      vao: a8,
    }),
    ao = (aT) => aT + 9,
    ap = (aT) => aT + 9,
    aq = rt({
      ten: "mbk-xt-tang",
      nen: ["xt-tang-nen", ao(300), ap(202), 662, 329],
      dong: [ao(919), ap(170)],
      onDong: () => a6.train.panel.setOpen(!1),
    });
  (j(aq.g, "xt-tang-bang", ao(318), ap(249), 622, 187),
    Dt(aq.g, "td-338", ao(482), ap(187), 338, P.trainTitle));
  let ar = i(aq.g, "", "mbk-cam mbk-giua", ao(336.5), ap(269), 72),
    as = r(q("div", "mbk-neo"), { x: ao(342.5), y: ap(296) });
  (aq.g.append(as),
    P.trainLabels
      .split("\x0a")
      .map(nt)
      .forEach((aT, aU) => i(aq.g, aT, "mbk-ngoc", ao(436.5), ap(270.5) + 40 * aU)));
  let au = i(aq.g, "", "mbk-slab mbk-vang", ao(556.5), ap(271.5), 360),
    av = i(aq.g, "", "mbk-slab mbk-vang", ao(556.5), ap(311.5), 360),
    aw = i(aq.g, "", "mbk-so", ao(556.5), ap(353), 360);
  i(aq.g, P.trainHint, "mbk-gt mbk-xanh", ao(569), ap(389));
  let ax = (aT, aU, aV, aW) =>
    g({
      khe: { x: 10, y: 10 },
      kieu: aU,
      chu: aT,
      x: ao(aV),
      y: ap(446),
      onBam: () => a6.train.panel.body.querySelectorAll(".wp-btn2")[aW].click(),
      vao: aq.g,
    });
  (ax(P.train, "vang", 320, 0), ax(P.useAll, "to", 527, 1), ax(P.cancel, "to", 737, 2));
  let ay = (aT) => aT + 15,
    az = (aT) => aT - 5,
    aA = rt({
      ten: "mbk-xt-nang",
      nen: ["xt-nang-nen", ay(398), az(106), 454, 550],
      dong: [ay(821), az(75)],
      onDong: () => a6.upgrade.panel.setOpen(!1),
    });
  (j(aA.g, "xt-nang-bg", ay(418), az(146), 414, 415),
    Dt(aA.g, "td-268", ay(491), az(90), 268, P.upTitle));
  let aB = [146, 304].map((aT) =>
    dt(aA.g, { x: ay(423), y: az(aT + 5), w: 105, h: 105, cw: 137, ch: 132 }),
  );
  [
    [P.name, 153],
    [P.grade, 190],
    [P.level, 227],
  ].forEach(([aT, aU]) => i(aA.g, nt(aT), "mbk-ngoc", ay(553), az(aU)));
  let aC = i(aA.g, "", "mbk-slab mbk-vang mbk-phai", ay(650), az(154), 172),
    aD = i(aA.g, "", "mbk-so mbk-phai", ay(650), az(192.5), 172),
    aE = i(aA.g, "", "mbk-so mbk-phai", ay(650), az(229), 172);
  (i(aA.g, P.after, "mbk-vang mbk-giua", ay(596), az(311), 183),
    [
      [P.name, 348],
      [P.grade, 385],
    ].forEach(([aT, aU]) => i(aA.g, nt(aT), "mbk-ngoc", ay(553), az(aU))));
  let aF = i(aA.g, "", "mbk-gt mbk-vang mbk-phai", ay(650), az(348), 172),
    aG = i(aA.g, "", "mbk-so mbk-phai", ay(650), az(387.5), 172);
  i(aA.g, nt(P.costTitle), "mbk-ngoc", ay(443), az(446));
  let aH = i(aA.g, "", "mbk-gt mbk-phai", ay(611), az(446), 186);
  i(aA.g, nt(P.copper), "mbk-ngoc", ay(443), az(473));
  let aI = i(aA.g, "", "mbk-so mbk-phai", ay(611), az(475.5), 186);
  (i(aA.g, nt(P.rateTitle), "mbk-ngoc", ay(443), az(500)),
    i(aA.g, nt(P.luckTitle), "mbk-ngoc", ay(443), az(527)));
  let aJ = n({ x: ay(635), y: az(509.5), w: 172, h: 8, vao: aA.g }),
    aK = n({ x: ay(635), y: az(536.5), w: 172, h: 8, chu: "so", vao: aA.g }),
    aL = g({
      khe: { x: 10, y: 10 },
      kieu: "to",
      chu: P.start,
      x: ay(420),
      y: az(571),
      onBam: () => a6.upgrade.startBtn.click(),
      vao: aA.g,
    }),
    aM = g({
      khe: { x: 10, y: 10 },
      kieu: "to",
      chu: P.auto,
      x: ay(630),
      y: az(571),
      onBam: () => a6.upgrade.autoBtn.click(),
      vao: aA.g,
    });
  function aN() {
    let aT = a7.xiao && a7.xiao.id > 0 ? a5.data.xiaoById.get(a7.xiao.id) : null;
    if (!aT || !a6.train.panel.open) return;
    let aU = a7.count(O.xiaoStone);
    ((ar.textContent = P.stone),
      (au.textContent = aT.name),
      (av.textContent = aT.grade + P.duan),
      (aw.textContent = a7.xiao.progress + "/" + aT.mastery),
      (as.textContent = ""),
      pt(
        as,
        {
          x: 0,
          y: 0,
          icon: a5.data.itemIcon(O.xiaoStone),
          count: aU,
          id: O.xiaoStone,
          tat: aU <= 0,
        },
        a5.items,
      ));
  }
  function aO() {
    let aT = a7.xiao,
      aU = aT && aT.id > 0 ? a5.data.xiaoById.get(aT.id) : null,
      aV = aU ? a5.data.xiaoById.get(aU.id + 1) : null;
    if (!aU || !aV || aT.state !== 2 || !a6.upgrade.panel.open) return;
    ((aC.textContent = aU.name),
      (aD.textContent = String(aU.grade)),
      (aE.textContent = aT.progress + "/" + aU.mastery),
      (aF.textContent = aV.name),
      (aG.textContent = String(aU.grade + 1)),
      aB[0].fb.show(I(aU.grade)),
      aB[1].fb.show(I(aV.grade)));
    let aW = a7.count(aU.goodsId) + a7.count(O.advanced);
    ((aH.textContent = (a5.data.itemName(aU.goodsId) || aU.goodsName) + "×" + aU.goodsCount),
      (aH.style.color = aW >= aU.goodsCount ? "rgb(56, 255, 38)" : "rgb(255, 36, 36)"),
      (aI.textContent = String(aU.copper)),
      aJ.datGiaTri(aU.successRate * 100, 10000),
      aK.datGiaTri(Math.min(aT.luck, aU.maxLucky), aU.maxLucky),
      aM.datChu(a6.upgrade.autoBtn.textContent),
      aL.datTat(a6.upgrade.startBtn.disabled));
  }
  for (let [aT, aU, aV] of [
    [a6.train, aq, aN],
    [a6.upgrade, aA, aO],
  ]) {
    let aW = aT.panel;
    (aW.win.classList.add("mbk-an"),
      V(aW, "setOpen", (aX) => {
        aX ? (aU.hien(), aV()) : aU.an();
      }),
      V(aT, "render", aV));
  }
  function aP() {
    if (!a4.visible || a4.current !== "xiao" || !a5.data.ready) return;
    let aX = a7.xiao,
      aY = a5.data.xiaoById.get(a6.shown);
    if (!aY) return;
    a9.fb.show(I(aY.grade));
    let aZ = W(aY.id);
    ab.forEach((b3) => {
      ((b3.nhan.textContent = ""), (b3.gt.textContent = ""));
    });
    let b0 = (b3, b4, b5) => {
      ((ab[b3].nhan.textContent = b4), (ab[b3].gt.textContent = b5));
    };
    (b0(0, nt(z.name), aY.name),
      (ab[0].gt.style.width = "270px"),
      b0(2, nt(z.grade), aY.grade + z.duan),
      b0(3, nt(z.level), aZ + "\x20" + z.levelUnit.trim()),
      b0(4, z.bonus, ""),
      U(aY)
        .map(Sn)
        .slice(0, 5)
        .forEach((b3, b4) => b0([6, 7, 8, 9, 5][b4], b3.nhan, b3.gt)),
      (ac.textContent = String(aY.des || "").replace(/<br\s*\/?>/gi, "\x0a")),
      ad.datGiaTri(
        aX && aX.id > 0 && a6.shown === aX.id
          ? aX.progress
          : aX && aX.id > a6.shown
            ? aY.mastery
            : 0,
        aY.mastery,
      ));
    let b1 = af();
    ag.dat(
      b1,
      Math.max(
        0,
        b1.findIndex((b3) => b3.grade === aY.grade),
      ),
    );
    let b2 = aX && aX.id > 0 ? a5.data.xiaoById.get(aX.id) : null;
    ((ae.textContent = ""),
      aY.skills.forEach((b3, b4) => {
        let b5 = a5.data.xiaoSkillById.get(b3),
          b6 = !!b2 && b2.id >= a6.shown,
          b7 = o({
            khe: { x: 10, y: 10 },
            x: 327 + 82 * b4,
            y: 573,
            hinh: L(b5 ? b5.icon : 0),
            tat: !b6,
            vao: ae,
          }),
          b8 = a5.skills ? a5.skills() : null;
        b8 && b8.bindTip && b8.bindTip(b7.el, () => ({ skill: { id: b3, isLearn: b6 ? 1 : 0 } }));
      }),
      (aj.textContent = a6.pageText.textContent.replace(/\(.*\)/, "").trim()),
      ah.datTat(a6.prev.disabled),
      ai.datTat(a6.next.disabled),
      ak.datBat(a6.showCheck.on),
      ak.datTat(a6.showCheck.box.disabled),
      al.datBat(a6.useCheck.on),
      al.datTat(a6.useCheck.box.disabled),
      am.datChu(a6.actBtn.textContent),
      am.datTat(a6.actBtn.disabled),
      am.classList.toggle("hidden", a6.actBtn.classList.contains("hidden")));
  }
  return {
    el: a8,
    ve: aP,
    bat(aX) {
      (a8.classList.toggle("hidden", !aX), aX ? (a9.fb.play(), aP()) : a9.fb.stop());
    },
  };
}
function co(a2, a3) {
  let a4 = a3.win.tabs,
    a5 = E.map((ah) => a3.view(ah));
  if (a5.some((ah) => !ah) || E.some((ah) => !a4.items.get(ah))) return !1;
  a2.addStyle("css/m/binh-khi.css");
  let a6 = c({
    tieuDe: Y["人物属性"],
    x: 86,
    y: 51,
    w: 1108,
    h: 625,
    tieuDeW: 385,
    ten: "mbk-win",
    onDong: () => a3.panel.close(),
  });
  e({ x: 96, y: 132, w: 1088, h: 534, vao: a6.el });
  let a7 = q("div", "mbk-i mbk-i-nen");
  (r(a7, { x: 293, y: 141, w: 880, h: 516 }), a6.el.append(a7));
  let a8 = () => a3.win.visible && a4.tab === "weapon",
    a9 = () => (a4.active && a4.active.tab === "weapon" ? a4.active.key : ""),
    aa = {};
  E.forEach((ah, ai) => {
    let aj = {
      pages: { [ah]: a5[ai].m.page },
      get visible() {
        return a8();
      },
      get current() {
        return a9();
      },
    };
    aa[ah] = { anqi: Zt, bow: Kt, xiao: jt }[ah]({ win: aj, env: a5[ai].m.env }, a6);
  });
  let ab = r(q("div", "mbk-the"), { x: 0, y: 0, w: 0, h: 0 });
  a6.el.append(ab);
  let ac = () => E.filter((ah) => !a4.items.get(ah).button.classList.contains("hidden")),
    ad = "";
  function ae() {
    ab.textContent = "";
    let ah = ac(),
      ai = d({
        ds: ah.map((ak) => D[ak]),
        x: 104,
        y: 142,
        kieu: "trai",
        vao: ab,
        chon: Math.max(0, ah.indexOf(a9())),
        onChon: (ak) => {
          (a4.items.get(ah[ak]).button.click(), ai.datChon(Math.max(0, ah.indexOf(a9()))));
        },
      }),
      aj = d({
        ds: [D.char, D.weapon],
        x: 459.5,
        y: 84,
        kieu: "ngang",
        vao: ab,
        chon: 1,
        onChon: (ak) => {
          ak === 0 ? a4.selectTab("char") : aj.datChon(1);
        },
      });
  }
  function af() {
    let ah = a8() && a9() !== "";
    if ((a3.win.root.classList.toggle("mbk-an", ah), ah)) {
      let ai = a9() + "|" + ac().join();
      if ((a6.mo || a6.hien(), ai !== ad)) {
        ((ad = ai), ae());
        for (let aj of E) aa[aj].bat(aj === a9());
      }
    } else {
      if (a6.mo) {
        ((ad = ""), a6.an());
        for (let ak of E) aa[ak].bat(!1);
      }
    }
  }
  let ag = () => {
    a6.mo && aa[a9()] && aa[a9()].ve();
  };
  return (
    E.forEach((ah, ai) => {
      (V(a5[ai].m.page, "onStore", ag), V(a5[ai].m.page, "render", ag));
    }),
    new MutationObserver(af).observe(a3.win.root, {
      attributes: !0,
      attributeFilter: ["class"],
      subtree: !0,
    }),
    af(),
    !0
  );
}
function ro(a2) {
  let a3 = {};
  a2.bus.emit("weapon:m-noi", a3);
  let a4 = {};
  if ((a2.bus.emit("attr:m-noi", a4), !a3.win || !a4.panel)) return;
  a2.addStyle("css/m/binh-khi.css");
  let { win: a5, env: a6 } = a3,
    a7 = a5.light.bind(a5);
  a5.light = () => {
    let ah = a5.weaponTab ? [...a5.weaponTab.parentNode.children] : [],
      ai = ah.map((aj) => aj.classList.contains("is-down"));
    (a7(), (a5.lit = !1), ah.forEach((aj, ak) => aj.classList.toggle("is-down", ai[ak])));
  };
  let a8 = c({
    tieuDe: Y["人物属性"],
    x: 86,
    y: 51,
    w: 1108,
    h: 625,
    tieuDeW: 385,
    ten: "mbk-win",
    onDong: () => a4.panel.close(),
  });
  e({ x: 96, y: 132, w: 1088, h: 534, vao: a8.el });
  let a9 = q("div", "mbk-i mbk-i-nen");
  (r(a9, { x: 293, y: 141, w: 880, h: 516 }), a8.el.append(a9));
  let aa = Cn();
  for (let ah of ["ask", "answer"]) a6.confirm[ah] = aa[ah];
  Object.defineProperty(a6.confirm, "visible", { get: () => aa.visible });
  for (let ai of ["message", "okButton", "cancelButton"])
    Object.defineProperty(a6.confirm, ai, { get: () => aa[ai] });
  let ab = { anqi: Zt(a3, a8), bow: Kt(a3, a8), xiao: jt(a3, a8) },
    ac = r(q("div", "mbk-the"), { x: 0, y: 0, w: 0, h: 0 });
  a8.el.append(ac);
  let ad = [];
  function ae() {
    ((ac.textContent = ""),
      (ad = E.filter((ao) => !a5.menuButtons[ao].classList.contains("hidden"))));
    let aj = d({
        ds: ad.map((ao) => D[ao]),
        x: 104,
        y: 142,
        kieu: "trai",
        vao: ac,
        chon: Math.max(0, ad.indexOf(a5.current)),
        onChon: (ao) => {
          (a5.select(ad[ao]), aj.datChon(Math.max(0, ad.indexOf(a5.current))));
        },
      }),
      ak = [...a5.weaponTab.parentNode.children].filter((ao) => !ao.classList.contains("hidden")),
      al = ak.indexOf(a5.weaponTab),
      am = d({
        ds: ak.map((ao) => (ao.textContent || "").trim()),
        x: ak.length > 2 ? 369 : 459.5,
        y: 84,
        kieu: "ngang",
        vao: ac,
        chon: al,
        onChon: (ao) => {
          (ao !== al && ak[ao].click(), am.datChon(al));
        },
      });
  }
  function af() {
    let aj = a5.visible && a4.panel.visible;
    if ((a5.frame.classList.toggle("mbk-an", aj), aj)) {
      (a8.mo || a8.hien(), ae());
      for (let ak of E) ab[ak].bat(ak === a5.current);
    } else {
      if (a8.mo) {
        a8.an();
        for (let al of E) ab[al].bat(!1);
        aa.answer(!1);
      }
    }
  }
  let ag = a0(() => {
    a8.mo && ab[a5.current] && ab[a5.current].ve();
  });
  (V(a5, "sync", af),
    V(a5, "onStore", (aj) => {
      ((aj === "features" || aj === "attr" || aj === "reset") && a8.mo && ae(), ag());
    }),
    V(a5, "render", ag),
    af());
}
export { ro as dung, co as dungXem };
