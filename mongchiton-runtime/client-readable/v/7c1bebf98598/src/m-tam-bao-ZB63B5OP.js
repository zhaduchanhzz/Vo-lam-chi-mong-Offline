import { a as c, b as d, e, f, g } from "./chunk-OQS73VSI.js";
import "./chunk-EWN7VH5J.js";
import {
  A,
  C as h,
  D as k,
  F as l,
  G as m,
  M as n,
  T as o,
  p,
  q,
  u as r,
} from "./chunk-L26IDQ3S.js";
import { a as s, b as t, c as u, d as w } from "./chunk-2STCAOLI.js";
import { G as y, c as B, h as C, l as D } from "./chunk-I7TJOWW2.js";
import "./chunk-R7R6YKHH.js";
import "./chunk-JPJB2LUO.js";
import "./chunk-G7DFYPEP.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-6R4OMS7L.js";
import "./chunk-5WUPSKXB.js";
import "./chunk-7POM45SP.js";
import "./chunk-PZ4QCT6Y.js";
import "./chunk-PYORAQIA.js";
import "./chunk-MBGQJ7I7.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var it = {
    "#ff9912": "#ffba2f",
    "#ffff00": "#f4ed8a",
    "#00ff00": "#38ff26",
    "#ff0000": "#ff3a3a",
    "#1e90ff": "#5ca8ff",
    "#9933fa": "#e02fff",
    "#ffffff": "#ffba2f",
    "#fbf992": "#f4ed8a",
  },
  ct = (E) => {
    let G = document.createElement("i");
    return ((G.style.color = E), G.style.color);
  },
  ft = new Map(Object.entries(it).map(([E, G]) => [ct(E), G]));
function ut(E, G) {
  E.textContent = "";
  for (let I of G.children) {
    let L = p("span", "", I.textContent),
      N = ft.get(I.style.color);
    (N && (L.style.color = N), E.append(L));
  }
}
function yt(E) {
  (E.bus.on("twitchgift:squirrel", (G) => ot(E, G, !1)),
    E.bus.on("twitchgift:gold", (G) => ot(E, G, !0)),
    E.bus.on("twitchgift:friend", (G) => dt(E, G)));
}
function ot(G, I, U) {
  (G.addStyle("css/m/ttb.css"), G.addStyle("css/m/tb.css"));
  let V = I.env.t,
    W = A({
      tieuDe: V("#寻宝"),
      x: U ? 29 : 28,
      y: 83,
      w: U ? 603 : 605,
      h: 568,
      tieuDeW: 300,
      hoaVan: U,
      ten: U ? "tb tb-vang" : "tb tb-chinh",
      neCan: !0,
      onDong: () => I.win.close(),
    }),
    a0 = W.el;
  if (U)
    (k({ x: 49, y: 130, w: 563, h: 150, kieu: "toi", vao: a0 }),
      h({ x: 49, y: 298, w: 253, h: 253, vao: a0 }),
      k({ x: 416, y: 298, w: 196, h: 187, kieu: "toi", vao: a0 }),
      c(a0, "tb-bieu-tuong", 412, 286, 197, 197),
      [449, 494, 539].forEach((af, ag) => {
        let ah = f(a0, af, 439, 5, 40);
        (ah.dat(void 0, null), ah.o.el.classList.toggle("ttb-sang-nho", ag === 0));
      }));
  else {
    let af = c(W.cs, "tb-nen-chinh", 0, -15, 605, 583);
    (W.cs.prepend(af), d(a0, V("#寻宝流程"), "ttb-giua tb-vien", 249, 118, 163, 27));
    let ag = q(p("div", "tb-buoc"), { x: 76, y: 166, w: 489, h: 27 });
    (V(s)
      .split("→")
      .forEach((ah, ai) => {
        (ai > 0 && ag.append(p("span", "tb-mui", "→")), ag.append(p("span", "", ah)));
      }),
      a0.append(ag));
  }
  let a1 = D(q(B("div", "tb-soc"), { x: 429, y: 293, w: 157.6, h: 154.9 }), "squirrel", {
    fit: !1,
  });
  a0.append(a1);
  let a2 = U ? p("div") : d(a0, "", "ttb-cam tb-wrap", 69, 224, 523, 54),
    a3 = null,
    a4 = null,
    a5 = null;
  (U &&
    ((a3 = d(a0, "", "ttb-vang ttb-giua tb-wrap", 73, 135, 516, 27)),
    (a4 = d(a0, "", "ttb-xanh ttb-giua tb-wrap", 73, 162, 516, 27)),
    (a5 = d(a0, "", "ttb-cam ttb-giua tb-wrap", 73, 194, 516, 81))),
    d(a0, "Thông", "ttb-nhan ttb-giua", 327, 288, 60, 27),
    d(a0, "Quà", "ttb-nhan ttb-giua", 327, 397, 60, 27));
  let a6 = f(a0, 327, 315, 1),
    a7 = f(a0, 327, 424, 1),
    a8 = [];
  for (let ah = 0; ah < 16; ah++) {
    let ai = 54 + 61 * (ah % 4),
      aj = 303 + 61 * Math.floor(ah / 4),
      ak = f(a0, ai, aj, 1),
      al = D(q(B("div", "tb-hot hidden"), { x: ai + 2, y: aj + 2 }), "hot");
    (a0.append(al), a8.push({ o: ak, hot: al, sig: "" }));
  }
  let a9 = {};
  U ||
    [
      [3100, 449],
      [3200, 494],
      [3300, 539],
    ].forEach(([am, an]) => {
      let ao = f(a0, an, 439, 5, 40);
      ((ao.o.el.dataset.vlTap = "1"),
        ao.o.el.addEventListener("click", () => I.pineBtns[am].click()),
        (a9[am] = ao));
    });
  let aa = () =>
      [I.showBtn, I.startBtn, I.stopBtn, I.takeBtn]
        .filter((am) => !am.classList.contains("hidden"))
        .pop(),
    ab = l({
      kieu: "to",
      x: 413,
      y: 490,
      vao: a0,
      onBam: () => {
        let am = aa();
        am && am.click();
      },
    }),
    ac = null,
    ad = null;
  (U ||
    (l({
      kieu: "nho",
      chu: V("#友好度"),
      x: 49,
      y: 591,
      vao: a0,
      khe: { x: 20 },
      onBam: () => I.friendBtn.click(),
    }),
    (ac = m({
      chu: V("#兑换后自动领走宝物"),
      x: 189,
      y: 595,
      vao: a0,
      onDoi: () => I.check1.node.click(),
    })),
    (ad = m({
      chu: V("#领宝后自动开始下轮兑换"),
      x: 400,
      y: 595,
      vao: a0,
      onDoi: () => I.check2.node.click(),
    })),
    ac.el.classList.add("tb-tick"),
    ad.el.classList.add("tb-tick")),
    I.dig.node.classList.add("ttb-bua"),
    q(I.dig.node, { x: 245, y: 454 - 94.5 }),
    a0.append(I.dig.node));
  function ae() {
    let am = I.env.items(),
      an = aa();
    if ((ab.datChu(an ? an.textContent : ""), ab.datTat(!an || an.disabled), U)) {
      let au = I.guo.textContent.split("\x0a");
      ((a3.textContent = ""),
        (au[0] || "").split(/(\[[^\]]*\])/).forEach((av) => {
          let aw = p("span", "", av);
          (/^\[/.test(av) && (aw.style.color = "#38ff26"), a3.append(aw));
        }),
        (a4.textContent = au.slice(1).join("\x20")),
        (a5.textContent = I.steps.textContent));
    } else ut(a2, I.guo);
    let ao = I.faces.findIndex((av) => av.classList.contains("is-selected"));
    a8.forEach((av, aw) => {
      let ax = I.awards[aw],
        ay = ax && am ? am.def(ax.id) : void 0,
        az = ax
          ? ax.id + ":" + ax.count + ":" + ax.quality + ":" + ax.stars + ":" + (ay ? 1 : 0)
          : "";
      (az !== av.sig &&
        ((av.sig = az),
        av.o.dat(ay, ax && ay ? y(ax, ay) : null),
        av.hot.classList.toggle("hidden", !(ax && ax.hot))),
        av.o.o.el.classList.toggle("ttb-sang", ao === aw));
    });
    let ap = I.prize,
      aq = ap && am ? am.def(ap.id) : void 0;
    a7.dat(aq, ap && aq ? y(ap, aq) : null);
    let ar = I.giftType,
      as = am && ar ? am.def(ar) : void 0,
      at = w(am, ar);
    a6.dat(as, as ? { count: at > 0 ? at : 1, quality: 1 } : null, at <= 0);
    for (let [av, aw] of Object.entries(a9)) {
      let ax = am ? am.def(Number(av)) : void 0;
      (aw.dat(ax, ax ? { count: 1, quality: 1 } : null, I.pineBtns[av].disabled),
        aw.o.el.classList.toggle(
          "ttb-sang-nho",
          Number(av) === ar && !I.mark.classList.contains("hidden"),
        ));
    }
    ac && (ac.datBat(I.check1.checked), ad.datBat(I.check2.checked));
  }
  return (g(I.win.root, () => I.visible, W, ae), e(I.win.root, ae), W);
}
function dt(G, I) {
  (G.addStyle("css/m/ttb.css"), G.addStyle("css/m/tb.css"));
  let U = I.env.t,
    V = A({
      tieuDe: U("#寻宝鼠友好度").replace("hão hữu", "hảo hữu"),
      x: 252,
      y: 94,
      w: 756,
      h: 528,
      tieuDeW: 300,
      hoaVan: !1,
      ten: "tb tb-hh",
      onDong: () => I.win.close(),
    }),
    W = V.el;
  (W.insertBefore(p("div", "mk-che tb-den"), W.firstChild),
    V.cs.prepend(c(V.cs, "tb-nen-hh", 0, 0, 756, 528)),
    c(W, "tb-hop-cao", 268, 140, 116, 459),
    c(W, "tb-thong", 278, 161, 96, 419),
    c(W, "tb-tablet", 398, 141, 590, 306),
    c(W, "tb-bang", 408, 150, 570, 290),
    c(W, "tb-hop-rong", 398, 459, 590, 143));
  let a0 = () => G.game.items,
    a1 = [
      [3100, "#蓝榛子", "tb-lam", 163, 190, 1],
      [3200, "#绿榛子", "ttb-xanh", 306, 333, 2],
      [3300, "#紫榛子", "ttb-tim", 449, 476, 3],
    ],
    a2 = [];
  for (let [a9, aa, ab, ac, ad, ae] of a1)
    (d(W, U(aa), ab + " ttb-giua", 278, ac, 96, 27),
      a2.push([a9, f(W, 300, ad, 1)]),
      d(W, "", "ttb-cam ttb-giua tb-wrap tb-cong", 278, ac + 87, 96, 46).append(
        p("span", "", U("#每颗增加友好度") + "\x20"),
        p("span", "tb-so20", "+" + ae),
      ));
  d(W, "", "ttb-vang tb-nho18", 408, 153, 570, 27).append(
    ...lt(U("#当与寻宝鼠友好度达到对应数值时，她会送您对应的金榛子"), [
      ["Sóc Báu", "#ffba2f"],
      ["Thông vàng", "#ffba2f"],
    ]),
  );
  let a3 = [
    [408, 120, U("#幸运值")],
    [528, 150, "Thông Vàng"],
    [678, 300, U("#对应奖励")],
  ];
  for (let [af, ag, ah] of a3) d(W, ah, "ttb-ngoc ttb-giua", af, 194.5, ag, 27);
  (t.forEach(([ai, aj, ak], al) => {
    let am = 226 + 36 * al;
    (d(W, ai.trim(), "ttb-so ttb-giua", 408, am + 7, 120, 22),
      d(W, ht(U(aj)), "ttb-vang ttb-giua tb-nho18", 528, am + 4.5, 150, 27),
      d(W, U(ak), "ttb-vang ttb-giua tb-nho16", 684, am + 4.5, 288, 27));
  }),
    d(
      W,
      U("#当友好度达到1500时，可以领取总计：五颗不同的金榛子"),
      "ttb-xanh tb-nho18",
      408,
      416,
      570,
      27,
    ),
    d(W, U("#当前友好度") + ":", "ttb-ngoc", 408, 469, 135, 27));
  let a4 = d(W, "", "ttb-so ttb-xanh", 551, 471.5, 166, 22);
  (d(
    W,
    U("#注意：友好度将在每晚24点固定清零，重新计数，请及时领走奖励").trim(),
    "ttb-cam ttb-giua tb-nho18",
    725,
    469,
    253,
    27,
  ),
    d(W, U("#可领数量"), "ttb-ngoc", 408, 524, 100, 27));
  let a5 = o({ x: 488, y: 506, w: 406, h: 8, chu: "khong", vao: W }),
    a6 = [],
    a7 = null;
  (u.forEach(([, ai, aj, ak], al) => {
    let am = [509, 542, 598, 717, 881][al],
      an = D(q(B("div", "tb-qua-vang"), { x: am, y: 499.4 }), "pineGold");
    (r(an, 17, 22, { x: 14, y: 20 }),
      (an.dataset.vlTap = "1"),
      an.addEventListener("click", () => {
        (a7 && a7.an(),
          (a7 = n({
            neo: an,
            dong: [
              { chu: "[" + U(aj) + "]", mau: "#ffba2f" },
              { chu: C(U("SquirrelGiftYouhaoduPanel#与寻宝鼠的友好度"), [ai]), mau: "#38ff26" },
              { chu: U(ak), mau: "#ff3a3a" },
              { chu: "[" + U("#双击金榛子可以打开兑奖界面") + "]", mau: "#5ca8ff" },
            ],
          })));
      }),
      W.append(an),
      a6.push(d(W, "0", "ttb-so ttb-xanh ttb-giua", am + 3, 526.5, 11, 22)));
  }),
    l({
      kieu: "nho",
      chu: U("#领取金榛子"),
      x: 628,
      y: 552,
      vao: W,
      onBam: () => I.claimBtn.click(),
    }));
  function a8() {
    let { points: ai, awards: aj } = I.state;
    ((a4.textContent = ai + "/1500"),
      a5.datGiaTri(ai % 1501, 1500),
      a6.forEach((ak, al) => {
        ak.textContent = String(aj[al] === void 0 ? 0 : aj[al]);
      }));
    for (let [ak, al] of a2) {
      let am = a0() ? a0().def(ak) : void 0;
      al.dat(am, am ? { count: 1, quality: 1 } : null);
    }
  }
  return (g(I.win.root, () => I.visible, V, a8), e(I.win.root, a8), V);
}
function ht(E) {
  let G =
    E.replace(/^Thông vàng\s*/i, "")
      .replace(/^\((.*)\)$/, "$1")
      .trim() || E;
  return G.charAt(0).toUpperCase() + G.slice(1);
}
function lt(E, G) {
  let I = new RegExp(
    "(" + G.map(([L]) => L.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")",
    "i",
  );
  return E.split(I)
    .filter(Boolean)
    .map((L) => {
      let N = p("span", "", L),
        S = G.find(([U]) => U.toLowerCase() === L.toLowerCase());
      return (S && (N.style.color = S[1]), N);
    });
}
export { yt as dung };
