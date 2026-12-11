import { a as d, b as e, c as f, d as g, f as h } from "./chunk-OYULOURX.js";
import { a as i } from "./chunk-36AYNLEF.js";
import "./chunk-56EPH2IP.js";
import "./chunk-EWN7VH5J.js";
import {
  A as j,
  B as l,
  C as m,
  F as n,
  M as o,
  O as p,
  T as r,
  ba as s,
  ea as t,
  p as u,
  q as v,
  t as w,
  u as x,
  z as y,
} from "./chunk-L26IDQ3S.js";
import { a as A } from "./chunk-5CGN6LVN.js";
import { A as B, B as D, C, a as H } from "./chunk-3LTENEVM.js";
import { b as I, q as L } from "./chunk-XUEWC4VW.js";
import "./chunk-YK442HTZ.js";
import "./chunk-RDTCHREO.js";
import "./chunk-WKYB46DC.js";
import "./chunk-SSHGDYFI.js";
import "./chunk-JCWZ3BKM.js";
import "./chunk-R7R6YKHH.js";
import "./chunk-JPJB2LUO.js";
import "./chunk-G7DFYPEP.js";
import "./chunk-5KNA3AGO.js";
import { a as M, c as N } from "./chunk-6FNWBOG3.js";
import { d as O } from "./chunk-6R4OMS7L.js";
import "./chunk-5WUPSKXB.js";
import "./chunk-7POM45SP.js";
import "./chunk-PZ4QCT6Y.js";
import "./chunk-HROAJWRT.js";
import "./chunk-IHQ6HGSG.js";
import "./chunk-PYORAQIA.js";
import { w as S } from "./chunk-MBGQJ7I7.js";
import "./chunk-QNC2KIPX.js";
import { i as T } from "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var Q = "rgb(255, 186, 47)",
  vt = [
    ["攻击", "atk"],
    ["防御", "def"],
    ["暴击", "crit"],
    ["闪避", "dodge"],
    ["生命上限", "hp"],
  ],
  it = [
    ["school", "schoolSkills", "门派武学包含："],
    ["gangster", "gangsterSkills", "江湖绝学包含："],
    ["others", "otherSkills", "其他绝学包含："],
  ],
  Nt = 74.3,
  mt = () => null;
function Tt(U, V, a0, a1) {
  let a2 = mt(),
    a3 =
      a2 && a2.tipModel
        ? a2.tipModel({ id: V.id, isDanTian: 1, level: 1, isLearn: a0 ? 1 : 0 })
        : null;
  return a3
    ? i(U, a3, a1)
    : o({
        neo: U,
        w: 400,
        dong: [
          { chu: V.name, mau: Q },
          { chu: V.desc, kieu: "mo-ta" },
        ],
        xuyen: a1,
      });
}
function xt(U) {
  let V = [],
    a0 = null;
  for (let a1 of I(N(D, [M.GREEN, M.ORANGE, M.PURPLE]), M.WHITE))
    a1.text === "\x0a"
      ? (a0 = null)
      : a1.text.trim() &&
        (a0 || ((a0 = { chu: "", kieu: "mo-ta", mau: a1.color }), V.push(a0)), (a0.chu += a1.text));
  o({ neo: U, w: 400, dong: V });
}
var bt = (U) =>
  String(H[U] || "")
    .replace(/<[^>]*>/g, "")
    .trim();
function qt(U) {
  let V = {};
  U.bus.emit("attr:m-noi", V);
  let a0 = {};
  if ((U.bus.emit("meridian:m-noi", a0), !V.panel || !a0.dantian)) return;
  (U.addStyle("css/m/kinh-mach.css"), (mt = () => U.game.skillBar || null));
  let { dantian: a1, wuxuedan: a2, cx: a3 } = a0,
    a4 = Ct(a1, a3),
    a5 = It(a1, a4);
  (Bt(a2, a3), yt(V.panel, a1, a3, a4, a5));
}
function Rt(U, V) {
  let a0 = V.view("dantian");
  return a0
    ? (U.addStyle("css/m/kinh-mach.css"),
      (mt = () => U.game.skillBar || null),
      yt(V.panel, a0.m.page, a0.m.cx, { dongNeuMo() {} }, { dong() {} }),
      !0)
    : !1;
}
function yt(U, a0, a1, a2, a3) {
  let a4 = j({
    tieuDe: "Thuộc tính",
    x: 86,
    y: 51,
    w: 1108,
    h: 625,
    tieuDeW: 385,
    ten: "mkm-dd",
    onDong: () => U.close(),
  });
  (m({ x: 94, y: 132, w: 1088, h: 534, vao: a4.el }), d(a4.el, "dd-nen", 291, 141, 880, 516));
  let a5 = v(u("div", "mkm-the"), { x: 0, y: 0, w: 0, h: 0 });
  a4.el.append(a5);
  let a6 = null,
    a7 = [],
    a8 = () => {
      ((a5.textContent = ""),
        (a7 = [...U.root.querySelectorAll(".cp-menu > .cp-menu-btn")].filter(
          (av) => !av.classList.contains("hidden"),
        )));
      let ar = [...U.root.querySelectorAll(".wp-tabs > button")].filter(
          (av) => !av.classList.contains("hidden"),
        ),
        as = (av) => (av.textContent || "").trim();
      a6 = l({
        ds: a7.map(as),
        x: 104,
        y: 142,
        kieu: "trai",
        vao: a5,
        onChon: (av) => a7[av] && a7[av].click(),
      });
      let au = l({
        ds: ar.map(as),
        x: ar.length > 2 ? 369 : 459.5,
        y: 84,
        kieu: "ngang",
        vao: a5,
        onChon: (av) => {
          (ar[av].click(), au.datChon(0));
        },
      });
      au.datChon(
        Math.max(
          0,
          ar.findIndex((av) => av.classList.contains("is-down")),
        ),
      );
    },
    a9 = v(u("div", "mkm-dd-phim mkm-bam"), { x: 306, y: 156, w: 359, h: 359 });
  ((a0.movie.style.left = "0px"),
    (a0.movie.style.top = "7px"),
    (a0.movie.style.transformOrigin = "0 0"),
    (a0.movie.style.transform = "scale(1.67)"),
    (a0.closed.style.left = "0px"),
    (a0.closed.style.top = "150px"),
    (a0.closed.style.width = "359px"));
  let aa = (ar, as, au, av) => {
    ((ar.style.left = as + "px"),
      (ar.style.top = au + "px"),
      (ar.style.transformOrigin = "0 0"),
      (ar.style.transform = "scale(" + av + ")"));
  };
  (aa(a0.qiRight.img, 73 * 1.67, 7 + 34 * 1.67, 1.67),
    aa(a0.qiRightWife.img, 47 * 1.67, 7 + 75 * 1.67, 1.67),
    a9.append(a0.movie, a0.qiRight.img, a0.qiRightWife.img, a0.closed),
    a4.el.append(a9));
  let ab = v(u("div", "mkm-dd-khi mkm-bam"), { x: 740, y: 162, w: 100, h: 70 });
  (aa(a0.qiLeftWife.img, 42 * 0.7, 0, 0.7),
    aa(a0.qiLeftBox, 0, 0, 0.7),
    ab.append(a0.qiLeftWife.img, a0.qiLeftBox),
    a4.el.append(ab));
  let ac = e(a4.el, "Luồng Khí", "mkm-ngoc mkm-giua mkm-bam", 700, 145, 180, 27);
  ((ac.dataset.vlTap = "1"), (a9.dataset.vlTap = "1"), (ab.dataset.vlTap = "1"));
  for (let ar of [ac, a9, ab])
    (ar.addEventListener("click", () => xt(ar)),
      ar.addEventListener("contextmenu", (as) => {
        (as.preventDefault(), xt(ar));
      }));
  e(a4.el, C.attr.replace(/[:\s]+$/, ""), "mkm-ngoc mkm-giua", 690, 229, 200, 27);
  let ad = vt.map((as, au) => ({
    ten: e(a4.el, "", "mkm-ngoc", 689, 260.5 + 28 * au, 90, 27),
    so: e(a4.el, "", "mkm-vang mkm-giua mkm-so", 784, 260.5 + 28 * au, 108, 27),
  }));
  e(a4.el, C.skill.replace(/[:\s]+$/, ""), "mkm-ngoc mkm-giua", 690, 404, 200, 27);
  let ae = String(H["Dantian#所有门派武学江湖绝学其他绝学"]),
    af = [...ae.matchAll(/<u>([^<]+)<\/u>/g)].map((as) => as[1]),
    ag = (/\+\$\d+ (\S+)/.exec(ae) || [0, ""])[1],
    ah = it.map((as, au) => {
      let av = e(a4.el, af[au] || "", "mkm-xanh mkm-gach mkm-bam", 689, 435.5 + 28 * au, 109, 27);
      return (
        (av.dataset.vlTap = "1"),
        { ten: av, so: e(a4.el, "", "mkm-vang mkm-giua mkm-so", 803, 435.5 + 28 * au, 89, 27) }
      );
    }),
    ai = null;
  (ah.forEach(({ ten: as }, au) =>
    as.addEventListener("click", () => ai && At(as, a1, ai, it[au])),
  ),
    e(a4.el, bt("Dantian#丹田等级对应可学新武学（需秘籍书）："), "mkm-vang", 312, 539, 840, 27));
  let aj = Array.from({ length: 8 }, (as, au) =>
      s({ x: 312 + au * Nt, y: 575.5, vao: a4.el, khe: 14 }),
    ),
    ak = () => {
      let as = a0.cfg && a0.cfg.levels[a0.viewLevel() - 1];
      return as ? a0.cfg.skills.slice(0, Math.max(0, as.maxSkill)) : [];
    };
  aj.forEach((as, au) =>
    p(as.el, (av) => {
      let aw = ak()[au];
      return aw ? Tt(as.el, aw, !!a0.st && (a0.st.learned & (1 << au)) !== 0, av) : null;
    }),
  );
  let al = t({
    x: 935,
    y: 160,
    w: 220,
    h: 291,
    dongCao: 43,
    kieu: "tron",
    vao: a4.el,
    veDong: (as, au, av) => {
      (av.classList.add("mkm-dong"),
        au < al.xong && (av.classList.add("is-xong"), av.append(u("span", "mkm-tick"))),
        av.append(u("span", "mkm-dong-ten", as)));
    },
    onChon: (as, au) => a0.setView(au + 1),
  });
  ((al.xong = 0), al.el.classList.add("mkm-ds"));
  let am = "";
  e(a4.el, C.intro.replace(/\n/g, "\x20"), "mkm-slab mkm-reu mkm-deu mkm-wrap", 925, 456, 225, 100);
  let an = n({
    kieu: "to",
    chu: C.start,
    x: 937.5,
    y: 562,
    onBam: () => a0.openDrawer(),
    vao: a4.el,
  });
  function ao() {
    let as = a0.cfg,
      au = a0.st;
    if (!as || !au) return;
    let av = a0.viewLevel(),
      aw = as.levels[av - 1];
    if (!aw) return;
    let ax = as.top + ":" + au.level;
    (ax !== am &&
      ((am = ax),
      (al.xong = au.level),
      al.datDs(
        Array.from({ length: as.top }, (aA, aB) => B[aB] || as.levels[aB].name),
        !0,
      )),
      al.datChon(av - 1),
      al.cuonToi(av - 1));
    let ay = vt.filter(([, aA]) => aw[aA] > 0);
    (ad.forEach((aA, aB) => {
      ((aA.ten.textContent = ay[aB] ? H[ay[aB][0]] : ""),
        (aA.so.textContent = ay[aB] ? "+" + aw[ay[aB][1]] : ""));
    }),
      (ai = aw),
      ah.forEach((aA, aB) => {
        aA.so.textContent = "+" + aw[it[aB][0]] + "\x20" + ag;
      }));
    let az = ak();
    (aj.forEach((aA, aB) => {
      let aC = az[aB];
      aA.el.classList.toggle("hidden", !as.skills[aB]);
      let aD = (au.learned & (1 << aB)) !== 0;
      aA.datDo(aC ? { hinh: L(aC.icon), tat: !aD, nhan: aC.name } : {});
    }),
      an.datTat(a0.upBtn.disabled));
    for (let aA of ad.map((aB) => aB.ten)) h(aA);
  }
  let ap = () => U.visible && !a0.root.classList.contains("hidden") && f(U);
  function aq() {
    let as = ap();
    if ((U.root.classList.toggle("mkm-an-dd", as), as)) {
      a4.mo || (a8(), a4.hien());
      let au = a7.findIndex((av) => av.classList.contains("is-down"));
      (a6.datChon(Math.max(0, au)), ao());
    } else a4.mo && (a4.an(), a2.dongNeuMo(), a3.dong(), U.visible && T(U.root));
  }
  (g(a0, "render", S(ao)),
    new MutationObserver(aq).observe(U.root, {
      attributes: !0,
      attributeFilter: ["class"],
      subtree: !0,
    }),
    aq());
}
function At(U, V, a0, [, a1, a2]) {
  let a3 = (a0[a1] || []).map((a6) => V.skillName(a6)).filter(Boolean),
    a4 = o({ neo: U, w: 400, dong: [{ chu: bt(a2), mau: Q }] }),
    a5 = u("div", "mkm-ds-luoi");
  for (let a6 of a3) a5.append(u("span", "mkm-ds-ten", "[" + a6 + "]"));
  (a4.noiDung.append(a5), a4.datCho());
}
function Ct(U, V) {
  let a0 = U.drawer,
    a1 = y({ ten: "mkm-dd-pa", an: !0 });
  (a1.append(u("div", "mk-che mkm-toi")),
    d(a1, "pa-nen", 385.25, 65, 461.5, 350),
    d(a1, "pa-tieu", 482, 41, 268, 60),
    d(a1, "dd-chu", 537.75, 48, 156.5, 41));
  let a2 = v(u("div", "mkm-abs"), { x: 0, y: -107, w: 0, h: 0 });
  a1.append(a2);
  let a3 = w(x(u("button", "mk-close mkm-xh-dong"), 80, 80));
  ((a3.type = "button"),
    a3.setAttribute("aria-label", "Đóng"),
    a3.addEventListener("click", () => a0.close()),
    v(a3, { x: 811, y: 34 }),
    a1.append(a3),
    m({ x: 409, y: 219, w: 414, h: 236, vao: a2 }));
  for (let af of [233, 273]) a2.append(v(u("div", "mkm-ocell"), { x: 631, y: af, w: 182, h: 30 }));
  let a4 = e(a2, "", "mkm-cam mkm-giua", 405, 233, 100, 27),
    a5 = s({ x: 425, y: 260, vao: a2 }),
    a6 = 0;
  (O(a5.el, () => (a6 ? { id: a6 } : null)),
    e(a2, C.need.replace(/[:\s]+$/, ""), "mkm-ngoc", 521, 235, 105, 27));
  let a7 = e(a2, "", "mkm-xanh mkm-o", 641, 235, 172, 27);
  e(a2, C.odds.replace(/[:\s]+$/, ""), "mkm-ngoc mkm-nhan-pa", 521, 275, 120, 27);
  let a8 = e(a2, "", "mkm-vang mkm-so", 641, 275, 172, 27);
  e(a2, C.zhufu.replace(/[:\s]+$/, ""), "mkm-ngoc", 521, 313, 105, 27);
  let a9 = r({ x: 632, y: 323, w: 181, h: 8, chu: "so", vao: a2 }),
    aa = v(u("div", "mkm-abs mkm-slab mkm-loi"), { x: 425, y: 352, w: 368, h: 57 });
  a2.append(aa);
  for (let ag of C.zhufuTip.split("\x0a")) {
    let ah = u("div", "mkm-loi-dong");
    (ah.append(u("span", "", ag)), aa.append(ah));
  }
  let ab = n({
      kieu: "to",
      chu: C.start,
      x: 411,
      y: 425,
      onBam: () => a0.startBtn.click(),
      vao: a2,
    }),
    ac = n({ kieu: "to", chu: C.auto, x: 621, y: 425, onBam: () => ad.xinTuDong(), vao: a2 });
  v(aa, { y: 341 });
  let ad = {
    el: a1,
    xinTuDong: () => a0.toggleAuto(),
    dongNeuMo: () => {
      a0.visible && a0.close();
    },
    tenVatPham: () => a4.textContent,
  };
  function ae() {
    let ai = U.cfg,
      aj = U.st,
      ak = U.root && !U.root.classList.contains("hidden") && a0.visible,
      al = ai && aj ? ai.levels[aj.level - 1] : null;
    if (!ak || !al) {
      a1.classList.add("hidden");
      return;
    }
    let am = ai.items.get(al.itemId),
      an = al.itemName || (am ? am.name : ""),
      ao = al.itemCount,
      ap = V.countItem(al.itemId);
    ((a4.textContent = an),
      h(a4),
      (a6 = al.itemId),
      a5.datDo({ hinh: am ? L(am.icon) : "", so: ap >= 0 ? ap : "", tat: ap === 0 }),
      (a7.textContent = "[" + an + "] x " + ao),
      a7.classList.toggle("mkm-do", ap >= 0 && ap < ao),
      h(a7),
      (a8.textContent = al.rate / 100 + "%"),
      a9.datGiaTri(aj.lucky, al.luckyMax));
    for (let ar of aa.children) h(ar);
    (ab.datChu(a0.startBtn.textContent),
      ab.datTat(a0.startBtn.disabled),
      ac.datChu(a0.autoBtn.textContent),
      ac.datTat(a0.autoBtn.disabled));
    let aq = a1.classList.contains("hidden");
    (a1.classList.remove("hidden"), aq && T(a1));
  }
  return (
    g(U, "renderDrawer", S(ae)),
    new MutationObserver(ae).observe(a0.root, {
      attributes: !0,
      subtree: !0,
      childList: !0,
      characterData: !0,
    }),
    new MutationObserver(ae).observe(U.root, { attributes: !0, attributeFilter: ["class"] }),
    ad
  );
}
function It(U, V) {
  let a0 = U.drawer,
    a1 = y({ ten: "mkm-dd-hoi", an: !0 });
  ((a1.dataset.stack = "modal"),
    (a1.style.zIndex = "55"),
    a1.append(u("div", "mk-che")),
    d(a1, "hoi-nen", 319.25, 430, 593.5, 272));
  let a2 = e(a1, "", "mkm-slab mkm-hoi-do", 376, 450, 476, 27),
    a3 = e(a1, "", "mkm-slab mkm-hoi-ds", 376, 487, 476, 108),
    a4 = () => a1.classList.add("hidden");
  return (
    n({
      kieu: "to",
      chu: "Xác Nhận",
      x: 409,
      y: 605,
      onBam: () => {
        (a4(), a0.toggleAuto());
      },
      vao: a1,
    }),
    n({ kieu: "to", chu: "Hủy Bỏ", x: 619, y: 605, onBam: a4, vao: a1 }),
    (V.xinTuDong = () => {
      if (a0.auto) {
        a0.toggleAuto();
        return;
      }
      ((a2.textContent =
        "Muốn tự động dùng [" + V.tenVatPham() + "] trong túi để tăng cấp Đan Điền?"),
        a3.replaceChildren(),
        [
          "Dừng tự động tăng khi:",
          "1. Đạo cụ tăng trong túi đã dùng hết.",
          "2. Tăng cấp Đan Điền thành công đến cấp tiếp theo.",
          "3. Thử tăng bằng tay hoặc tiếp tục tăng tự động.",
        ].forEach((a5, a6) => {
          (a6 > 0 && a3.append(document.createElement("br")), a3.append(a5));
        }),
        a1.classList.remove("hidden"),
        T(a1),
        h(a2));
    }),
    { dong: a4 }
  );
}
function Bt(U, V) {
  let a0 = j({
    tieuDe: "Đan điền võ học đơn",
    x: 37,
    y: 35,
    w: 603,
    h: 677,
    tieuDeW: 300,
    ten: "mkm-dv",
    onDong: () => U.close(),
  });
  (d(a0.el, "dv-nen", 53, 76, 569, 597.5),
    e(a0.el, "Cấp Đan Điền hiện tại", "mkm-ngoc", 81, 87, 250, 27));
  let a1 = e(a0.el, "", "mkm-ngoc", 380, 87, 218, 27);
  ((a1.style.textAlign = "right"),
    e(
      a0.el,
      "Võ học Đan Điền có thể học với cấp hiện tại",
      "mkm-vang mkm-giua",
      70,
      143.5,
      540,
      27,
    ));
  let a2 = Array.from({ length: 8 }, (ac, ad) =>
    s({
      x: 82 + 65 * ad,
      y: 182.5,
      vao: a0.el,
      khe: 5,
      onBam: () => {
        let ae = U.skills.children[ad];
        ae && (ae.click(), aa());
      },
    }),
  );
  a2.forEach((ac, ad) =>
    p(ac.el, (ae) => {
      let af = U.cfg && U.cfg.skills[ad];
      return af ? Tt(ac.el, af, !!U.st && (U.st.learned & (1 << ad)) !== 0, ae) : null;
    }),
  );
  let a3 = (ac) =>
      ac.map(([ad, ae]) => '<span style="color:' + ae + "\x22>" + ad + "</span>").join(""),
    a4 = e(a0.el, "", "mkm-slab mkm-wrap", 72, 292, 539, 50);
  a4.innerHTML = a3([
    ["Đan Điền võ học đơn:\n", Q],
    [
      "Có thể học bất kỳ một võ học Đan Điền nào mà không cần đến sách kỹ năng",
      "rgb(244, 237, 138)",
    ],
  ]).replace(/\n/g, "<br>");
  let a5 = e(a0.el, "", "mkm-slab mkm-wrap", 81, 364, 495, 150);
  a5.innerHTML = a3([
    ["Các bước:\n", Q],
    [
      "1: Hãy chọn một trong những loại võ học Đan Điền chưa học\n2: Sau khi chọn, nhấp nút Bắt đầu học, sẽ được học ngay\nTrong quá trình học sẽ không mất bất kỳ sách Kỹ Năng Đan Điền nào, nhưng sẽ mất 1 Đan Điền Võ Học Đơn",
      "rgb(244, 237, 138)",
    ],
  ]).replace(/\n/g, "<br>");
  let a6 = s({ x: 308, y: 540, vao: a0.el }),
    a7 = 0;
  O(a6.el, () => (a7 ? { id: a7 } : null));
  let a8 = e(a0.el, "", "mkm-slab mkm-giua", 72, 604, 540, 27),
    a9 = n({ kieu: "to", chu: H["学习"], x: 239, y: 635, onBam: () => U.learn(), vao: a0.el });
  function aa() {
    let ac = U.cfg,
      ad = U.st;
    if (!ac || !ad || !a0.mo) return;
    a1.textContent = "";
    let ae = B[Math.max(1, ad.level) - 1] || "",
      [af, ag] = /^(Cấp \d+) (\[.*\])$/.exec(ae) ? [RegExp.$1, RegExp.$2] : [ae, ""];
    a1.append(u("span", "mkm-ngoc", af + "\x20"), u("span", "mkm-xanh", ag));
    let ah = U.skills.children.length;
    a2.forEach((an, ao) => {
      let ap = ao < ah ? ac.skills[ao] : null;
      (an.el.classList.toggle("hidden", !ap),
        ap &&
          an.datDo({
            hinh: L(ap.icon),
            tat: (ad.learned & (1 << ao)) === 0,
            chon: U.picked === ap,
            nhan: ap.name,
          }));
    });
    let ai = ac.items.get(ac.itemPill);
    a7 = ac.itemPill;
    let aj = V.countItem(ac.itemPill);
    a6.datDo({ hinh: ai ? L(ai.icon) : "", so: aj >= 0 ? aj : "", tat: aj === 0 });
    let ak = U.picked,
      al = ak ? ac.skills.indexOf(ak) : -1,
      am = al >= 0 && (ad.learned & (1 << al)) !== 0;
    ((a8.textContent = ak
      ? ak.name + ":\x20" + (am ? A["OrderListRender#已学"] : A["OrderListRender#未学"])
      : ""),
      a8.classList.toggle("mkm-xanh", !!ak && am),
      a8.classList.toggle("mkm-do-nhat", !!ak && !am),
      a9.datTat(U.learnBtn.disabled));
  }
  (g(U, "render", aa), g(U, "paintPill", aa));
  let ab = () => {
    (U.win.root.classList.toggle("mkm-an-dv", U.visible),
      U.visible !== a0.mo && (U.visible ? (a0.hien(), aa()) : a0.an()));
  };
  new MutationObserver(ab).observe(U.win.root, { attributes: !0, attributeFilter: ["class"] });
}
export { qt as dung, Rt as dungXem };
