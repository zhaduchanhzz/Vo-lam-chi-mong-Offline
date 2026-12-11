import {
  A as c,
  B as d,
  C as e,
  F as f,
  ea as g,
  p as h,
  q as i,
  t as j,
  u as k,
  z as l,
} from "./chunk-L26IDQ3S.js";
import { a as m, d as n, e as o } from "./chunk-L56EC6FA.js";
import { e as q, g as r } from "./chunk-G7CSBPVZ.js";
import "./chunk-7PIQG7SR.js";
import { a as t } from "./chunk-I3AV5POT.js";
import "./chunk-D2HUG73V.js";
import "./chunk-TP7LR553.js";
import "./chunk-RMEIXAO2.js";
import "./chunk-MJOOGOQ6.js";
import "./chunk-E7IVD3HZ.js";
import "./chunk-ZSJPWQZ5.js";
import "./chunk-5KNA3AGO.js";
import "./chunk-LTSCT4IL.js";
import "./chunk-JDZN5XQZ.js";
import "./chunk-QG56HPWB.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-465FAI4E.js";
import "./chunk-KBIIUWAQ.js";
import "./chunk-PZ4QCT6Y.js";
import { b as u } from "./chunk-53P25WNB.js";
import "./chunk-IHQ6HGSG.js";
import "./chunk-PYORAQIA.js";
import "./chunk-MBGQJ7I7.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import { s as v, t as x } from "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-5LYL4IQS.js";
import "./chunk-WOT6VMZA.js";
var F = 7,
  $ = [
    [0, 80],
    [80, 235],
    [315, 100],
    [415, 100],
    [515, 100],
    [615, 200],
  ];
function K(y, A, C, E, I, J) {
  let L = i(h("div", "mhs-i mhs-i-" + A), { x: C, y: E, w: I, h: J });
  return (y.append(L), L);
}
function R(y, A, C, I, J, L, M) {
  let N = i(h("div", "mhs-t " + (C || ""), A), { x: I, y: J, w: L, h: M });
  return (y.append(N), N);
}
function xn(y, A) {
  let B = Math.max(1, Math.ceil(y.length / F)),
    C = Math.min(Math.max(1, A), B);
  return { trang: C, tong: B, ds: y.slice((C - 1) * F, C * F) };
}
function vn(y) {
  return String(y || "")
    .trim()
    .split(/\s{2,}/);
}
function En(y) {
  let { bus: A } = y;
  (y.addStyle("css/m/hslk.css"), y.addStyle("css/xem-tran-tab.css"));
  let C = (a7) => a7,
    I = (a7) => a7,
    J = Promise.all([
      u("data/arena.json").then((a7) => {
        C = r(a7.text || {});
      }),
      u("data/hslk.json").then((a7) => {
        I = r(a7.text || {});
      }),
    ]),
    M = null,
    S = [],
    V = 1,
    W = 0,
    X = null;
  function a0() {
    let a7 = c({
        tieuDe: C("#征服"),
        x: 87,
        y: 34,
        w: 1105,
        h: 667,
        tieuDeW: 385,
        ten: "mhs-cp mhs-the-dai",
      }),
      a8 = a7.el,
      a9 = d({
        ds: [C("#跨服论剑天下第一"), C("#3V3跨服竞技场")],
        x: 107,
        y: 67,
        buoc: 201,
        chon: 0,
        vao: a8,
        onChon: (au) => {
          au === 1 && (a9.datChon(0), a7.an(), A.emit("arena:open"));
        },
      });
    (e({ x: 107, y: 115, w: 1065, h: 491, vao: a8 }), K(a8, "cp-nen", 116, 124, 1047, 473));
    let aa = i(h("div", "mk-abs"), { x: 130, y: 175, w: 200, h: 35 });
    ((aa.style.display = "flex"), (aa.style.justifyContent = "center"));
    let ab = h("img");
    ((ab.alt = ""),
      (ab.draggable = !1),
      (ab.src = x(v.SCENE, "ui.paihang.ph13")),
      (ab.style.width = "100%"),
      (ab.style.height = "100%"),
      aa.append(ab),
      a8.append(aa));
    let ac = new t(() => (y.game ? y.game.items : null)),
      ad = ac.nodes[0];
    (ad.classList.add("mhs-hinh"), a8.append(ad));
    let ae = i(h("div", "mhs-t mhs-giua mhs-vang-gt mhs-off hidden", C("#玩家不在线")), {
      x: 127,
      y: 300,
      w: 200,
    });
    (a8.append(ae),
      A.on("rank:player", (au) => {
        M && au.id === W && (ac.clear(), ae.classList.toggle("hidden", !!au.online));
      }),
      A.on("rank:equip", (au) => {
        M && au.id === W && ac.set(au);
      }));
    let af = i(h("div", "mhs-t mhs-slab mhs-ngoc"), { x: 127, y: 471, w: 200 });
    ((af.style.lineHeight = "24px"),
      a8.append(af),
      K(a8, "cp-dau", 347, 125, 815, 36),
      vn(C("KuafuLunjianCanvas#战场")).forEach((au, av) =>
        R(a8, au, "mhs-ngoc mhs-giua", 347 + $[av][0], 129.5, $[av][1]),
      ));
    let ag = i(h("div", "mk-abs"), { x: 347, y: 163, w: 815, h: 259 });
    a8.append(ag);
    let ah = (au, av, aw) => {
        let ax = j(k(i(h("button", "mhs-nut-vuong", au), { x: av, y: 432 }), 45, 39, { x: 8 }));
        return ((ax.type = "button"), ax.addEventListener("click", aw), a8.append(ax), ax);
      },
      ai = (au, av, aw, ax) => {
        let ay = k(i(h("button", "mhs-mui " + au), { x: av, y: 430, w: 21, h: 43.5 }), 21, 43.5, {
          x: 8,
        });
        return (
          (ay.type = "button"),
          ay.setAttribute("aria-label", ax),
          ay.addEventListener("click", aw),
          a8.append(ay),
          ay
        );
      },
      aj = ah(C("#首页"), 610, () => as(1)),
      ak = ai("trai", 663, () => as(V - 1), "Trang trước"),
      al = R(a8, "1/1", "mhs-so mhs-giua", 686, 441, 100),
      am = ai("phai", 792, () => as(V + 1), "Trang sau"),
      ao = ah(C("#尾页"), 821, () => as(Number.MAX_SAFE_INTEGER)),
      ap = R(a8, n, "mhs-slab mhs-xanh", 357, 486, 795);
    ap.style.textAlign = "justify";
    let aq = R(a8, "", "mhs-slab mhs-cam", 357, 561, 795);
    (R(a8, C("#等级级以上，每周一：分可参与跨服论剑活动"), "mhs-slab mhs-cam", 520, 80, 470),
      a8.append(
        m({ bus: A, kind: () => 2, onBam: () => A.emit("watch:open", { kind: 2 }), mobile: "hs" })
          .el,
      ),
      A.on("watch:list-open", () => a7.an()),
      f({
        chu: C("#跨服论剑规则查询"),
        x: 107,
        y: 616,
        w: 230,
        h: 65,
        vao: a8,
        onBam: () => A.emit("arena:rules"),
      }),
      f({
        chu: C("#声望商店购物"),
        x: 402,
        y: 616,
        w: 250,
        h: 65,
        khe: { x: 10 },
        vao: a8,
        onBam: () => A.emit("arena:hs-nut", "shop"),
      }),
      f({
        chu: C("#跨服包裹与收益取回"),
        x: 662,
        y: 616,
        w: 250,
        h: 65,
        khe: { x: 10 },
        vao: a8,
        onBam: () => A.emit("arena:hs-nut", "bag"),
      }),
      f({
        chu: C("#传入跨服论剑台").trim(),
        x: 922,
        y: 616,
        w: 250,
        h: 65,
        khe: { x: 10 },
        vao: a8,
        onBam: () => A.emit("arena:hs-nut", "lunjian"),
      }));
    let ar = (au) => {
      af.replaceChildren();
      let av = (ay, az) => {
          let aA = h("div");
          (aA.append(h("span", "", ay), h("span", "mhs-vang-gt", az)), af.append(aA));
        },
        aw = C("KuafuLunjianCanvas#所属区服角色名").split(/<br\s*\/?>/i);
      (ac.clear(),
        ae.classList.add("hidden"),
        au
          ? (A.emit("rank:player-request", { id: au.id }),
            av(C("#所属区服："), au.server),
            av(C("#角色名：") + "\x20", q(au.name)),
            av(C("#角色等级："), String(au.level)),
            av(C("#胜率："), au.rate))
          : aw.forEach((ay) => av(ay, "")));
      let ax = h("div", "mhs-xanh", C("#胜率每周一0:00准时清空"));
      af.append(ax);
    };
    function as(au) {
      let av = xn(S, au);
      ((V = av.trang),
        ag.replaceChildren(),
        av.ds.forEach((aw, ax) => {
          let ay = i(h("div", "mhs-dong" + (aw.id === W ? " is-chon" : "")), { y: ax * 37 });
          ((ay.dataset.vlTap = "1"),
            [
              String(aw.line),
              q(aw.name),
              aw.server,
              String(aw.level),
              aw.rate,
              String(aw.score),
            ].forEach((az, aA) => {
              let aB = i(h("span", aA === 1 ? "" : "mhs-so", az), { x: $[aA][0], w: $[aA][1] });
              (aB.classList.add(aA === 0 ? "mhs-ngoc" : "mhs-vang-gt"),
                aA !== 1 && ((aB.style.top = "6.5px"), (aB.style.height = "22px")),
                ay.append(aB));
            }),
            ay.addEventListener("click", () => {
              ((W = aw.id), ar(aw), as(V));
            }),
            ag.append(ay));
        }),
        (al.textContent = av.trang + "/" + av.tong),
        (aj.disabled = ak.disabled = av.trang <= 1),
        (am.disabled = ao.disabled = av.trang >= av.tong));
    }
    let at = () => {
      if ((aq.replaceChildren(), !X)) return;
      let au = X;
      aq.append(
        h("span", "", C("#您的上榜状态：")),
        h("span", au.onRank ? "mhs-xanh" : "mhs-do", C(au.onRank ? "#【已上榜】" : "#【未上榜】")),
        h("span", "", "    " + o),
        h("span", au.count > 0 ? "mhs-xanh" : "mhs-do", "[" + au.count + "]"),
      );
    };
    return (ar(null), as(1), { w: a7, veTrang: as, veInfo: ar, veTrangThai: at });
  }
  (A.on("arena:open-hoason", () => {
    (y.game && y.game.self === null) ||
      J.then(() => {
        (M || (M = a0()), M.w.hien(), A.emit("hslk:conquer"));
      });
  }),
    A.on("hslk:rank", (a7) => {
      ((S = (a7 && a7.rows) || []), (W = 0), M && (M.veInfo(null), M.veTrang(1)));
    }),
    A.on("hslk:my-rank", (a7) => {
      ((X = a7), M && M.veTrangThai());
    }));
  let a1 = null;
  A.on("arena:rules", () => {
    J.then(() => {
      (a1 ||
        ((a1 = c({
          tieuDe: I("#规则查询"),
          x: 132,
          y: 22,
          w: 1002,
          h: 698,
          tieuDeW: 289,
          ten: "mhs-qt",
        })),
        K(a1.el, "quy-tac", 141, -2, 1030, 714.5)),
        a1.mo ? a1.an() : a1.hien());
    });
  });
  let a2 = null;
  A.on("hslk:m-hoi", (a7) => {
    if ((a2 && (a2.huy(), (a2 = null)), !a7)) return;
    let a8 = a7.dong.length <= 1,
      a9 = () => {
        a2 && (a2.huy(), (a2 = null));
      },
      aa = a8
        ? c({
            tieuDe: "Nhắc nhở",
            x: 415,
            y: 241,
            w: 450,
            h: 266,
            tieuDeW: 300,
            ten: "mhs-anh mhs-nho-ngan",
            onDong: () => {
              (a9(), a7.onHuy && a7.onHuy());
            },
          })
        : c({
            tieuDe: "Nhắc nhở",
            x: 415,
            y: 102,
            w: 450,
            h: 547,
            tieuDeW: 268,
            ten: "mhs-anh mhs-nho-dai",
            onDong: () => {
              (a9(), a7.onHuy && a7.onHuy());
            },
          });
    ((aa.el.dataset.stack = "modal"),
      (aa.el.style.zIndex = "54"),
      aa.el.insertBefore(h("div", "mk-che"), aa.el.firstChild));
    let ab = i(
      h("div", "mhs-t mhs-giua mhs-boc"),
      a8 ? { x: 435, y: 332, w: 410 } : { x: 440, y: 150, w: 400 },
    );
    for (let ad of a7.dong) ab.append(h("div", "", ad || "\u00a0"));
    aa.el.append(ab);
    let ac = a8 ? 422 : 564;
    (f({
      chu: a7.dongY,
      x: 435,
      y: ac,
      khe: { x: 10 },
      vao: aa.el,
      onBam: () => {
        (a9(), a7.onDongY());
      },
    }),
      f({
        chu: a7.huy,
        x: 645,
        y: ac,
        khe: { x: 10 },
        vao: aa.el,
        onBam: () => {
          (a9(), a7.onHuy && a7.onHuy());
        },
      }),
      (a2 = aa),
      aa.hien());
  });
  let a3 = null;
  A.on("hslk:m-lines", (a7) => {
    if (!a7) {
      a3 && a3.w.an();
      return;
    }
    if (!a3) {
      let a8 = c({
          tieuDe: "Danh sách",
          x: 563,
          y: 67,
          w: 330,
          h: 597,
          tieuDeW: 235,
          dong: !1,
          ten: "mhs-anh mhs-ds",
        }),
        a9 = { chon: () => {} },
        aa = 0,
        ab = g({
          x: 575,
          y: 104,
          w: 306,
          h: 490,
          dongCao: 40,
          khe: 5,
          kieu: "tron",
          vao: a8.el,
          veDong: (ae, af, ag) => {
            let ah = h("div", "mhs-ds-dong");
            (ah.append(h("span", ae.lop, ae.chu)), ag.append(ah));
          },
          onChon: (ae) => {
            ((aa = ae.id), a8.an(), a9.chon(ae.id));
          },
        }),
        ac = f({
          chu: "",
          kieu: "nho",
          x: 575,
          y: 614,
          w: 138,
          h: 40,
          khe: { x: 30 },
          vao: a8.el,
          onBam: () => {
            (a8.an(), a9.chon(aa));
          },
        }),
        ad = f({
          chu: "",
          kieu: "nho",
          x: 743,
          y: 614,
          w: 138,
          h: 40,
          khe: { x: 30 },
          vao: a8.el,
          onBam: () => a8.an(),
        });
      a3 = {
        w: a8,
        dat(ae) {
          ((a9 = ae),
            ac.datChu(ae.vao),
            ad.datChu(ae.roi),
            ab.datDs(ae.ds),
            (aa = ae.ds.length > 0 ? ae.ds[0].id : 0),
            ab.datChon(ae.ds.length > 0 ? 0 : -1),
            ab.el
              .querySelectorAll(".mhs-ds-dong")
              .forEach((af, ag) => af.classList.toggle("is-chon", ag === 0)));
        },
      };
    }
    (a3.dat(a7), a3.w.hien());
  });
  let a4 = null,
    a5 = (a7) => {
      let a8 = String(a7).split("\x20"),
        a9 = Math.ceil(a8.length / 2);
      return a7.length <= 8 || a8.length < 3
        ? a7
        : a8.slice(0, a9).join("\x20") + "\x0a" + a8.slice(a9).join("\x20");
    };
  A.on("hslk:m-hud", (a7) => {
    if (!a7) {
      a4 && a4.el.classList.add("hidden");
      return;
    }
    if (!a4) {
      let a9 = l({ ten: "mhs-cb", full: !0, z: 38 });
      a9.dataset.stack = "none";
      let aa = i(h("button", "mhs-cb-the"), { x: 298, y: 85.5, w: 105.5, h: 48 });
      ((aa.type = "button"),
        aa.setAttribute("aria-label", "Thu gọn"),
        aa.addEventListener("click", () => {
          let af = a9.classList.toggle("is-gon");
          aa.setAttribute("aria-label", af ? "Mở" : "Thu gọn");
        }));
      let ab = i(h("div", "mhs-cb-hop"), { x: 101, y: 127, w: 300, h: 360 }),
        ac = i(h("div", "mhs-giau"), { x: 9, y: 12, w: 280 });
      (ab.append(ac), a9.append(ab, aa));
      let ad = [
          () => A.emit("arena:rules"),
          () => A.emit("arena:bag-open"),
          () => A.emit("arena:bag-open"),
        ],
        ae = [106, 204.3, 302.7].map((af, ag) =>
          f({
            chu: "",
            kieu: "nho",
            x: af,
            y: 441,
            w: 93.3,
            h: 40,
            khe: { x: 5 },
            vao: a9,
            onBam: ad[ag],
          }),
        );
      a4 = { el: a9, chuCb: ac, nuts: ae, hop: ab };
    }
    (a7.ve(a4.chuCb),
      a4.chuCb.querySelectorAll("br").forEach((af) => {
        let ag = af.previousSibling;
        ag && ag.nodeName === "BR" && af.remove();
      }),
      a7.nut.forEach((af, ag) => {
        let ah = a5(af);
        (a4.nuts[ag].datChu(ah), a4.nuts[ag].classList.toggle("mhs-2d", ah.includes("\x0a")));
      }),
      a4.el.classList.remove("hidden"));
    let a8 = a4.chuCb.offsetHeight;
    if (a8 > 0) {
      let af = Math.max(0, Math.ceil(a8 - 294));
      ((a4.hop.style.height = 360 + af + "px"),
        a4.nuts.forEach((ag) => {
          ag.style.top = 441 + af + "px";
        }));
    }
  });
  let a6 = () => {
    for (let a7 of [M && M.w, a1, a3 && a3.w]) a7 && a7.an();
    (a2 && (a2.huy(), (a2 = null)), a4 && a4.el.classList.add("hidden"));
  };
  (A.on("net:state", (a7) => {
    a7 && a7.state === "closed" && a6();
  }),
    A.on("kick", a6));
}
export { F as HS_DONG_TRANG, En as dung, vn as tachCot, xn as trangBxh };
