import {
  A as c,
  B as d,
  C as e,
  E as f,
  F as g,
  G as h,
  S as i,
  ba as j,
  ea as m,
  p as n,
  q as o,
  r as p,
  t as q,
  u as r,
  z as s,
} from "./chunk-L26IDQ3S.js";
import { e as t, u, w } from "./chunk-TT4VHDC7.js";
import { a as y } from "./chunk-QNHFWYD3.js";
import { d as A } from "./chunk-6R4OMS7L.js";
import "./chunk-5WUPSKXB.js";
import "./chunk-7POM45SP.js";
import { a as B } from "./chunk-PZ4QCT6Y.js";
import "./chunk-PYORAQIA.js";
import "./chunk-MBGQJ7I7.js";
import "./chunk-JFBACHMP.js";
import "./chunk-QNC2KIPX.js";
import { i as C } from "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
function O(D, E, F) {
  let G = D[E].bind(D);
  D[E] = (...I) => {
    let K = G(...I);
    return (F(...I), K);
  };
}
function v(D, E, F, G, I, K) {
  let L = o(n("div", "mkf-i mkf-i-" + E), { x: F, y: G, w: I, h: K });
  return (D.append(L), L);
}
function l(D, E, F, G, I, K, L) {
  let M = o(n("div", "mkf-t " + (F || ""), E), { x: G, y: I, w: K, h: L });
  return (D.append(M), M);
}
function H(D, E, F, G, I, K) {
  return l(D, "", "mkf-slab " + (E || ""), F, G, I, K);
}
function et(D, E, F) {
  (D.classList.add("mkf-dong"),
    D.append(n("span", "mkf-dong-tich"), n("span", "mkf-dong-ten", E)),
    (D.dataset.so = String(F)));
}
function Et(D, E) {
  let F = !1,
    G = (N) => {
      F || ((F = !0), I.huy(), E(N));
    },
    I = c({
      tieuDe: "",
      x: 318,
      y: 249,
      w: 598,
      h: 302,
      hoaVan: !1,
      ten: "mkf-hoi",
      onDong: () => G(!1),
    });
  ((I.el.dataset.stack = "modal"),
    (I.el.style.zIndex = "54"),
    I.el.insertBefore(n("div", "mk-che"), I.el.firstChild),
    v(I.el, "hoi-nen", 314.25, 243.25, 605.5, 313.5));
  let [K, ...L] = D.filter((N) => N.trim() !== "");
  H(I.el, "mkf-do", 344, 288, 546, 25).textContent = K;
  let M = H(I.el, "mkf-vang", 338, 323, 558, 125);
  ((M.style.whiteSpace = "pre-line"),
    (M.textContent = L.join("\x0a")),
    I.them(g({ kieu: "to", chu: "Xác Nhận", x: 412, y: 458, w: 200, onBam: () => G(!0) })),
    I.them(g({ kieu: "to", chu: "Hủy Bỏ", x: 622, y: 458, w: 200, onBam: () => G(!1) })),
    I.hien());
}
var vt = [332, 485, 565, 645, 725],
  dt = 577,
  Ht = [
    ["atk", "attack"],
    ["def", "defence"],
    ["mp", "mp"],
    ["hp", "hp"],
    ["pp", "sp"],
    ["crit", "crit"],
    ["dodge", "dodge"],
  ],
  Ot = (D) => w[D].replace(/:\s*\+$/, "");
function Nt(F, L, M, S = !1) {
  let T = o(n("div", "mkf-g"), { x: 0, y: 0, w: 0, h: 0 });
  (L.el.append(T), v(T, "gl-nen", 300, 144.5, 862, 503));
  let Y = o(n("div", "mkf-kep"), { x: 311, y: 162, w: 208, h: 208 }),
    a0 = o(n("div", "mkf-giu"), { x: 104 - 111.5, y: 104 - 109.5, w: 0, h: 0 });
  (a0.append(M.movie.img),
    Y.append(a0),
    T.append(Y),
    l(T, w.propTitle.trim().replace(/:$/, ""), "mkf-ngoc mkf-giua", 648, 145, 148));
  let a1 = Ht.map((ai, aj) => {
    let ak = aj % 2 ? 729 : 549,
      al = 176.5 + 28 * (aj >> 1);
    return [
      l(T, "", "mkf-ngoc", ak, al, 100, 27),
      l(T, "", "mkf-vang mkf-giua mkf-so", ak + 72, al + 2.5, 100, 22),
    ];
  });
  l(T, w.skillTitle.trim().replace(/:$/, ""), "mkf-ngoc mkf-giua", 640, 264, 158);
  let a2 = [w.party, w.gangster, w.other].map(
    (ai, aj) => (
      l(T, ai, "mkf-xanh mkf-gach", 549, 295.5 + 28 * aj, 260),
      l(T, "", "mkf-vang mkf-phai", 689, 295.5 + 28 * aj, 200, 27)
    ),
  );
  l(
    T,
    M.root.querySelector(".kf-gl-name-title").textContent,
    "mkf-cam mkf-gach",
    312,
    390,
    300,
    25,
  );
  let a3 = H(T, "mkf-ngoc", 312, 415, 577, 100);
  ((a3.style.textAlign = "left"),
    (a3.textContent = M.root.querySelector(".kf-gl-intro").textContent),
    l(T, "Tổ hợp kỹ năng", "mkf-vang", 312, 539, 150));
  let a4 = l(T, w.special, "mkf-xanh mkf-gach", 464, 539, 140);
  (a4.style.setProperty("pointer-events", "auto", "important"),
    B(a4, M.root.querySelector(".kf-gl-combo-link").dataset.vlTitle),
    l(T, "Đặt vào phím tắt, khi dùng + thêm uy lực", "mkf-cam", 612, 539, 290));
  let a5 = vt
      .slice(1)
      .map(
        (ai) => (
          v(T, "gl-o", ai - 1.5, dt - 1.5, 63, 63),
          l(T, "+", "mkf-cong", ai, dt + 15, 60, 32)
        ),
      ),
    a6 = M.root.querySelector(".kf-gl-slots");
  (o(a6, { x: 0, y: 0 }),
    a6.classList.add("mkf-gl-host"),
    M.mixButtons.forEach((ai, aj) => {
      (o(ai.node, { x: vt[aj + 1], y: dt, w: 60, h: 60 }), (ai.node.dataset.vlTap = "1"));
    }),
    o(M.mainIcon, { x: vt[0] + 2, y: dt + 2, w: 56, h: 56 }),
    T.append(a6));
  let a7 = m({
      x: 920,
      y: 160,
      w: 235,
      h: 291,
      dongCao: 33,
      khe: 10,
      kieu: "tron",
      vao: T,
      ds: Array.from({ length: 18 }, (ai, aj) => aj + 1),
      veDong: (ai, aj, ak) => et(ak, "Thức " + ai, ai),
      onChon: (ai) => {
        M.api.readOnly || ((M.follow = !1), (M.view = ai), M.render());
      },
    }),
    a8 = l(T, "", "mkf-giua mkf-ten-thuc", 925, 465, 225, 80),
    a9 = g({
      kieu: "to",
      chu: M.learnBtn.textContent,
      x: 937.5,
      y: 561,
      khe: { y: 5 },
      vao: T,
      onBam: () => M.learnBtn.click(),
    }),
    aa = () => {
      let ai = M.rows.find((ak) => ak.show === M.view);
      if (!ai) return;
      (a7.rows.forEach((ak, al) => {
        (ak.classList.toggle("is-xong", al + 1 <= M.st.grade),
          ak.classList.toggle("is-chon", al + 1 === M.view));
      }),
        a7.cuonToi(M.view - 1));
      let aj = Ht.map(([ak, al]) => [Ot(ak), ai[al]])
        .filter((ak) => ak[1])
        .slice(0, 6);
      (a1.forEach(([ak, al], am) => {
        ((ak.textContent = aj[am] ? aj[am][0] : ""),
          (al.textContent = aj[am] ? "+" + aj[am][1] : ""));
      }),
        a2.forEach((ak, al) => {
          ak.textContent = "";
          let am = n("span", "mkf-so", "+" + ai.skillGrade);
          (ak.append(am, n("span", "mkf-tang", "\x20" + w.layer)), (ak.dataset.i = String(al)));
        }),
        (a8.textContent = M.level.textContent),
        a9.datChu(M.learnBtn.textContent),
        a9.datTat(M.learnBtn.disabled),
        a9.classList.toggle("hidden", M.learnBtn.classList.contains("hidden")),
        a5.forEach((ak, al) =>
          ak.classList.toggle("hidden", !(al < M.st.unlock && !M.st.mix[al])),
        ));
    };
  if ((O(M, "render", aa), S))
    return {
      g: T,
      ve: aa,
      datDs: () => a7.datDs(Array.from({ length: 18 }, (ai, aj) => aj + 1)),
      dongChon: () => {},
    };
  let ab = c({
    tieuDe: "Chọn võ học",
    x: 239,
    y: 247,
    w: 651,
    h: 255,
    tieuDeW: 300,
    ten: "mkf-chon",
  });
  v(ab.el, "chon-nen", 256.5, 290, 615, 194.5);
  let ac = -1,
    ad = M.data.special.mixSkills,
    ae = Array.from({ length: 16 }, (ai, aj) => {
      let ak = ad[aj] || 0,
        al = j({
          x: 289 + 70 * (aj % 8),
          y: 322 + 70 * (aj >> 3),
          khe: 10,
          vao: ab.el,
          onBam: () => {
            if (ak && ac >= 0) {
              let an = ac;
              (ab.dong(), M.placeMix(an, ak));
            }
          },
        }),
        am = n("div", "mkf-chon-so mkf-inter");
      return (
        al.el.append(am),
        ak &&
          M.api.skillTip &&
          M.api.skillTip(al.el, () => ({ skill: { id: ak, isLearn: af(ak) ? 1 : 0 } })),
        { id: ak, o: al, cap: am }
      );
    }),
    af = (ai) => (F.game && F.game.skillBar ? F.game.skillBar.known(ai) : null),
    ag = (ai) => {
      ac = ai;
      for (let aj of ae) {
        let ak = aj.id ? af(aj.id) : null;
        (aj.o.datDo({
          hinh: aj.id ? t(M.skillInfo(aj.id).icon) : "",
          tat: !!aj.id && !ak,
          nhan: aj.id ? M.skillInfo(aj.id).name : "",
        }),
          (aj.cap.textContent = ak ? String(ak.level) : ""));
      }
      ab.hien();
    },
    ah = M.clickMix.bind(M);
  return (
    (M.clickMix = (ai) => {
      if (M.mixOpen(ai) && !M.armed() && !M.st.mix[ai]) {
        ag(ai);
        return;
      }
      ah(ai);
    }),
    {
      g: T,
      ve: aa,
      datDs: () => a7.datDs(Array.from({ length: 18 }, (ai, aj) => aj + 1)),
      dongChon: () => ab.an(),
    }
  );
}
var rt = 90001,
  ot = ["dugu", "dck", "gl18"],
  $t = (D) => (String(D).match(/★/g) || []).length;
function Zt(D, E) {
  let F = ot.map((K) => E.view(K)),
    G = E.win.tabs;
  if (F.some((K) => !K) || ot.some((K) => !G.items.get(K))) return !1;
  let I = {
    frame: E.win.root,
    pages: Object.fromEntries(ot.map((K, L) => [K, F[L].m.page])),
    buttons: Object.fromEntries(ot.map((K) => [K, G.items.get(K).button])),
    get current() {
      return G.active && G.active.tab === "kungfu" ? G.active.key : "";
    },
    dangMo: () => E.win.visible,
  };
  return (D.addStyle("css/m/cong-phap.css"), It(D, I, E.panel, !0), !0);
}
function tn(D) {
  let E = () => {
      let G = {},
        I = {};
      (D.bus.emit("kungfu:m-noi", G), D.bus.emit("attr:m-noi", I));
      let K = G.lay && G.lay();
      return !K || !K.shared || !I.panel
        ? !1
        : (D.addStyle("css/m/cong-phap.css"), It(D, K, I.panel), !0);
    },
    F = E();
  F ||
    D.bus.on("kungfu:ready", () => {
      F = F || E();
    });
}
function It(L, S, a0, a1 = !1) {
  let a2 = S.frame,
    a3 = c({
      tieuDe: y["人物属性"],
      x: 84,
      y: 51,
      w: 1108,
      h: 625,
      tieuDeW: 385,
      ten: "mkf-win",
      onDong: () => a0.close(),
    });
  e({ x: 94, y: 132, w: 1088, h: 534, vao: a3.el });
  let a4 = o(n("div", "mkf-the"), { x: 0, y: 0, w: 0, h: 0 });
  a3.el.append(a4);
  let a5 = null,
    a6 = null,
    a7 = [],
    a8 = (aK) => aK.classList.contains(a1 ? "is-down" : "kf-char-tab"),
    a9 = () => {
      a4.textContent = "";
      let aK = [...a2.querySelectorAll(".wp-tabs > button")].filter(
        (aL) => !aL.classList.contains("hidden"),
      );
      ((a5 = d({
        ds: aK.map((aL) => (aL.textContent || "").trim()),
        x: aK.length > 2 ? 369 : 459.5,
        y: 84,
        kieu: "ngang",
        vao: a4,
        onChon: (aL) => {
          (aK[aL].click(), a5.datChon(aK.findIndex(a8)));
        },
      })),
        a5.datChon(aK.findIndex(a8)),
        (a7 = ["dugu", "dck", "gl18"].filter((aL) => !S.buttons[aL].classList.contains("hidden"))),
        (a6 = d({
          ds: a7.map((aL) => (S.buttons[aL].textContent || "").trim()),
          x: 104,
          y: 142,
          kieu: "trai",
          vao: a4,
          onChon: (aL) => {
            (S.buttons[a7[aL]].click(), a6.datChon(a7.indexOf(S.current)));
          },
        })),
        a6.datChon(a7.indexOf(S.current)));
    },
    aa = S.pages.dugu,
    ab = o(n("div", "mkf-g"), { x: 0, y: 0, w: 0, h: 0 });
  (a3.el.append(ab),
    v(ab, "dg-nen", 288.5, 139.25, 886, 519.5),
    v(ab, "ds-nen", 915, 155, 245, 489),
    v(ab, "dg-nhan", 302, 152, 230, 230));
  let ac = o(n("div", "mkf-kep"), { x: 306, y: 156, w: 222, h: 222 }),
    ad = o(n("div", "mkf-giu"), { x: -189, y: 2, w: 0, h: 0 });
  (ad.append(aa.figure.node, aa.movie.img, aa.yanhua.node), ac.append(ad), ab.append(ac));
  let ae = h({
    chu: aa.auraBox.textContent || "Hiển thị ngoài",
    x: 350,
    y: 343,
    khe: { y: 10 },
    vao: ab,
    onDoi: () => aa.auraBox.click(),
  });
  (ae.el.classList.add("mkf-aura"),
    v(ab, "dg-stat", 302, 383, 230, 170),
    l(ab, "Thuộc tính thêm", "mkf-ngoc mkf-giua", 363, 381, 108, 27));
  let af = [
      ["Tấn công", "attack"],
      ["Phòng thủ", "defence"],
      ["Sinh lực", "hp"],
      ["Nội lực", "mp"],
      ["Thể lực", "sp"],
    ],
    ag = af.map(
      ([aK], aL) => (
        l(ab, aK, "mkf-ngoc", 312, 413.5 + 28 * aL, 90, 27),
        l(ab, "", "mkf-vang mkf-giua mkf-so", 407, 416 + 28 * aL, 115, 22)
      ),
    ),
    ah = H(ab, "mkf-cam", 302, 558, 230, 100);
  ((ah.style.textAlign = "left"),
    v(ab, "dg-info", 542, 152, 360, 497),
    l(
      ab,
      aa.root.querySelector(".kf-dugu-title").textContent,
      "mkf-cam mkf-giua",
      645,
      157,
      155,
      27,
    ));
  let ai = H(ab, "", 552, 189, 340, 175);
  ([...aa.root.querySelectorAll(".kf-dugu-intro > span")].forEach((aK, aL) => {
    let aM = n("span", "mkf-gt" + aL, aK.textContent);
    ai.append(aM, aL < 2 ? n("br") : "");
  }),
    v(ab, "dg-skill", 552, 374, 340, 110));
  let aj = o(n("div", "mkf-icon"), { x: 566, y: 402, w: 54, h: 54 });
  (ab.append(aj),
    l(ab, "Độ khó", "mkf-ngoc", 632, 383, 75, 27),
    l(ab, ":", "mkf-ngoc", 712, 383, 4, 27));
  let ak = l(ab, "", "", 721, 383, 140, 27);
  (l(ab, "Độ khó", "mkf-ngoc", 632, 415, 75, 27),
    l(ab, ":", "mkf-ngoc", 712, 415, 4, 27),
    l(ab, "Cấp thưởng", "mkf-ngoc", 632, 447, 75, 27),
    l(ab, ":", "mkf-ngoc", 712, 447, 4, 27));
  let al = (aK, aL) => {
      let aM = o(n("div", "mkf-sao"), { x: 721, y: aK, w: 140, h: 24 }),
        aN = [];
      for (let aO = 0; aO < 5; aO++) aN.push(v(aM, aL, 29.1 * aO, 0, 24, 23.6));
      return (
        ab.append(aM),
        (aP) => aN.forEach((aQ, aR) => aQ.classList.toggle("hidden", aR >= aP))
      );
    },
    am = al(416.7, "sao-do"),
    an = al(448.7, "sao-luc"),
    ao = g({
      kieu: "to",
      chu: aa.hiddenBtn.textContent,
      x: 937.5,
      y: 499,
      khe: { y: 5 },
      vao: ab,
      onBam: () => aa.hiddenBtn.click(),
    }),
    ap = l(ab, aa.hiddenDone.textContent, "mkf-xanh mkf-giua", 937.5, 515, 200, 33),
    aq = g({
      kieu: "to",
      chu: aa.learnBtn.textContent,
      x: 937.5,
      y: 569,
      khe: { y: 5 },
      vao: ab,
      onBam: () => aa.learnBtn.click(),
    }),
    ar = m({
      x: 920,
      y: 160,
      w: 235,
      h: 330,
      dongCao: 33,
      khe: 10,
      kieu: "tron",
      vao: ab,
      ds: aa.rows,
      veDong: (aK, aL, aM) => et(aM, aK.name.split(":")[0], aL + 1),
      onChon: (aK) => aa.select(aK.id, !0),
    }),
    as = () => {
      let aK = aa.st;
      ar.rows.forEach((aN, aO) => {
        (aN.classList.toggle("is-xong", aO + 1 <= aK.grade),
          aN.classList.toggle("is-chon", aa.rows[aO].id === aa.selected));
      });
      let aL = aa.rows[aa.selected - 1];
      aL &&
        (af.forEach(([, aN], aO) => (ag[aO].textContent = "+" + aL[aN])),
        (ah.textContent = aL.mainDesc),
        (ak.textContent = aL.degree.text),
        (ak.style.color = aL.degree.color),
        am($t(aL.degreeXj.text)),
        an($t(aL.richLevel.text)),
        (aj.style.backgroundImage = 'url("' + t(aL.icon) + "\x22)"),
        aj.classList.toggle("mkf-xam", aL.id > aa.st.grade),
        aq.datTat(aa.learnBtn.disabled));
      let aM = aa.learnBtn.disabled;
      (aq.datTat(aM),
        ao.classList.toggle("hidden", aa.hiddenBtn.classList.contains("hidden")),
        ao.datTat(aa.hiddenBtn.disabled),
        ap.classList.toggle("hidden", aa.hiddenDone.classList.contains("hidden")),
        ae.datBat(aK.aura),
        ae.datTat(aa.auraBox.disabled));
    };
  (O(aa, "render", () => {
    as();
  }),
    (aj.dataset.vlTap = "1"),
    aa.api.skillTip &&
      aa.api.skillTip(aj, () => ({
        skill: { id: 59000 + aa.selected, isLearn: aa.selected <= aa.st.grade ? 1 : 0, level: 0 },
      })));
  let au = S.pages.dck,
    av = o(n("div", "mkf-g"), { x: 0, y: 0, w: 0, h: 0 });
  (a3.el.append(av), v(av, "dck-nen", 292, 142, 880, 514), v(av, "ds-nen", 915, 155, 245, 489));
  let aw = o(n("div", "mkf-kep mkf-kep-c"), { x: 304, y: 154, w: 596, h: 206 });
  (aw.append(au.pose),
    av.append(aw),
    l(
      av,
      au.root.querySelector(".kf-dck-gain-title").textContent,
      "mkf-giua mkf-toi",
      491,
      379,
      219,
      27,
    ));
  let ax = [
      ["Tấn công", "attack", 318, 383],
      ["Phòng thủ", "defence", 433, 507],
      ["Sinh lực", "hp", 548, 605],
      ["Nội lực", "mp", 663, 714],
      ["Thể lực", "sp", 778, 831],
    ],
    ay = ax.map(
      ([aK, , aL, aM]) => (
        l(av, aK, "mkf-ngoc", aL, 421, 90, 27),
        l(av, "", "mkf-vang", aM, 421, 50, 27)
      ),
    ),
    az = [
      [323, 454],
      [610.5, 741.5],
    ].map(([aK, aL]) => [
      l(av, "", "mkf-ngoc", aK, 460.5, 180, 27),
      l(av, "", "mkf-vang", aL, 460.5, 50, 27),
    ]),
    aA = H(av, "mkf-vang", 312, 500, 580, 50);
  aA.textContent = au.root.querySelector(".kf-dck-intro").textContent;
  let aB = o(n("div", "mkf-icon"), { x: 318, y: 583, w: 50, h: 50 });
  av.append(aB);
  let aC = H(av, "mkf-cam", 382, 566, 510, 75);
  ((aC.style.whiteSpace = "pre-line"),
    (aC.textContent = au.root.querySelector(".kf-dck-skill-text").textContent));
  let aD = g({
      kieu: "to",
      chu: au.learnBtn.textContent,
      x: 937.5,
      y: 569,
      khe: { y: 5 },
      vao: av,
      onBam: () => au.learnBtn.click(),
    }),
    aE = m({
      x: 920,
      y: 160,
      w: 235,
      h: 404,
      dongCao: 33,
      khe: 10,
      kieu: "tron",
      vao: av,
      ds: au.rows,
      veDong: (aK, aL, aM) => et(aM, "Thức " + (aL + 1), aL + 1),
      onChon: (aK, aL) => {
        au.api.readOnly || ((au.follow = !1), (au.view = aL + 1), au.render());
      },
    }),
    aF = () => {
      let aK = au.rows[au.view - 1];
      if (!aK) return;
      (aE.rows.forEach((aN, aO) => {
        (aN.classList.toggle("is-xong", aO + 1 <= au.st.grade),
          aN.classList.toggle("is-chon", aO + 1 === au.view));
      }),
        ax.forEach(([, aN], aO) => (ay[aO].textContent = "+" + aK[aN])));
      let aL = au.data.special;
      [
        ["skillCachKhong", "skillCachKhong"],
        ["skillTuHang", "skillTuHang"],
      ].forEach(([aN, aO], aP) => {
        ((az[aP][0].textContent = au.skillInfo(aL[aN]).name),
          (az[aP][1].textContent = "+" + aK[aO]));
      });
      let aM = au.skillInfo(aL.skillHoatHuyet);
      ((aB.style.backgroundImage = 'url("' + t(aM.icon) + "\x22)"),
        aB.classList.toggle("mkf-xam", !au.st.hoatHuyet),
        aD.datChu(au.learnBtn.textContent),
        aD.datTat(au.learnBtn.disabled),
        aD.classList.toggle("hidden", au.learnBtn.classList.contains("hidden")));
    };
  (O(au, "render", aF),
    (aB.dataset.vlTap = "1"),
    au.api.skillTip && au.api.skillTip(aB, () => ({ skill: { id: rt, isLearn: 1 } })),
    aB.addEventListener("click", () => {
      let aK = a1 ? null : L.game.skillBar;
      if (aK && aK.known(rt) && aK.bar && !aK.known(rt).slot) {
        let aL = aK.bar.findIndex((aM) => !aM);
        aL >= 0 && aK.place(rt, aL + 1);
      }
    }));
  let aG = Nt(L, a3, S.pages.gl18, a1);
  a1 || (yt(L, au, "dck"), yt(L, aa, "dugu"), yt(L, S.pages.gl18, "gl18"), Kt(L, aa));
  let aH = () =>
      (a1 ? S.dangMo() : !a2.classList.contains("hidden") && a2.classList.contains("kf-on")) &&
      ot.includes(S.current),
    aI = "";
  function aJ() {
    let aK = aH();
    if ((a2.classList.toggle("mkf-an", aK), aK)) {
      let aL = !a3.mo || aI !== S.current;
      ((aI = S.current),
        a3.mo || a3.hien(),
        aL &&
          (a9(),
          ab.classList.toggle("hidden", S.current !== "dugu"),
          av.classList.toggle("hidden", S.current !== "dck"),
          aG.g.classList.toggle("hidden", S.current !== "gl18"),
          S.current === "dugu"
            ? ar.datDs(aa.rows)
            : S.current === "dck"
              ? aE.datDs(au.rows)
              : aG.datDs()),
        S.current === "dugu" ? as() : S.current === "dck" ? aF() : aG.ve());
    } else a3.mo && ((aI = ""), aG.dongChon(), a3.an(), a2.classList.contains("hidden") || C(a2));
  }
  (new MutationObserver(aJ).observe(a2, {
    attributes: !0,
    attributeFilter: ["class"],
    subtree: !0,
  }),
    aJ());
}
function yt(F, L, S) {
  let T = L.learn,
    a0 = S === "dck",
    a1 = S === "gl18";
  T.ask = Et;
  let a2 = s({ ten: "mkf-ln", an: !0 }),
    a3 = o(n("div", "mkf-che"), { x: 0, y: 0, w: 1280, h: 720 });
  (a2.append(a3),
    a1
      ? (v(a2, "ln-gl-nen", 385.25, 101.5, 461.5, 551.5), v(a2, "ln-gl-tieu", 491, 79, 250, 60))
      : v(a2, "ln-dg-nen", 409.25, 37, 461.5, 649));
  let a4 = o(
    n("div", "mkf-td"),
    a1 ? { x: 570, y: 93, w: 92, h: 41 } : { x: 594, y: 49, w: 92, h: 41 },
  );
  (a4.append(p("Lĩnh ngộ", "tieu-de")), a2.append(a4));
  let a5 = q(r(n("button", "mk-close"), 80, 80));
  ((a5.type = "button"),
    a5.setAttribute("aria-label", "Đóng"),
    o(a5, a1 ? { x: 811, y: 80 } : { x: 827, y: 35 }),
    a5.addEventListener("click", () => T.close()),
    a2.append(a5));
  let a6 = (ar, as, au, av = 125) => {
      let aw = H(a2, "mkf-vang", as, au, 394, av);
      aw.style.whiteSpace = "pre-line";
      for (let ax of ar.children) {
        let ay = n("span", ax.classList.contains("kf-red") ? "mkf-do" : "", ax.textContent);
        aw.append(ay);
      }
      return aw;
    },
    a7 = [...T.root.querySelectorAll(".kf-learn-note")],
    a8 = null,
    a9 = null,
    aa,
    ab = (ar) => {
      (v(a2, "ln-gl-dai", 408, ar - 1, 413, 50),
        v(a2, "ln-gl-thanh", 502.75, ar + 7.5, 230.5, 29.5));
      let as = o(n("div", "mkf-day mkf-i-ln-day"), { x: 525, y: ar + 18, w: 0, h: 8 });
      a2.append(as);
      let au = l(a2, "", "mkf-inter mkf-giua", 506, ar + 14, 224, 15);
      return (av, aw) => {
        let ax = aw > 0 ? Math.max(0, Math.min(av, aw)) / aw : 0;
        ((as.style.width = Math.round(185 * ax) + "px"),
          (au.textContent = Math.max(0, Math.min(av, aw)) + "/" + aw));
      };
    },
    ac = (ar) => {
      if (a1) return ab(ar);
      v(a2, "ln-thanh", 433, ar, 414, 23);
      let as = o(n("div", "mkf-day mkf-i-ln-day"), { x: 452, y: ar + 7, w: 0, h: 8 });
      a2.append(as);
      let au = l(a2, "", "mkf-inter mkf-giua", 433, ar + 3, 414, 15);
      return (av, aw) => {
        let ax = aw > 0 ? Math.max(0, Math.min(av, aw)) / aw : 0;
        ((as.style.width = Math.round(375 * ax) + "px"),
          (au.textContent = Math.max(0, Math.min(av, aw)) + "/" + aw));
      };
    };
  (a1
    ? (f({ chu: "Miêu tả chiêu thức", x: 419, y: 144, w: 394, vao: a2 }),
      (a8 = H(a2, "mkf-ngoc", 419, 176, 394, 50)),
      a6(a7[a7.length - 1], 419, 234, 75),
      f({ chu: "Chúc phúc lĩnh ngộ", x: 419, y: 311, w: 394, vao: a2 }),
      (aa = ac(338)))
    : a0
      ? (f({ chu: "Lĩnh ngộ điểm cơ duyên", x: 443, y: 99, w: 394, vao: a2 }),
        (a9 = ac(131)),
        a6(a7[0], 443, 159),
        f({ chu: "Chúc phúc lĩnh ngộ", x: 443, y: 289, w: 394, vao: a2 }),
        (aa = ac(321)),
        a6(a7[1], 443, 349))
      : (f({ chu: "Miêu tả chiêu thức", x: 443, y: 99, w: 394, vao: a2 }),
        (a8 = H(a2, "mkf-cam", 443, 131, 394, 125)),
        f({ chu: "Chúc phúc lĩnh ngộ", x: 443, y: 261, w: 394, vao: a2 }),
        (aa = ac(293)),
        a6(a7[a7.length - 1], 443, 321)),
    a1
      ? v(a2, "ln-gl-info", 407, 393, 418, 161)
      : a0
        ? v(a2, "dck-dk", 431, 444.25, 418, 134.5)
        : a2.append(o(n("div", "mkf-dk"), { x: 432, y: 406, w: 416, h: 172 })));
  let ad = a1 ? 412 : a0 ? 457 : 417,
    ae = l(a2, "", "mkf-vp-ten", a1 ? 396 : 429, ad, a1 ? 118 : 100, 45),
    af = j({ x: a1 ? 425 : 449, y: ad + 45, co: 60, vao: a2 });
  A(af.el, () =>
    T.view && T.view.itemId > 0
      ? { id: T.view.itemId, count: Math.max(T.view.itemHave || 0, 1) }
      : null,
  );
  let ag = l(a2, "", "mkf-inter mkf-giua mkf-trang", a1 ? 439.5 : 463, ad + 90, 31, 15),
    ah = a1
      ? ["ĐK ngộ", "Tiêu hao", "Thành công"]
      : a0
        ? ["Điều kiện ngộ", "Tiêu hao", "Thành công"]
        : ["Điều kiện ngộ", "Tiêu hao", "Thành công", "Chân khí tiêu hao"],
    ai = a1 ? 422.5 : a0 ? 458.5 : 418.5,
    aj = ah.map(
      (ar, as) => (
        l(a2, ar, "mkf-ngoc", a1 ? 506 : 530, ai + 40 * as, 125, 27),
        a1
          ? (a2.append(o(n("div", "mkf-o-dien"), { x: 589, y: 421 + 40 * as, w: 224, h: 30 })),
            l(a2, "", "mkf-slab-1", 599, ai + 40 * as + 1, 204, 25))
          : l(a2, "", "mkf-slab-1", 660, ai + 40 * as - 1, 185, 25)
      ),
    ),
    ak = g({
      kieu: "to",
      chu: "Bắt Đầu",
      x: a1 ? 408 : a0 ? 423 : 431,
      y: a1 ? 565 : 598,
      w: a0 ? 138 : 200,
      h: 65,
      khe: { x: 5 },
      vao: a2,
      onBam: () => T.startBtn.click(),
    }),
    al = g({
      kieu: "to",
      chu: "Tự động",
      x: a1 ? 626 : a0 ? 571 : 649,
      y: a1 ? 565 : 598,
      w: a0 ? 138 : 200,
      h: 65,
      khe: { x: 5 },
      vao: a2,
      onBam: () => T.autoBtn.click(),
    }),
    am = a0
      ? g({
          kieu: "to",
          chu: "Lĩnh ngộ",
          x: 719,
          y: 598,
          w: 138,
          h: 65,
          khe: { x: 5 },
          vao: a2,
          onBam: () => T.directBtn.click(),
        })
      : null,
    an = () => {
      (ak.datTat(T.startBtn.disabled),
        al.datChu(T.autoBtn.textContent),
        al.datTat(T.autoBtn.disabled),
        am && am.datTat(T.directBtn.disabled));
    },
    ao = () => {
      let ar = T.view;
      if (!ar) return;
      (a8 && (a8.textContent = ar.desc || ""),
        a9 && a9(ar.jiyuan || 0, ar.jiyuanMax || 0),
        aa(ar.lucky, ar.luckyMax),
        (ae.textContent = ar.itemName),
        af.datDo({ hinh: t(ar.itemIcon), tat: !ar.itemEnough, nhan: ar.itemName }),
        (ag.textContent = ar.itemHave > 0 ? String(ar.itemHave) : ""));
      let as = (au) => (au.length > 1 ? au[1] : { text: au[0].text.replace(/^[^:]*:\s*/, "") });
      if (
        ((a0 || a1 ? [0, 1, 2] : [0, 1, 3, 2]).forEach((au, av) => {
          let aw = as(ar.lines[au] || [{ text: "" }]);
          ((aj[av].textContent = aw.text), (aj[av].dataset.mau = aw.tone || ""));
        }),
        a1)
      ) {
        let au = /^(.*?)\s*Thành công:\s*(\S+)$/.exec((ar.lines[2] && ar.lines[2][0].text) || "");
        aj[2].textContent = au ? au[2] + "   ·   " + au[1] : aj[2].textContent;
      }
      an();
    },
    ap = () => {
      let ar = T.visible;
      (a2.classList.toggle("hidden", !ar), ar && (C(a2), ao()));
    };
  (O(T, "open", ap), O(T, "close", ap), O(T, "show", ao), (T.float = (ar) => i(ar)));
  let aq = new MutationObserver(an);
  for (let ar of [T.startBtn, T.autoBtn, T.directBtn])
    ar && aq.observe(ar, { attributes: !0, childList: !0, characterData: !0, subtree: !0 });
}
function Kt(D, E) {
  let F = !1;
  O(E, "askHidden", () => {
    let G = E.hiddenPanel;
    if (F || !G) return;
    F = !0;
    let K = s({ ten: "mkf-an-bang", an: !0 });
    (K.append(o(n("div", "mkf-che"), { x: 0, y: 0, w: 1280, h: 720 })),
      v(K, "an-than", 409.25, 111.25, 461.5, 526.5),
      v(K, "an-nen", 413, 90, 454, 546));
    let L = o(n("div", "mkf-td"), { x: 518.5, y: 100, w: 243, h: 41 });
    (L.append(p("Kích hoạt thuộc tính ẩn", "tieu-de")), K.append(L));
    let M = q(r(n("button", "mk-close"), 80, 80));
    ((M.type = "button"),
      M.setAttribute("aria-label", "Đóng"),
      o(M, { x: 827, y: 87 }),
      M.addEventListener("click", () => G.close()),
      K.append(M),
      f({ chu: u.answer.replace(/:\s*$/, ""), x: 443, y: 151, w: 394, vao: K }));
    let N = H(K, "mkf-xanh", 443, 183, 394, 75);
    v(K, "an-o", 432, 268, 416, 102);
    let R = [j({ x: 506, y: 289, vao: K }), j({ x: 714, y: 289, vao: K })];
    R.forEach((W, X) =>
      A(W.el, () => {
        let Y = G.faces[X];
        return Y && Y.good ? { id: Y.good.id, count: Math.max(Y.have, 1) } : null;
      }),
    );
    let S = [
      l(K, "", "mkf-inter mkf-giua mkf-trang", 520, 324, 31, 15),
      l(K, "", "mkf-inter mkf-giua mkf-trang", 728, 324, 31, 15),
    ];
    (H(K, "mkf-cam", 433, 392, 414, 125).append(
      n("span", "mkf-cam", u.cond),
      n("span", "mkf-xanh", u.gain),
    ),
      v(K, "an-ke", 433, 536.5, 414, 1),
      g({ kieu: "to", chu: u.active, x: 540, y: 547, vao: K, onBam: () => G.activeBtn.click() }));
    let T = () => {
        ((N.textContent = G.goodsText.textContent + "，" + u.canActive),
          G.faces.forEach((W, X) => {
            (R[X].datDo({
              hinh: W.good ? t(W.good.icon) : "",
              tat: W.have === 0,
              nhan: W.good ? W.good.name : "",
            }),
              (S[X].textContent = W.have > 0 ? String(W.have) : ""));
          }));
      },
      V = () => {
        let W = G.visible;
        (K.classList.toggle("hidden", !W), W && (C(K), T()));
      };
    (O(G, "open", V), O(G, "close", V), O(G, "setGoods", T), V());
  });
}
export { tn as dung, Zt as dungXem };
