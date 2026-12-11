import { b as c } from "./chunk-RJU2TUBK.js";
import "./chunk-W6CMKKEK.js";
import {
  A as d,
  B as e,
  C as f,
  F as g,
  G as h,
  J as i,
  M as j,
  Q as k,
  R as l,
  S as n,
  ea as o,
  p,
  q,
  r as s,
  t,
  u,
  z as v,
} from "./chunk-L26IDQ3S.js";
import {
  a as w,
  c as y,
  e as z,
  f as A,
  g as C,
  h as D,
  n as E,
  o as F,
} from "./chunk-IK26TID3.js";
import "./chunk-EPVNXJQC.js";
import "./chunk-LFML3SOD.js";
import "./chunk-RISS3N4M.js";
import "./chunk-SJH4PNTV.js";
import "./chunk-WKYB46DC.js";
import "./chunk-SSHGDYFI.js";
import "./chunk-RMEIXAO2.js";
import "./chunk-MJOOGOQ6.js";
import "./chunk-E7IVD3HZ.js";
import "./chunk-ZSJPWQZ5.js";
import "./chunk-Y6JUPMT3.js";
import { a as H } from "./chunk-QNHFWYD3.js";
import "./chunk-5KNA3AGO.js";
import "./chunk-6FNWBOG3.js";
import "./chunk-5WUPSKXB.js";
import "./chunk-7POM45SP.js";
import "./chunk-PZ4QCT6Y.js";
import "./chunk-HROAJWRT.js";
import "./chunk-IHQ6HGSG.js";
import "./chunk-PYORAQIA.js";
import "./chunk-MBGQJ7I7.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-5LYL4IQS.js";
import "./chunk-WOT6VMZA.js";
var Lt = [
    [-38.5, -100.5],
    [48.5, -100.5],
    [110.5, -38.5],
    [110.5, 48.5],
    [48.5, 110.5],
    [-38.5, 110.5],
    [-100.5, 48.5],
    [-100.5, -38.5],
  ].map(([I, M]) => [I * 0.8, M * 0.8]),
  W = { x: 480, y: 167, w: 288, h: 289 },
  _ = 47;
function L(I, M, N, O, P, R) {
  let S = q(p("div", "mchh-i mchh-i-" + M), { x: N, y: O, w: P, h: R });
  return (I.append(S), S);
}
function B(I, M, N, O, P, R, S) {
  let T = q(p("div", "mchh-t " + (N || ""), M), { x: O, y: P, w: R, h: S });
  return (I.append(T), T);
}
function tt(I, M, N) {
  let { lines: O } = E(M, N);
  j({ neo: I, w: 260, dong: O.map((P) => ({ chu: P.map((R) => R.t).join(""), mau: P[0].c })) });
}
function V(M, N, O, { ten: P = !0, lv: R = !0 } = {}) {
  if (((M.textContent = ""), !N)) return "";
  let S = F(N, { lv: !1 }),
    T = S.querySelector(".ch-name"),
    U = (T && T.style.color) || "#ffffff";
  T && T.remove();
  let X = p("div", "mchh-mc");
  if (((X.style.transform = "scale(" + O / 60 + ")"), X.append(S), M.append(X), P)) {
    let a0 = p("div", "mchh-n", N.name);
    if (((a0.style.color = U), M.append(a0), R)) {
      let a1 = p("div", "mchh-lv", "Lv. " + N.level);
      M.append(a1);
    }
  }
  return U;
}
function Ct(I) {
  return I.desc.classList.contains("hidden")
    ? []
    : (
        (I.desc.textContent || "")
          .slice((w["战魂属性加成"] + "：").length)
          .match(/[^:：]+[:：]\s*-?[\d.]+%?/g) || []
      ).map((M) => M.trim());
}
function Nt(I) {
  let M = {};
  I.bus.emit("chienhon:m-noi", M);
  let N = {};
  if ((I.bus.emit("attr:m-noi", N), !M.page || !N.panel)) return;
  I.addStyle("css/m/chien-hon.css");
  let O = xt();
  (kt(I, M, N, O), Bt(I, M, O), Tt(M), Dt(M));
}
function Ht(I, M) {
  let N = M.view("chienhon"),
    O = M.win.tabs.items.get("chienhon");
  return !N || !O
    ? !1
    : (I.addStyle("css/m/chien-hon.css"),
      kt(I, { page: N.m.page, charWin: M.win.root, tab: O.button }, { panel: M.panel }, xt(), !0),
      !0);
}
function xt() {
  let I = { the: !1, bang: !1, uu: "", cua: { the() {}, bang() {} } },
    M = new Set();
  return (
    (I.xep = () => {
      let N = I.the && !(I.bang && I.uu === "bang"),
        O = I.bang && !(I.the && I.uu === "the");
      (I.cua.the(N), I.cua.bang(O));
      let P = [...document.querySelectorAll(".mk-frame.mchh-win, .mk-frame.mchh-bang")]
        .filter((S) => !S.classList.contains("hidden"))
        .map((S) => parseInt(S.style.zIndex, 10));
      if (!P.length) {
        (M.forEach((S) => S.classList.remove("mchh-an")), M.clear());
        return;
      }
      let R = Math.min(...P);
      for (let S of document.querySelectorAll(".mk-frame:not(.hidden):not(.mk-full)"))
        !/mchh-/.test(S.className) &&
          parseInt(S.style.zIndex, 10) < R &&
          (S.classList.add("mchh-an"), M.add(S));
    }),
    I
  );
}
function nt(I) {
  let M = !1;
  return () => {
    M ||
      ((M = !0),
      queueMicrotask(() => {
        ((M = !1), I());
      }));
  };
}
function kt(S, a0, a1, a2, a3 = !1) {
  let { page: a4, charWin: a5, tab: a6 } = a0,
    a7 = a4.hooks,
    a8 = d({
      tieuDe: H["人物属性"],
      x: 84,
      y: 51,
      w: 1108,
      h: 625,
      tieuDeW: 385,
      ten: "mchh-win",
      onDong: () => a1.panel.close(),
    });
  (f({ x: 94, y: 132, w: 1088, h: 534, vao: a8.el }),
    L(a8.el, "sub", 289, 142, 880, 514),
    L(a8.el, "bg1", 302, 152, 644, 494),
    L(a8.el, "bg2", 308, 167, 632, 472),
    a3 ||
      (L(a8.el, "tui-khung", 308, 496, 632, 143),
      L(a8.el, "tui-td", 313, 464, 622, 27),
      B(a8.el, w["战魂袋"], "mchh-reu mchh-giua", 477, 464, 324, 27)),
    L(a8.el, "vong", W.x, W.y, W.w, W.h),
    L(a8.el, "tt-khung", 956, 152, 206, 495),
    a3 || L(a8.el, "tt-khung2", 964, 321, 190, 238),
    L(a8.el, "diem", 325, 161, 127, 30),
    L(a8.el, "diem-icon", 312, 159, 33, 33));
  let a9 = B(a8.el, "0", "mchh-so mchh-giua", 355, 165, 90, 22);
  B(a8.el, w["战魂属性加成"], "mchh-vang", 964, 165, 190, 27).classList.add("mchh-giua");
  let aa = q(p("div", "mchh-abs"), { x: 0, y: 0, w: 0, h: 0 });
  a8.el.append(aa);
  let ab = () =>
      [...a5.querySelectorAll(".cp-menu > .cp-menu-btn")].filter(
        (ax) => !ax.classList.contains("hidden"),
      ),
    ac = () =>
      [...a1.panel.root.querySelectorAll(".wp-tabs > button")].filter(
        (ax) => !ax.classList.contains("hidden"),
      ),
    ad = () => {
      aa.textContent = "";
      let ax = ab(),
        ay = ac(),
        az = (aC) => (aC.textContent || "").trim(),
        aA = e({
          ds: ax.map(az),
          x: 104,
          y: 142,
          kieu: "trai",
          vao: aa,
          chon: Math.max(0, ax.indexOf(a6)),
          onChon: (aC) => {
            (aA.datChon(Math.max(0, ax.indexOf(a6))), ax[aC] !== a6 && ax[aC].click());
          },
        }),
        aB = e({
          ds: ay.length ? ay.map(az) : [H["角色"]],
          x: ay.length > 2 ? 369 : 459.5,
          y: 84,
          kieu: "ngang",
          vao: aa,
          onChon: (aC) => {
            (aB.datChon(0), ay[aC] && ay[aC].click());
          },
        });
    },
    ae = a4.equipButtons.map((ax, ay) => {
      let az = t(u(p("button", "mchh-mon"), 100, 31, { y: 15 }));
      return (
        (az.type = "button"),
        az.append(p("span", "", a4.equipButtons[ay].textContent)),
        q(az, { x: ay < 6 ? 316 : 832, y: 202 + 46 * (ay % 6), w: 100, h: 31 }),
        az.addEventListener("click", () => a4.equipButtons[ay].click()),
        a8.el.append(az),
        az
      );
    }),
    af = [],
    ag = null,
    ah = { at: -1, t: 0 },
    ai = (ax, ay) => (ax === "hole" ? a4.holeGems[ay] : a4.bag.get(ay)) || null,
    aj = () => {
      for (let ax of af)
        ax.el.classList.toggle("is-chon", !!ag && ag.kind === ax.kind && ag.at === ax.at);
    },
    ak = (ax, ay) => {
      let az = Date.now();
      if (ax === "bag" && ah.at === ay && az - ah.t < 350 && ai(ax, ay)) {
        ((ah = { at: -1, t: 0 }), (ag = null), aj(), a7.onBagDouble(ay));
        return;
      }
      if (ag) {
        let aA = ag;
        if (((ag = null), aj(), aA.kind === ax && aA.at === ay)) return;
        ax === "hole" ? a7.onHoleDrop(ay, aA) : a7.onBagDrop(ay, aA);
        return;
      }
      if (ai(ax, ay)) {
        if (ax === "hole") {
          a7.onHoleClick(ay);
          return;
        }
        ((ah = { at: ay, t: az }), (ag = { kind: ax, at: ay }), aj());
      }
    },
    al = (ax, ay, az) => {
      let aA = ai(ay, az);
      if (!aA) {
        ay === "hole" &&
          az > a4.open &&
          j({ neo: ax, w: 260, dong: [{ chu: w["需要" + az + "阶装备才可以开启"] }] });
        return;
      }
      let aB = [{ chu: "Chú giải", onBam: () => tt(ax, aA) }];
      (ay === "hole"
        ? aB.push({
            chu: "Chuyển lỗ",
            onBam: () => {
              ((ag = { kind: ay, at: az }), aj());
            },
          })
        : az >= z &&
          az <= A &&
          aB.push({
            chu: aA.locked ? w["解锁"] : w["锁定"],
            onBam: () => S.socket.send(y.Lock, (aC) => aC.i16(az).u8(aA.locked ? 0 : 1)),
          }),
        k({ neo: ax, ds: aB }));
    },
    am = (ax, ay, az) => {
      let aA = ai(ay, az);
      aA
        ? tt(ax, aA)
        : ay === "hole" &&
          az > a4.open &&
          j({ neo: ax, w: 260, dong: [{ chu: w["需要" + az + "阶装备才可以开启"] }] });
    },
    an = (ax, ay, az, aA) => {
      let aB = q(p("div", "mchh-o"), { x: az, y: aA, w: _, h: _ });
      return (
        (aB.dataset.vlTap = "1"),
        aB.addEventListener("click", () => (a3 ? am(aB, ax, ay) : ak(ax, ay))),
        aB.addEventListener("contextmenu", (aC) => {
          (aC.preventDefault(), a3 ? am(aB, ax, ay) : al(aB, ax, ay));
        }),
        a8.el.append(aB),
        af.push({ el: aB, kind: ax, at: ay }),
        aB
      );
    },
    ao = Lt.map(([ax, ay], az) =>
      an("hole", az + 1, W.x + W.w / 2 + ax - _ / 2, W.y + W.h / 2 + ay - _ / 2),
    ),
    ap = [],
    aq = null;
  if (!a3) {
    for (let ax = 0; ax < D; ax++)
      ap.push(an("bag", z + ax, 322 + 62 * (ax % 10), 506 + 67 * Math.floor(ax / 10)));
    ((aq = an("bag", C, 1035, 332)),
      B(
        a8.el,
        w[
          "放入要升级的【战魂】，点击【一键吞噬】将吞噬掉比该战魂等级低或同等级，且未【锁定】的战魂。"
        ],
        "mchh-slab",
        974,
        384,
        170,
        120,
      ),
      g({
        chu: w["一键吞噬"],
        kieu: "nho",
        x: 974,
        y: 509,
        w: 170,
        khe: { y: 20 },
        vao: a8.el,
        onBam: () => a7.onDevourAll(),
      }),
      g({
        chu: w["前往战魂"],
        kieu: "vang",
        x: 964,
        y: 569,
        w: 190,
        khe: { y: 20 },
        vao: a8.el,
        onBam: () => a7.onGo(),
      }));
  }
  let ar = o({
    x: 964,
    y: 202,
    w: 191,
    h: 108,
    dongCao: 54,
    kieu: "tron",
    vao: a8.el,
    veDong: (ay, az, aA) => aA.append(p("div", "mchh-attr", ay)),
  });
  ar.vs.node.style.top = "1px";
  let { tishi: as } = a0;
  if (!a3) {
    let ay = null,
      az = () => ay && ay.dong(),
      aA = (aC, aD) => {
        let aE = p("div", aC);
        return (
          (aE.style.whiteSpace = "pre-line"),
          (aE.textContent = [...as.root.querySelectorAll(aD)]
            .map((aF) => aF.textContent)
            .join("\x0a")),
          aE
        );
      },
      aB = p("div", "mchh-tishi");
    (aB.append(
      aA("mchh-tishi-cam", ".ch-tishi-head > div:not(.ch-tishi-title)"),
      aA("mchh-tishi-do", ".ch-tishi-warn > div"),
    ),
      (as.showUnlessMuted = () => {
        if (as.check.classList.contains("is-on") || ay) return;
        let aC = l({
          tieuDe: w["温馨提示"],
          chu: aB,
          huy: null,
          dongY: w["确定"],
          nenToi: !0,
          tick: { chu: as.check.textContent || "", bat: !1, onDoi: () => as.check.click() },
        });
        ((ay = aC),
          aC.then(() => {
            ay = null;
          }));
      }),
      new MutationObserver(() => {
        ay && (a8.el.classList.contains("hidden") || a5.classList.contains("hidden")) && az();
      }).observe(a8.el, { attributes: !0, attributeFilter: ["class"] }),
      new MutationObserver(() => ay && a5.classList.contains("hidden") && az()).observe(a5, {
        attributes: !0,
        attributeFilter: ["class"],
      }));
  }
  let au = nt(() => {
    (ae.forEach((aC, aD) => aC.classList.toggle("is-chon", a4.equip === aD + 1)),
      ao.forEach((aC, aD) => {
        let aE = aD + 1;
        (V(aC, a4.holeGems[aE], _, { ten: !1 }),
          aE > a4.open && !a4.holeGems[aE] && aC.append(p("div", "ch-lock mchh-khoa")));
      }),
      ap.forEach((aC, aD) => V(aC, a4.bag.get(z + aD), _)),
      aq && V(aq, a4.bag.get(C), _),
      (a9.textContent = a4.point.textContent || "0"),
      a9.classList.toggle("hidden", a4.point.classList.contains("hidden")),
      ar.datDs(Ct(a4)),
      aj());
  });
  for (let aC of ["setInfo", "setBag", "setEquip"]) c(a4, aC, au);
  let av = a3 ? null : S.ui.querySelector(".chp-bagwin");
  a2.cua.the = (aD) => {
    aD && !a8.mo ? (ad(), a8.hien(), au()) : !aD && a8.mo && ((ag = null), a8.an());
  };
  let aw = () => {
    let aD =
      !a5.classList.contains("hidden") &&
      a4.visible &&
      !a5.classList.contains("kf-on") &&
      !a5.classList.contains("wp-on");
    (a5.classList.toggle("mchh-an", aD),
      av && av.classList.toggle("mchh-an", aD),
      aD !== a2.the && ((a2.the = aD), (a2.uu = aD ? "the" : a2.uu), a2.xep()));
  };
  (new MutationObserver(aw).observe(a5, { attributes: !0, attributeFilter: ["class"] }),
    new MutationObserver(aw).observe(a4.root, { attributes: !0, attributeFilter: ["class"] }),
    aw());
}
function Bt(O, R, S) {
  let { board: U } = R,
    a0 = U.hooks,
    { askBox: a1 } = R,
    a2 = a0.onChieuHon;
  a0.onChieuHon = () => {
    if (a1.muted) {
      a2();
      return;
    }
    let aj = !1;
    l({
      chu: w["使用乾坤一掷，需要消耗200元宝，是否继续？"],
      dongY: w["确定"],
      huy: w["取消"],
      tick: {
        chu: w["下次不弹出本提示"],
        onDoi: (ak) => {
          aj = ak;
        },
      },
      nenToi: !0,
    }).then((ak) => {
      ak && (a1.check.classList.add("is-on"), a2(), a1.check.classList.toggle("is-on", aj));
    });
  };
  let a3 = d({
    tieuDe: w["战魂"],
    x: 140,
    y: 51,
    w: 1000,
    h: 624,
    tieuDeW: 385,
    ten: "mchh-bang",
    onDong: () => U.close(),
  });
  L(a3.el, "bd-nen", 160, 90, 960, 563.5);
  let a4 = q(p("div", "mchh-abs"), { x: 0, y: 0, w: 0, h: 0 });
  a3.el.append(a4);
  let a5 = [190, 353, 516, 679, 842].map((aj) => {
      let ak = q(p("div", "mchh-npc"), { x: aj, y: 390, w: 100, h: 100 });
      return (a3.el.append(ak), ak);
    }),
    a6 = () =>
      U.npcButtons.forEach((aj, ak) => {
        aj.parentElement !== a5[ak] && a5[ak].append(aj);
        let al = aj.offsetWidth,
          am = aj.offsetHeight;
        aj.style.setProperty("--s", al && am ? String(Math.min(1, 92 / al, 92 / am)) : "1");
      }),
    a7 = t(u(p("button", "mchh-kham"), 129, 65));
  ((a7.type = "button"),
    q(a7, { x: 966, y: 409, w: 129, h: 65 }),
    a7.append(p("span", "", "Khảm nạm")),
    a7.addEventListener("click", () => a0.onInlay()),
    L(a3.el, "kham-d1", 1020, 443, 95, 41.3),
    L(a3.el, "kham-d2", 959, 405, 41, 17.8),
    a3.el.append(a7));
  let a8 = (aj, ak, al) =>
    g({ chu: aj, kieu: "nho", x: ak, y: 520, w: 164, vao: a3.el, onBam: al, khe: { x: 30 } });
  (a8(w["橙色战魂"], 170, () => U.cardBtn.click()),
    a8(w["乾坤一掷战魂"], 364, () => U.chieuBtn.click()),
    a8(w["一键战魂"], 558, () => U.autoBtn.click()),
    a8(w["一键拾取"], 752, () => U.pickAllBtn.click()),
    a8(w["一键卖出"], 946, () => U.sellAllBtn.click()),
    B(a3.el, "Tích điểm", "mchh-nhan", 160, 609, 80, 27),
    B(a3.el, "Đồng", "mchh-nhan", 906, 591, 60, 27),
    B(a3.el, w["战魂宝石"] || "Chiến Hồn Thạch", "mchh-nhan", 906, 625, 130, 27));
  let a9 = B(a3.el, "0", "mchh-so", 239, 611.5, 140, 22),
    aa = B(a3.el, "0", "mchh-so", 957, 593.5, 150, 22),
    ab = B(a3.el, "0", "mchh-so", 1034, 627.5, 80, 22),
    ac = h({ chu: w["借力用力"], x: 172, y: 566, vao: a3.el, onDoi: () => U.check.click() });
  (ac.el.classList.add("mchh-muon"),
    g({
      chu: w["兑换"],
      kieu: "to",
      x: 384,
      y: 590,
      w: 164.3,
      vao: a3.el,
      onBam: () => a0.onExchange(),
    }),
    g({
      chu: w["战魂规则"],
      kieu: "to",
      x: 558.3,
      y: 590,
      w: 164.3,
      vao: a3.el,
      onBam: () => a0.onRules(),
    }),
    g({
      chu: w["战魂兑换"],
      kieu: "vang",
      x: 732.7,
      y: 590,
      w: 164.3,
      vao: a3.el,
      onBam: () => a0.onShop(),
    }));
  let ad = 0,
    ae = 0,
    af = 0,
    ag = nt(() => {
      ((a9.textContent = String(ad)), (aa.textContent = i(ae)), (ab.textContent = String(af)));
    });
  (c(U, "setPoint", (aj) => {
    ((ad = aj), ag());
  }),
    c(U, "setCopper", (aj) => {
      ((ae = aj), ag());
    }),
    c(U, "setStone", (aj) => {
      ((af = aj), ag());
    }));
  let ah = nt(() => {
    ((a4.textContent = ""),
      U.gems.slice(0, 20).forEach((aj, ak) => {
        let al = 224 + 87 * (ak % 10),
          am = 132 + 117 * Math.floor(ak / 10),
          an = q(p("div", "mchh-o"), { x: al, y: am, w: _, h: _ });
        an.dataset.vlTap = "1";
        let ao = V(an, aj, _, { ten: !1 }),
          ap = q(p("div", "mchh-bd-ten", aj.name), { x: al - 9, y: am + 46.5, w: 65, h: 40 });
        ((ap.style.color = ao), a4.append(an, ap));
        let aq = aj.quality === 1;
        (an.addEventListener("click", () => {
          aq
            ? a0.onSell(aj.tid)
            : k({
                neo: an,
                ds: [
                  { chu: w["拾取"], onBam: () => a0.onPick(aj.tid) },
                  { chu: w["卖出"], onBam: () => a0.onSell(aj.tid) },
                ],
              });
        }),
          an.addEventListener("contextmenu", (ar) => {
            (ar.preventDefault(), tt(an, aj, aj.price));
          }));
      }),
      a6(),
      ac.datBat(U.borrow),
      ag());
  });
  for (let aj of ["setData", "setNpcs", "setGems", "addGem", "removeGems"]) c(U, aj, ah);
  U.popText = (ak) => n(ak.textContent || "");
  let ai = { open: U.open.bind(U), close: U.close.bind(U) };
  ((S.cua.bang = (ak) => {
    ak && !a3.mo ? (a3.hien(), ah(), setTimeout(a6, 600)) : !ak && a3.mo && a3.an();
  }),
    (U.open = () => {
      (ai.open(), (S.bang = !0), (S.uu = "bang"), S.xep(), ah());
    }),
    (U.close = () => {
      (ai.close(), (S.bang = !1), S.xep());
    }));
}
function Tt(I) {
  let { rules: M } = I,
    N = v({ ten: "mchh-quy", an: !0 }),
    O = () => {
      (M.win.classList.add("hidden"), N.classList.add("hidden"));
    };
  (N.append(p("div", "mchh-chan")),
    L(N, "qt-nen", 415, 121, 450, 528),
    L(N, "qt-td", 506, 105, 268, 42));
  let P = q(p("div", "mchh-abs"), { x: 506, y: 103, w: 268, h: 41 });
  (P.append(s(w["战魂规则"], "tieu-de")), P.classList.add("mchh-giua"), N.append(P));
  let R = q(p("div", "mchh-qt"), { x: 445, y: 164, w: 390, h: 456 });
  N.append(R);
  let S = t(u(p("button", "mk-close"), 80, 80));
  ((S.type = "button"),
    S.setAttribute("aria-label", "Đóng"),
    q(S, { x: 836, y: 90 }),
    S.addEventListener("click", O),
    N.append(S));
  let T = M.open.bind(M);
  M.open = () => {
    (T(), (R.textContent = ""));
    let U = null;
    for (let X of M.win.querySelectorAll(".chp-rules-text > div"))
      X.classList.contains("chp-rules-gap")
        ? ((U = null), R.append(p("div", "mchh-qt-cach")))
        : X.classList.contains("chp-rules-head")
          ? ((U = null), R.append(p("div", "mchh-qt-dau", X.textContent)))
          : U
            ? (U.textContent += "\x20" + X.textContent)
            : ((U = p("div", "mchh-qt-dong", X.textContent)), R.append(U));
    N.classList.remove("hidden");
  };
}
function Dt(O) {
  let { shop: R } = O,
    S = d({
      tieuDe: w["战魂兑换"],
      x: 195,
      y: 60,
      w: 890,
      h: 600,
      tieuDeW: 292,
      ten: "mchh-shop",
      onDong: () => R.win.classList.add("hidden"),
    });
  (S.el.prepend(p("div", "mchh-che")), L(S.el, "ch-nen", 215, 99, 850, 550));
  let T = q(p("div", "mchh-shop-luoi"), { x: 225, y: 109, w: 830, h: 420 });
  (S.el.append(T), B(S.el, w["战魂宝石数量"], "mchh-nhan", 465, 540, 200, 27));
  let U = B(S.el, "0", "mchh-so", 713.5, 542.5, 120, 22),
    a0 = B(S.el, "", "mchh-xanh", 378, 590, 533, 72);
  a0.style.whiteSpace = "normal";
  let a1 = [w["兑换宝石"], w["兑换战魂"]].map((ad, ae) =>
      g({
        chu: ad,
        kieu: "nho",
        x: 225,
        y: 574 + 44 * ae,
        w: 145,
        vao: S.el,
        khe: { y: 4 },
        onBam: () => R.tabs[ae].click(),
      }),
    ),
    a2 = g({
      chu: "‹",
      kieu: "nho",
      x: 915,
      y: 590,
      w: 45,
      vao: S.el,
      nhan: "Trang trước",
      onBam: () => R.prev.click(),
    }),
    a3 = B(S.el, "", "mchh-so mchh-giua", 960, 599, 45, 22),
    a4 = g({
      chu: "›",
      kieu: "nho",
      x: 1005,
      y: 590,
      w: 45,
      vao: S.el,
      nhan: "Trang sau",
      onBam: () => R.next.click(),
    }),
    a5 = [
      [
        "点击兑换按钮，则可将对应的战魂转换为战魂宝石",
        "战魂宝石可以兑换各种稀有战魂",
        "每个战魂可以兑换战魂宝石2颗",
      ],
      ["点击兑换按钮，可以使用战魂宝石兑换对应的战魂。", "兑换战魂，需要2颗战魂宝石。"],
    ],
    a6 = 0,
    a7 = [[], []],
    a8 = [0, 0],
    a9 = 1,
    aa = 1,
    ab = nt(() => {
      ((T.textContent = ""),
        a7[a6].forEach((ad, ae) => {
          let af = 170 * (ae % 5),
            ag = 220 * Math.floor(ae / 5),
            ah = q(p("div", "mchh-the"), { x: af, y: ag, w: 150, h: 200 }),
            ai = q(p("div", "mchh-o mchh-o-60"), { x: 45, y: 20, w: 60, h: 60 });
          ai.dataset.vlTap = "1";
          let aj = V(ai, ad, 60, { ten: !1 });
          ai.addEventListener("contextmenu", (am) => {
            (am.preventDefault(), tt(ai, ad, ad.price));
          });
          let ak = q(p("div", "mchh-dien"), { x: 12, y: 85, w: 125, h: 44 }),
            al = p("div", "mchh-dien-ten", ad.name);
          ((al.style.color = aj),
            ak.append(al, p("div", "mchh-dien-lv", "Lv. " + ad.level)),
            ah.append(ai, ak),
            a6 === 0 &&
              ah.append(
                q(p("div", "mchh-xanh mchh-t mchh-giua", "x1"), { x: 100, y: 55, w: 40, h: 27 }),
              ),
            g({
              chu: w["兑换"],
              kieu: "nho-vang",
              x: 12,
              y: 144,
              w: 125,
              vao: ah,
              onBam: () => (a6 === 0 ? R.hooks.onToStone(ad.id, ad.count) : R.hooks.onToGem(ad.id)),
            }),
            T.append(ah));
        }),
        (U.textContent = String(a8[a6])),
        (a0.textContent = ""),
        a5[a6].forEach((ad) => a0.append(p("div", "", w[ad]))),
        a1.forEach((ad, ae) => ad.classList.toggle("mchh-the-chon", ae === a6)),
        (a3.textContent = a6 === 0 ? a9 + "/" + aa : ""));
      for (let ad of [a2, a4, a3]) ad.classList.toggle("hidden", a6 !== 0);
      (a2.datTat(a9 <= 1), a4.datTat(a9 >= aa));
    });
  (c(R, "select", (ad) => {
    ((a6 = ad), ab());
  }),
    c(R, "setList", (ad, ae, af, ag, ah) => {
      ((a7[ad] = ae.slice()),
        (a8[ad] = af),
        ad === 0 && ((a9 = ag), (aa = ah === 0 ? 1 : ah)),
        ab());
    }));
  let ac = R.open.bind(R);
  R.open = () => {
    (ac(), S.hien(), ab());
  };
}
export { Nt as dung, Ht as dungXem };
