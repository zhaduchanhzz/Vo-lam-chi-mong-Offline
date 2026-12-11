import { a as d, b as e, c as f, d as g, f as h } from "./chunk-OYULOURX.js";
import {
  A as i,
  B as k,
  C as m,
  F as n,
  M as o,
  O as p,
  T as q,
  ba as r,
  p as t,
  q as u,
  t as w,
  u as x,
  z,
} from "./chunk-L26IDQ3S.js";
import { b as y } from "./chunk-NZQHGTL2.js";
import "./chunk-R36NKMCD.js";
import { D as B, a as C } from "./chunk-3LTENEVM.js";
import "./chunk-E5IESI6W.js";
import { g as E, q as F } from "./chunk-XUEWC4VW.js";
import { a as G, c as H, d as K, e as L } from "./chunk-6FNWBOG3.js";
import { d as M } from "./chunk-6R4OMS7L.js";
import "./chunk-5WUPSKXB.js";
import "./chunk-7POM45SP.js";
import "./chunk-PZ4QCT6Y.js";
import "./chunk-RT7KKQA7.js";
import "./chunk-53P25WNB.js";
import "./chunk-HROAJWRT.js";
import "./chunk-IHQ6HGSG.js";
import "./chunk-PYORAQIA.js";
import "./chunk-MBGQJ7I7.js";
import "./chunk-DIDV7LM4.js";
import "./chunk-AW75MBJ3.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QNC2KIPX.js";
import { i as N } from "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var U = { x: 318, y: 156, he: 0.85 },
  dt = { x: 560, y: 160, w: 251, h: 296 };
function rt(O, S) {
  O.replaceChildren();
  for (let a0 of S) {
    let a1 = t("div");
    for (let a2 of a0) {
      let a3 = t("span", "", a2.t);
      ((a3.style.color = a2.c), a1.append(a3));
    }
    O.append(a1);
  }
}
function Ct(O) {
  let S = {};
  O.bus.emit("attr:m-noi", S);
  let a0 = {};
  if ((O.bus.emit("meridian:m-noi", a0), !S.panel || !a0.jingjie)) return;
  (O.addStyle("css/m/kinh-mach.css"), O.addStyle("css/m/canh-gioi.css"));
  let { jingjie: a1, cx: a2 } = a0,
    a3 = ut(a1, a2);
  lt(S.panel, a1, a2, a3);
}
function Tt(O, S) {
  let a0 = S.view("jingjie");
  return a0
    ? (O.addStyle("css/m/kinh-mach.css"),
      O.addStyle("css/m/canh-gioi.css"),
      lt(S.panel, a0.m.page, a0.m.cx, { dongNeuMo() {} }),
      !0)
    : !1;
}
function lt(a0, a1, a2, a3) {
  let a4 = i({
    tieuDe: "Thuộc tính",
    x: 86,
    y: 51,
    w: 1108,
    h: 625,
    tieuDeW: 385,
    ten: "mkm-cg",
    onDong: () => a0.close(),
  });
  (m({ x: 94, y: 132, w: 1088, h: 534, vao: a4.el }), d(a4.el, "rl-nen", 291, 143.5, 880, 451));
  let a5 = u(t("div", "mkm-the"), { x: 0, y: 0, w: 0, h: 0 });
  a4.el.append(a5);
  let a6 = null,
    a7 = [],
    a8 = () => {
      ((a5.textContent = ""),
        (a7 = [...a0.root.querySelectorAll(".cp-menu > .cp-menu-btn")].filter(
          (ap) => !ap.classList.contains("hidden"),
        )));
      let am = [...a0.root.querySelectorAll(".wp-tabs > button")].filter(
          (ap) => !ap.classList.contains("hidden"),
        ),
        an = (ap) => (ap.textContent || "").trim();
      a6 = k({
        ds: a7.map(an),
        x: 104,
        y: 142,
        kieu: "trai",
        vao: a5,
        onChon: (ap) => a7[ap] && a7[ap].click(),
      });
      let ao = k({
        ds: am.map(an),
        x: am.length > 2 ? 369 : 459.5,
        y: 84,
        kieu: "ngang",
        vao: a5,
        onChon: (ap) => {
          (am[ap].click(), ao.datChon(0));
        },
      });
      ao.datChon(
        Math.max(
          0,
          am.findIndex((ap) => ap.classList.contains("is-down")),
        ),
      );
    },
    a9 = u(t("div", "mkm-cg-cot"), { x: U.x, y: U.y, w: 184, h: 365 });
  ((a9.style.transform = "scale(" + U.he + ")"),
    a9.append(E("ui.char.jingjie.bg1", 0, 0), a1.btns),
    (a1.btns.style.left = "-1px"),
    (a1.btns.style.top = "-2px"),
    a4.el.append(a9));
  let aa = u(t("img", "mkm-cg-hinh"), dt);
  ((aa.alt = ""),
    (aa.draggable = !1),
    a4.el.append(aa),
    e(a4.el, C["本境界获得属性提升："].trim(), "mkm-xanh mkm-cg-nhan", 902, 155, 262, 27));
  let ab = [];
  for (let am = 0; am < 8; am++)
    ab.push({
      nhan: e(a4.el, "", "mkm-ngoc mkm-cg-nhan", 902, 187 + 32 * am, 150, 27),
      so: e(a4.el, "", "mkm-cg-so", 1052, 187 + 32 * am, 112, 27),
    });
  let ac = e(
    a4.el,
    C["境界-位列仙班已激活"].trim(),
    "mkm-do-nhat mkm-cg-nhan mkm-bam",
    902,
    443,
    262,
    27,
  );
  (p(ac, (an) =>
    o({
      neo: ac,
      xuyen: an,
      w: 360,
      dong: [
        { chu: C["境界-位列仙班已激活"].trim(), mau: G.WHITE },
        { chu: B.weilieGain, kieu: "mo-ta" },
      ],
    }),
  ),
    e(a4.el, "Cảnh giới", "mkm-ngoc", 307, 490, 90, 27));
  let ad = e(a4.el, "", "mkm-xanh mkm-o", 392, 490, 180, 27);
  e(a4.el, "Trạng thái", "mkm-ngoc", 308, 547, 90, 27);
  let ae = e(a4.el, "", "mkm-o", 392, 547, 180, 27);
  e(a4.el, "Mô tả", "mkm-ngoc", 577, 489, 60, 27);
  let af = e(a4.el, "", "mkm-slab mkm-trang mkm-mo-ta", 647, 477, 503, 100),
    ag = ht(),
    ah = n({ kieu: "nho", chu: C["境界说明"], x: 318, y: 608, onBam: () => ag.hien(), vao: a4.el }),
    ai = n({
      kieu: "to",
      chu: C["开始领悟"],
      x: 631,
      y: 596,
      onBam: () => a1.actBtn.click(),
      vao: a4.el,
    });
  function aj() {
    let an = a1.cfg,
      ao = a1.st;
    if (!an || !ao) return;
    let ap = a1.viewLevel(),
      aq = an.levels[ap - 1];
    if (!aq) return;
    a1.btns.parentNode !== a9 && a9.append(a1.btns);
    for (let aw of a1.levelBtns) aw.classList.toggle("is-down", Number(aw.dataset.level) === ap);
    aa.src = a1.picture.src;
    let ar = [
      [C["攻击："], "+" + aq.atk],
      [C["防御："], "+" + aq.def],
      [C["生命："], "+" + aq.hp],
      [C["内力："], "+" + aq.mp],
      [C["体力："], "+" + aq.sp],
      ...[
        [C["门派绝学："], aq.attPhai],
        [C["江湖绝学："], aq.attGiangHo],
        [C["其他绝学："], aq.attOther],
      ]
        .filter(([, ax]) => ax !== 0)
        .map(([ax, ay]) => [ax, "+" + ay + "\x20" + C["层"]]),
    ];
    (ab.forEach((ax, ay) => {
      let az = ar[ay];
      ((ax.nhan.textContent = az ? az[0].trim().replace(/:$/, "") : ""),
        (ax.so.textContent = az ? az[1] : ""),
        h(ax.nhan));
    }),
      ac.classList.toggle("hidden", !ao.weilie));
    let as = L(a1.levelTip(ap - 1)).lines,
      au = as[0] && as[0][as[0].length - 1];
    ((ad.textContent = au ? "[" + au.t + "]" : ""), h(ad));
    let av = as[1] && as[1][as[1].length - 1];
    ((ae.textContent = av ? "[" + av.t + "]" : ""),
      (ae.style.color = av ? av.c : ""),
      h(ae),
      rt(af, as.slice(2)),
      ai.datChu(a1.actBtn.textContent),
      ai.datTat(a1.actBtn.disabled),
      ai.classList.toggle("hidden", !!a2.readOnly));
  }
  let ak = () => a0.visible && !a1.root.classList.contains("hidden") && f(a0);
  function al() {
    let an = ak();
    if ((a0.root.classList.toggle("mkm-an-cg", an), an)) {
      a4.mo || (a8(), a4.hien());
      let ao = a7.findIndex((ap) => ap.classList.contains("is-down"));
      (a6.datChon(Math.max(0, ao)), aj());
    } else a4.mo && (a4.an(), a3.dongNeuMo(), ag.an(), a0.visible && N(a0.root));
  }
  (g(a1, "render", aj),
    new MutationObserver(al).observe(a0.root, {
      attributes: !0,
      attributeFilter: ["class"],
      subtree: !0,
    }),
    al());
}
function ut(S, a0) {
  let a1 = S.drawer,
    a2 = z({ ten: "mkm-cg-pa", an: !0 });
  (a2.append(t("div", "mk-che mkm-toi")),
    d(a2, "pa-nen", 428.25, 65, 461.5, 350),
    d(a2, "pa-tieu", 525, 41, 268, 60),
    d(a2, "pa-chu", 580.75, 48, 156.5, 41));
  let a3 = u(t("div", "mkm-abs"), { x: 43, y: -107, w: 0, h: 0 });
  a2.append(a3);
  let a4 = w(x(t("button", "mk-close mkm-xh-dong"), 80, 80));
  ((a4.type = "button"),
    a4.setAttribute("aria-label", "Đóng"),
    u(a4, { x: 854, y: 35 }),
    a4.addEventListener("click", () => {
      let ag = a1.root.querySelector('.mr-ibtn[aria-label="Đóng"]');
      ag && ag.click();
    }),
    a2.append(a4));
  let a5 = e(a3, "", "mkm-cam mkm-giua", 405, 233, 100, 27),
    a6 = r({ x: 425, y: 260, vao: a3 }),
    a7 = 0;
  (M(a6.el, () => (a7 ? { id: a7 } : null)), e(a3, "Cần", "mkm-ngoc", 521, 235, 105, 27));
  let a8 = e(a3, "", "mkm-xanh mkm-o", 641, 235, 172, 27);
  e(a3, "Tỷ lệ thành công", "mkm-ngoc mkm-nhan-pa", 521, 275, 120, 27);
  let a9 = e(a3, "", "mkm-vang mkm-so", 641, 275, 172, 27);
  e(a3, C["突破祝福值："].trim().replace(/:$/, ""), "mkm-ngoc", 521, 313, 105, 27);
  let aa = q({ x: 632, y: 323, w: 181, h: 8, chu: "so", vao: a3 }),
    ab = u(t("div", "mkm-abs mkm-slab mkm-loi"), { x: 425, y: 341, w: 368, h: 57 });
  a3.append(ab);
  for (let ag of L(
    H(K(C["JingJieTuPoCanvas#突破失败将会增加一定幅度的祝福值祝福值越高则下次突破成功几率"]), [
      G.RED,
    ]),
  ).lines) {
    let ah = t("div", "mkm-loi-dong");
    (ah.append(t("span", "", ag.map((ai) => ai.t).join(""))), ab.append(ah));
  }
  let ac = n({
      kieu: "to",
      chu: C["开始突破"],
      x: 411,
      y: 425,
      onBam: () => a1.startBtn.click(),
      vao: a3,
    }),
    ad = n({
      kieu: "to",
      chu: C["自动突破"],
      x: 621,
      y: 425,
      onBam: () => a1.autoBtn.click(),
      vao: a3,
    });
  function ae() {
    let ai = S.cfg,
      aj = S.st;
    if (!(S.root && !S.root.classList.contains("hidden") && a1.visible) || !ai || !aj) {
      a2.classList.add("hidden");
      return;
    }
    let ak = ai.levels[aj.level];
    if (!ak) return;
    let al = S.itemOf(ak.itemId),
      am = al ? al.name : "",
      an = S.countOf(ak.itemId),
      ao = an < 0 || an >= ak.itemCount;
    ((a5.textContent = am),
      h(a5),
      (a7 = ak.itemId),
      a6.datDo({ hinh: al ? F(al.icon) : "", so: an >= 0 ? an : "", tat: !ao }),
      (a8.textContent = "[" + am + "] x " + ak.itemCount),
      a8.classList.toggle("mkm-do", !ao),
      h(a8),
      (a9.textContent = ak.prob / 100 + "%"),
      aa.datGiaTri(aj.zhufu, ak.zhufuMax));
    for (let aq of ab.children) h(aq);
    (ac.datTat(a1.startBtn.disabled),
      ad.datChu(a1.autoBtn.textContent),
      ad.datTat(a1.autoBtn.disabled));
    let ap = a2.classList.contains("hidden");
    (a2.classList.remove("hidden"), ap && N(a2));
  }
  (g(S, "renderDrawer", ae),
    new MutationObserver(ae).observe(a1.root, {
      attributes: !0,
      subtree: !0,
      childList: !0,
      characterData: !0,
    }),
    new MutationObserver(ae).observe(S.root, { attributes: !0, attributeFilter: ["class"] }));
  let af = a0.bag ? a0.bag() : null;
  return (
    af && af.onChange && af.onChange((ai) => ai === "bag" && ae()),
    {
      dongNeuMo: () => {
        a1.visible && (a1.close(), S.render());
      },
    }
  );
}
function ht() {
  let O = z({ ten: "mkm-cg-tip", an: !0 });
  (O.append(t("div", "mk-che mkm-toi")), d(O, "tip-nen", 343.25, 66, 593.5, 624.5));
  let S = w(x(t("button", "mk-close mkm-xh-dong"), 80, 80));
  ((S.type = "button"),
    S.setAttribute("aria-label", "Đóng"),
    u(S, { x: 893, y: 15 }),
    S.addEventListener("click", () => a1.an()),
    O.append(S),
    e(O, C["境界说明"], "mkm-slab mkm-trang mkm-giua mkm-tip-tieu", 384, 102, 511, 25));
  let a0 = e(O, "", "mkm-slab mkm-cg-gt", 384, 140, 511, 470);
  (rt(a0, L(y()).lines),
    n({ kieu: "nho", chu: C["关闭"], x: 575, y: 618, onBam: () => a1.an(), vao: O }));
  let a1 = {
    hien() {
      (O.classList.remove("hidden"), N(O));
    },
    an() {
      O.classList.add("hidden");
    },
  };
  return a1;
}
export { Ct as dung, Tt as dungXem };
