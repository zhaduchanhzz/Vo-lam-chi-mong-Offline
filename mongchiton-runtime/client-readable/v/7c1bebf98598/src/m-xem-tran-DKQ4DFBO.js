import { a as d, b as e, c as f, d as g } from "./chunk-ZXMTYWOV.js";
import {
  A as h,
  B as i,
  C as j,
  D as k,
  F as l,
  K as m,
  M as p,
  O as q,
  R as r,
  ea as s,
  p as t,
  q as u,
  t as x,
  u as z,
  z as B,
} from "./chunk-L26IDQ3S.js";
import {
  c as C,
  d as D,
  e as E,
  f as F,
  i as G,
  j as J,
  k as K,
  o as L,
  p as M,
  q as N,
} from "./chunk-YYDHWSAG.js";
import { a as O } from "./chunk-7PIQG7SR.js";
import "./chunk-MBGQJ7I7.js";
import { K as P } from "./chunk-DIDV7LM4.js";
import "./chunk-AW75MBJ3.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var I = (Q) => String(Q || "").replace(/^\s*\[[^\]]*\]\s*/, ""),
  dn = 4;
function dt(Q, R) {
  return ((Q.style.left = "auto"), (Q.style.right = R + "px"), Q);
}
function ct(Q, R) {
  return ((Q.style.left = "calc(50% + " + R + "px)"), Q);
}
function y(Q, R, S, T, U, V, W) {
  let X = u(t("div", "mxt-t " + (S || ""), R), { x: T, y: U, w: V, h: W });
  return (Q.append(X), X);
}
function lt(Q, R, S, T, U, V, W = 96, X = 96) {
  let Y = x(z(u(t("button", "mxt-tron", R), { x: S, y: T, w: W, h: X }), W, X, { x: 8 }));
  return (
    (Y.type = "button"),
    V && Y.setAttribute("aria-label", V),
    Y.addEventListener("click", U),
    Q.append(Y),
    Y
  );
}
function Cn(Y, a0, a1) {
  Y.addStyle("css/m/xem-tran.css");
  let a2 = h({ tieuDe: O.title, x: 40, y: 34, w: 1200, h: 667, tieuDeW: 300, ten: "mxt-ds" }),
    a3 = a2.el;
  new MutationObserver(() => document.documentElement.classList.toggle("mxt-ds-mo", a2.mo)).observe(
    a3,
    { attributes: !0, attributeFilter: ["class"] },
  );
  let a4 = i({
      ds: [O.tab3v3, O.tabHslk],
      kieu: "trai",
      x: 60,
      y: 110,
      chon: 0,
      vao: a3,
      onChon: (bd) => a1.tab(bd === 0 ? C : D),
    }),
    a5 = y(a3, "", "mxt-dem", 64, 262, 190, 50),
    a6 = y(a3, "", "mxt-xanh mxt-nho", 64, 312, 190, 30),
    a7 = u(t("button", "mxt-luu-y"), { x: 60, y: 356, w: 200, h: 44 });
  ((a7.type = "button"),
    a7.append(t("span", "mxt-ic", "i"), t("span", "", O.noteTip)),
    z(a7, 200, 44),
    q(a7, (bd) =>
      p({
        neo: a7,
        xuyen: bd,
        w: 380,
        dong: [{ chu: O.title, kieu: "dong" }, { kieu: "ke" }, { chu: O.note3v3, kieu: "mo-ta" }],
      }),
    ),
    a3.append(a7),
    j({ x: 256, y: 94, w: 970, h: 504, vao: a3 }));
  let a8 = u(t("div", "mxt-vung"), { x: 262, y: 100, w: 958, h: 492 });
  a3.append(a8);
  let a9 = u(t("div", "mxt-trong hidden"), { x: 262, y: 100, w: 958, h: 492 }),
    aa = t("div", "mxt-trong-hinh");
  aa.innerHTML = d;
  let ab = t("div", "mxt-trong-t"),
    ac = t("div", "mxt-trong-s"),
    ad = t("div", "mxt-trong-h", O.emptyHint);
  (a9.append(aa, ab, ac, ad), a3.append(a9));
  let ae = u(t("div", "mxt-dong-ho"), { x: 266, y: 606, w: 300, h: 50 }),
    af = t("span", "mxt-vong"),
    ag = t("b", "");
  (ae.append(af, document.createTextNode(O.autoIn + "\x20"), ag, document.createTextNode("\x20s")),
    a3.append(ae));
  let ah = l({
      chu: "◀",
      kieu: "nho",
      x: 800,
      y: 606,
      w: 70,
      h: 48,
      nhan: O.prev,
      khe: 10,
      onBam: () => ao(ak - 1),
      vao: a3,
    }),
    ai = y(a3, "", "mxt-trang-so mxt-giua", 872, 612, 96, 36),
    aj = l({
      chu: "▶",
      kieu: "nho",
      x: 970,
      y: 606,
      w: 70,
      h: 48,
      nhan: O.next,
      khe: 10,
      onBam: () => ao(ak + 1),
      vao: a3,
    });
  l({
    chu: O.refresh,
    kieu: "nho",
    x: 1056,
    y: 606,
    w: 150,
    h: 48,
    khe: 10,
    onBam: () => a1.refresh(),
    vao: a3,
  });
  let ak = 1,
    al = [],
    am = 0;
  function ao(bd) {
    ((ak = bd), ay());
  }
  let ap = () => (a0.list ? Math.floor((Date.now() - a0.list.at) / 1000) : 0),
    aq = (bd) => O.leftShort(bd.left >= 0 ? N(bd.left - ap()) : "—");
  function ar() {
    let bd = Math.max(0, a0.refreshAt - Date.now());
    ((ag.textContent = String(Math.ceil(bd / 1000))), (af.innerHTML = f(bd / a0.refreshMs)));
    for (let be of al) be.el.textContent = aq(be.row);
    !a9.classList.contains("hidden") &&
      a0.list &&
      (ac.textContent = J(a0.listKind === C ? O.tab3v3 : O.tabHslk, a0.list.sched, ap()));
  }
  function as(bd, be) {
    let bf = t("i", "mxt-pha" + (be ? " is-b" : ""));
    return (g[bd] && (bf.style.backgroundImage = 'url("' + P(g[bd]) + "\x22)"), bf);
  }
  function au(bd, be, bf, bg) {
    let bh = G(bd, be),
      bi = t("div", "mxt-doi" + (bg ? " is-b" : "")),
      bj = t("div", "mxt-doi-t");
    return (
      bj.append(t("b", bg ? "mxt-lam" : "mxt-vang", I(bh.name))),
      bh.mates > 0 && bj.append(t("small", "", O.mates(bh.mates))),
      bi.append(as(bf, bg), bj),
      bi
    );
  }
  let av = 473,
    aw = 232;
  function ax(bd, be, bf) {
    let bg = a0.listKind,
      bh = bd.cap > 0 && bd.viewers >= bd.cap,
      bi = u(t("div", "mxt-cd" + (bg === D ? " is-hs" : "") + (bh ? " is-day" : "")), {
        x: (be % 2) * (av + 12),
        y: Math.floor(be / 2) * (aw + 14),
        w: av,
        h: aw,
      }),
      bj = t("div", "mxt-cd-tp"),
      bk = t("span", "mxt-cd-con", aq(bd));
    (al.push({ row: bd, el: bk }),
      bj.append(
        t("b", "mxt-cd-so", String(bf)),
        t("span", "mxt-live", O.live),
        t("span", "mxt-sp"),
        bk,
      ));
    let bl = t("div", "mxt-cd-md");
    if (bg === C) {
      let [bp, bq] = L(bd.name),
        br = t("div", "mxt-cd-ts");
      (br.append(
        t("span", "mxt-vang", String(bd.yellow)),
        document.createTextNode(":"),
        t("span", "mxt-lam", String(bd.blue)),
      ),
        bl.append(au(bp, bd.nY, bd.partyY, !1), br, au(bq, bd.nB, bd.partyB, !0)));
    } else {
      let bs = t("div", "mxt-kiem");
      bs.innerHTML = e;
      let bu = t("div", "mxt-cd-ten");
      (bu.append(
        t("b", "mxt-vang", bd.name),
        t("small", "", O.peopleFight(bd.fighters)),
        t("small", bd.sword ? "" : "is-none", O.swordOf(bd.sword || O.noSword)),
      ),
        bl.append(bs, bu));
    }
    let bm = t("div", "mxt-cd-bt"),
      bn = t("div", "mxt-vien" + (bh ? " is-day" : "")),
      bo = t("i");
    return (
      (bo.style.width = (bd.cap > 0 ? Math.min(100, (bd.viewers * 100) / bd.cap) : 0) + "%"),
      bn.append(bo),
      bm.append(t("span", bh ? "mxt-do" : "", O.viewersOf(bd.viewers, bd.cap)), bn),
      bi.append(bj, bl, bm),
      l({
        chu: bh ? O.full : O.watch,
        kieu: bh ? "nho" : "nho-vang",
        x: av - 136,
        y: aw - 62,
        w: 120,
        h: 50,
        tat: bh,
        onBam: () => a1.go(bg, bd.id),
        vao: bi,
      }),
      bi
    );
  }
  function ay() {
    let bd = a0.listKind === C;
    a4.datChon(bd ? 0 : 1);
    let be = a0.list ? a0.list.rows : [],
      bf = K(be, ak, dn);
    ((ak = bf.page),
      (ai.textContent = bf.page + " / " + bf.pages),
      ah.datTat(bf.page <= 1),
      aj.datTat(bf.page >= bf.pages),
      (a5.textContent = be.length > 0 ? String(be.length) : ""),
      (a6.textContent = be.length > 0 ? O.countLabel : a0.list ? O.none : ""),
      (al = []),
      a8.replaceChildren(...bf.rows.map((bg, bh) => ax(bg, bh, bf.from + bh + 1))),
      a9.classList.toggle("hidden", be.length > 0),
      be.length === 0 &&
        ((ab.textContent = a0.list ? O.empty : O.loading),
        (ac.textContent = ""),
        ad.classList.toggle("hidden", !a0.list)),
      ar());
  }
  let az = B({ full: !0, ten: "mxt-hud", an: !0, z: 31 }),
    aA = u(t("div", "mxt-top mxt-sb"), { x: 0, y: 8, w: 600, h: 84 });
  az.append(aA);
  let aB = t("div", "mxt-sb-side"),
    aC = t("div", "mxt-sb-side is-b"),
    aD = t("div", "mxt-sb-mid"),
    aE = t("div", "mxt-sb-gio");
  (aD.append(t("div", "mxt-live", O.live), aE), aA.append(aB, aD, aC));
  let aF = l({
    chu: "",
    kieu: "nho",
    x: 0,
    y: 98,
    w: 220,
    h: 44,
    vao: az,
    onBam: () => aG.classList.toggle("hidden"),
  });
  aF.classList.add("mxt-top2");
  let aG = k({ x: 0, y: 150, w: 340, h: 300, kieu: "meo", vao: az });
  aG.classList.add("mxt-ds-xem", "hidden");
  let aH = u(t("div", "mxt-cot"), { x: 10, y: 96, w: 206, h: 300 }),
    aI = dt(u(t("div", "mxt-cot"), { x: 0, y: 140, w: 206, h: 300 }), 10);
  az.append(aH, aI);
  let aJ = k({ x: 10, y: 96, w: 340, h: 250, kieu: "meo", vao: az });
  (aJ.classList.add("hidden"), y(aJ, O.players, "mxt-cam mxt-nho", 14, 8, 300, 28));
  let aK = s({
      x: 8,
      y: 38,
      w: 324,
      h: 204,
      dongCao: 46,
      khe: 4,
      kieu: "tron",
      vao: aJ,
      veDong: (bd, be, bf) => {
        y(
          bf,
          I(bd.name),
          "mxt-lam mxt-cat" + (bd.id === a0.follow ? " mxt-vang" : ""),
          6,
          6,
          280,
          34,
        );
      },
      onChon: (bd) => a1.follow(bd.id),
    }),
    aL = u(t("div", "mxt-chat"), { x: 10, y: 536, w: 440, h: 76 }),
    aM = u(t("div", "mxt-chat-log"), { x: 12, y: 12, w: 416, h: 52 });
  (aL.append(aM), az.append(aL));
  let aN = ct(u(t("div", "mxt-ai"), { y: 626, w: 380, h: 82 }), -190);
  y(aN, O.watching, "mxt-xanh mxt-nho mxt-giua", 10, 4, 360, 24);
  let aO = u(t("div", "mxt-t mxt-giua mxt-cat mxt-ai-dong"), { x: 10, y: 30, w: 360, h: 44 }),
    aP = t("span", "mxt-vang mxt-to"),
    aQ = t("span", "mxt-trang mxt-nho");
  (aO.append(aP, aQ), aN.append(aO), az.append(aN));
  let aR = ct(
      lt(az, "◀", 0, 626, () => a1.follow(M(a0.choices, a0.follow, -1)), O.prev, 90, 82),
      -290,
    ),
    aS = ct(
      lt(az, "▶", 0, 626, () => a1.follow(M(a0.choices, a0.follow, 1)), O.next, 90, 82),
      200,
    );
  dt(
    lt(az, O.chat, 0, 626, () => aU.classList.toggle("hidden"), "", 130, 82),
    10,
  );
  let aT = l({ chu: O.leave, kieu: "nho-vang", x: 10, y: 626, w: 170, h: 82, vao: az });
  (aT.classList.add("mxt-roi"), aT.addEventListener("click", () => a1.leave()));
  let aU = dt(k({ x: 0, y: 528, w: 640, h: 84, kieu: "meo", vao: az }), 10);
  aU.classList.add("hidden");
  let aV = m({ x: 12, y: 16, w: 360, h: 52, goiY: O.chatHint, toiDa: 90, vao: aU, khe: { x: 10 } });
  aV.input.addEventListener("keydown", (bd) => bd.stopPropagation());
  let aW = () => {
    (a1.say(aV.giaTri), aV.datGiaTri(""));
  };
  (aV.input.addEventListener("keydown", (bd) => {
    bd.key === "Enter" && aW();
  }),
    l({
      chu: O.chatSend,
      kieu: "nho-vang",
      x: 384,
      y: 22,
      w: 112,
      h: 40,
      khe: { x: 10 },
      vao: aU,
      onBam: aW,
    }));
  let aX = l({
    chu: O.find,
    kieu: "nho",
    x: 508,
    y: 22,
    w: 112,
    h: 40,
    khe: { x: 10 },
    vao: aU,
    onBam: () => {
      a1.follow(0, aV.giaTri) && aV.datGiaTri("");
    },
  });
  function aY(bd) {
    let be = a0.ent(bd.id),
      bf = bd.team === F,
      bg = x(
        z(u(t("button", "mxt-the " + (bf ? "is-b" : "is-y")), { w: 206, h: 94 }), 206, 94, {
          y: 6,
        }),
      );
    ((bg.type = "button"),
      bg.classList.toggle("is-dang", bd.id === a0.follow),
      bg.classList.toggle("is-chet", !!(be && be.dead)),
      y(bg, I(bd.name), (bf ? "mxt-lam" : "mxt-vang") + " mxt-cat mxt-the-ten", 12, 4, 182, 32));
    let bh = u(t("div", "mxt-hp"), { x: 12, y: 38, w: 182, h: 14 }),
      bi = t("i");
    ((bi.style.width =
      (be && be.maxHp > 0 ? Math.max(0, Math.min(100, Math.round((be.hp * 100) / be.maxHp))) : 0) +
      "%"),
      bh.append(bi),
      bg.append(bh));
    let bj = aZ(bd.name);
    return (
      bj && y(bg, O.kd(bj.kills, bj.deaths), "mxt-xanh mxt-nho", 12, 56, 182, 30),
      bg.addEventListener("click", () => a1.follow(bd.id)),
      bg
    );
  }
  function aZ(bd) {
    if (!a0.info) return null;
    let be = (bf) => String(bf || "").replace(/\s+/g, "");
    return (
      [...a0.info.yellow.members, ...a0.info.blue.members].find((bf) => be(bf.name) === be(bd)) ||
      null
    );
  }
  let b0 = "";
  function b1() {
    let bd = a0.kind === C,
      be = a0.choices.find((bh) => bh.id === a0.follow);
    aA.classList.toggle("is-hs", !bd);
    let bf = (bh, bi, bj, bk) =>
      bh.replaceChildren(t("b", "mxt-sb-n " + bi, bk), t("b", "mxt-sb-ten " + bi, bj));
    if (
      (bd
        ? ((aE.textContent = a0.info ? N(a0.info.remain) : ""),
          bf(aB, "mxt-vang", O.yellow, a0.info ? String(a0.info.yellow.objective) : "–"),
          bf(aC, "mxt-lam", O.blue, a0.info ? String(a0.info.blue.objective) : "–"))
        : ((aE.textContent = a0.title), aB.replaceChildren(), aC.replaceChildren()),
      aF.datChu(O.viewers(O.viewersOf(a0.viewers.total, a0.cap))),
      bc(aG, a0.viewers),
      aH.classList.toggle("hidden", !bd),
      aI.classList.toggle("hidden", !bd),
      aJ.classList.toggle("hidden", bd),
      aX.classList.toggle("hidden", bd),
      bd)
    )
      (aH.replaceChildren(...a0.choices.filter((bh) => bh.team === E).map(aY)),
        aI.replaceChildren(...a0.choices.filter((bh) => bh.team !== E).map(aY)));
    else {
      let bh = a0.follow + ":" + a0.choices.map((bi) => bi.id).join(",");
      bh !== b0 && ((b0 = bh), aK.datDs(a0.choices, !0));
    }
    ((aP.textContent = be ? I(be.name) : ""),
      (aQ.textContent = bd && be ? " · " + (be.team === E ? O.yellow : O.blue) : ""));
    let bg = a0.choices.length < 2;
    ((aR.disabled = bg), (aS.disabled = bg));
  }
  function b2() {
    aM.replaceChildren(
      ...a0.chat.slice(-4).map((bd) => {
        let be = t("div", "mxt-chat-dong");
        return (
          bd.name && be.append(t("span", "mxt-vang", bd.name + ":\x20")),
          be.append(document.createTextNode(bd.text)),
          be
        );
      }),
    );
  }
  let b3 = null,
    b4 = t("div", "mxt-ket"),
    b5 = t("div", "mxt-vang", ""),
    b6 = t("div", "mxt-xanh", "");
  b4.append(b5, b6);
  function b7() {
    if (!a0.end) {
      if (b3) {
        let bd = b3;
        ((b3 = null), bd.dong());
      }
      return;
    }
    if (((b5.textContent = a0.end.text), (b6.textContent = O.endAuto(a0.end.left)), !b3)) {
      b3 = r({ tieuDe: O.title, chu: b4, dongY: O.endBack, huy: null, nutDongY: "vang" });
      let be = b3;
      be.then((bf) => {
        b3 === be && ((b3 = null), bf && a1.leave());
      });
    }
  }
  let b8 = B({ full: !0, ten: "mxt-mine", an: !0, z: 21 }),
    b9 = l({
      chu: "",
      kieu: "nho",
      x: 0,
      y: 150,
      w: 220,
      h: 40,
      vao: b8,
      onBam: () => ba.classList.toggle("hidden"),
    });
  b9.classList.add("mxt-giua-ngang");
  let ba = k({ x: 0, y: 200, w: 340, h: 300, kieu: "meo", vao: b8 });
  ba.classList.add("mxt-giua-ngang", "hidden");
  function bb() {
    let bd = a0.mine;
    (b8.classList.toggle("hidden", !(bd.total > 0) || a0.on),
      b9.datChu(O.viewers(bd.total)),
      bc(ba, bd));
  }
  function bc(bd, be) {
    let bf = be.total + "|" + be.names.join("|");
    if (bd.dataset.key === bf) return;
    bd.dataset.key = bf;
    let bg = be.total - be.names.length;
    bd.replaceChildren(
      t("div", "mxt-cam mxt-nho", O.viewerList),
      ...be.names.map((bh) => t("div", "mxt-lam mxt-nho", bh)),
      ...(bg > 0 ? [t("div", "mxt-xanh mxt-nho", O.viewerMore(bg))] : []),
    );
  }
  return {
    listOpen: () => a2.mo,
    perPage: dn,
    render(bd) {
      switch (bd) {
        case "list-open":
          ((ak = 1),
            a2.hien(),
            ay(),
            window.clearInterval(am),
            (am = window.setInterval(() => {
              a2.mo ? ar() : window.clearInterval(am);
            }, 1000)));
          break;
        case "list":
          ay();
          break;
        case "start":
          (a2.an(),
            az.classList.remove("hidden"),
            aU.classList.toggle("hidden", a0.kind === C),
            (b0 = ""),
            b1(),
            b2(),
            b7(),
            bb());
          break;
        case "chat":
          b2();
          break;
        case "end":
          b7();
          break;
        case "mine":
          bb();
          break;
        case "stop":
          (az.classList.add("hidden"), b7(), bb());
          break;
        default:
          a0.on && b1();
      }
    },
  };
}
export { dn as LIST_PAGE, Cn as makeView };
