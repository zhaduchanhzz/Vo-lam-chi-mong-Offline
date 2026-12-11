import { a as c } from "./chunk-CFUF5SHC.js";
import "./chunk-TGBCKXVX.js";
import { c as d, d as e } from "./chunk-HDPJI22V.js";
import { c as g, d as h } from "./chunk-YPO2W6AR.js";
import {
  A as j,
  B as k,
  C as l,
  F as m,
  H as n,
  L as o,
  Q as p,
  ba as r,
  p as t,
  q as u,
  t as v,
  u as w,
} from "./chunk-L26IDQ3S.js";
import {
  A as B,
  B as C,
  C as D,
  E as I,
  a as M,
  p as N,
  u as O,
  v as P,
  w as Q,
  x as R,
  y as S,
  z as T,
} from "./chunk-BL6TMPPL.js";
import "./chunk-7TBP35M4.js";
import { b as V, c as X } from "./chunk-VN7XARSE.js";
import "./chunk-2VQ6R7QO.js";
import "./chunk-QOWQA7Q5.js";
import "./chunk-3OOPEHBK.js";
import "./chunk-CFPO2GHV.js";
import "./chunk-YEEUHTDB.js";
import "./chunk-TQ7FALG4.js";
import "./chunk-PTNL3QRW.js";
import "./chunk-XMENDNK5.js";
import "./chunk-ZGMMHQJC.js";
import "./chunk-YONW573M.js";
import "./chunk-LTSCT4IL.js";
import "./chunk-JDZN5XQZ.js";
import "./chunk-QG56HPWB.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-465FAI4E.js";
import "./chunk-KBIIUWAQ.js";
import { d as Y } from "./chunk-6R4OMS7L.js";
import "./chunk-5WUPSKXB.js";
import "./chunk-4R5XLBLK.js";
import "./chunk-7POM45SP.js";
import { a as a0 } from "./chunk-PZ4QCT6Y.js";
import { h as a1, i as a2 } from "./chunk-HROAJWRT.js";
import "./chunk-IHQ6HGSG.js";
import "./chunk-PYORAQIA.js";
import "./chunk-MBGQJ7I7.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import { x as a3 } from "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var Xn = 20303,
  E = [5, 10, 15, 20],
  jn = 32767,
  Dn = 5,
  Bn = (a4) =>
    a4 && a4.icon > 0 ? a3("/res/data/ico_jpg/icon_" + Math.floor(a4.icon) + ".jpg") : "";
function J(a4, a5, a6, a7, a8, a9, aa = 27) {
  let ab = u(t("div", "csm-t " + (a6 || ""), a5), { x: a7, y: a8, w: a9, h: aa });
  return (a4.append(ab), ab);
}
function L(a4) {
  let a5 = j({ hoaVan: !1, tieuDeW: 385, dong: !1, ...a4 });
  return (g(a5), a5);
}
function ee(a4) {
  let a5 = a4.game && a4.game.cishaM;
  if (!a5 || !a5.panels) return;
  (a4.addStyle("css/m/hanh-ly.css"),
    a4.addStyle("css/m/nguyen-bao.css"),
    a4.addStyle("css/m/cisha.css"));
  let { env: a6, on: a7 } = a5,
    a8 = {},
    a9 = 0,
    aa = [],
    ab = { rows: [], silver: 0, page: 1, perPage: E[E.length - 1], far: !1 },
    ac = null,
    ad = (aF) => !!a8[aF] && a8[aF].w.mo,
    ae = (aF) => m({ kieu: "vang", ...aF });
  function af(aF, aG, aH) {
    if (!a8[aF]) {
      let aI = aG.cuaSo({ onDong: () => !aG.silent && a7.sound(!1) });
      ((a8[aF] = { w: aI, silent: !!aG.silent }), aH(a8[aF], aI));
    }
    return a8[aF];
  }
  function ag(aF) {
    let aG = a8[aF],
      aH = aG.w.mo;
    (aG.w.hien(), !aH && !aG.silent && a7.sound(!0));
  }
  function ah(aF) {
    a8[aF] && a8[aF].w.dong();
  }
  function ai(aF) {
    return ad(aF)
      ? !1
      : aF === "order" || aF === "reward"
        ? a1()
          ? (a7.notice(M["暂无数据"]), !0)
          : !1
        : a2();
  }
  function aj(aF) {
    if (ai("order")) return;
    (af(
      "order",
      {
        cuaSo: (aG) =>
          L({ tieuDe: M["刺杀密令"], x: 300, y: 90, w: 680, h: 520, ten: "csm csm-order", ...aG }),
      },
      (aG, aH) => {
        l({ x: 320, y: 160, w: 640, h: 100, vao: aH.el });
        let aI = u(t("div", "csm-t csm-xanh"), { x: 340, y: 168, w: 600, h: 84 });
        (aI.append(
          t("div", "csm-lead", M["别说大姐不帮你，要看你敢不敢去！"]),
          t("div", "csm-lead", M["拿人钱财替人消灾，你帮我杀了..."]),
        ),
          aH.them(aI),
          l({ x: 320, y: 272, w: 640, h: 200, vao: aH.el }),
          (aG.body = u(t("div", "csm-order-body"), { x: 340, y: 280, w: 600, h: 184 })),
          aH.them(aG.body));
        let aJ = ae({
          kieu: "vang",
          chu: M["五元宝刷新目标"],
          x: 330,
          y: 495,
          w: 300,
          vao: aH.el,
          onBam: () => a7.refreshTarget(),
        });
        (a0(aJ, M["玩家消耗5元宝可以刷新刺杀信息。"]),
          m({
            kieu: "to",
            chu: M["退出"],
            x: 830,
            y: 495,
            w: 120,
            vao: aH.el,
            onBam: () => aH.dong(),
          }),
          m({
            kieu: "to",
            chu: N.CANCEL,
            x: 645,
            y: 495,
            w: 170,
            vao: aH.el,
            onBam: () => a7.cancelTask(),
          }));
      },
    ).body.replaceChildren(
      ...O(aF).map((aG) => {
        let aH = t("div", "csm-dong");
        return (
          aH.append(t("span", "csm-nhan", aG.label), t("span", "csm-tri", aG.value.trim())),
          aH
        );
      }),
    ),
      ag("order"));
  }
  function ak(aF, aG = null, aH = !1) {
    let aI = aH ? "explainGT" : "explain",
      aJ = af(
        aI,
        {
          silent: !0,
          cuaSo: (aL) =>
            L({
              tieuDe: M["刺杀说明"],
              x: 240,
              y: 40,
              w: 800,
              h: 640,
              ten: aH ? "csm csm-explain-gt" : "csm csm-explain",
              dong: !0,
              ...aL,
            }),
        },
        (aL, aM) => {
          (aH && aM.el.insertBefore(t("div", "mk-che"), aM.el.firstChild),
            l({ x: 260, y: 100, w: 760, h: 410, vao: aM.el }),
            (aL.cuon = c({ x: 275, y: 110, w: 730, h: 390, thanh: !0 })),
            aM.them(aL.cuon.el),
            (aL.accept = m({
              kieu: "vang",
              chu: M["领取任务"],
              x: 540,
              y: 530,
              w: 200,
              vao: aM.el,
              onBam: () => al(aM),
            })));
        },
      );
    aJ.accept.classList.toggle("hidden", !aF);
    let aK = aJ.cuon.noi;
    (aK.replaceChildren(...R().map((aL) => t("div", "csm-dan", aL.trim()))),
      aG && aK.append(...aG.clues.map((aL) => t("div", "csm-tin", P(aL.kind, aL.text)))),
      ag(aI),
      aJ.cuon.capNhat(!0));
  }
  function al(aF) {
    if (a6.sceneId() === Xn) {
      a7.notice(S);
      return;
    }
    (aF.dong(), ah("intro"), a7.goNpc());
  }
  function am(aF, aG) {
    let aH = af(
      "intro",
      {
        cuaSo: (aI) =>
          L({
            tieuDe: M["刺杀说明"],
            x: 240,
            y: 40,
            w: 800,
            h: 640,
            ten: "csm csm-intro",
            dong: !0,
            ...aI,
          }),
      },
      (aI, aJ) => {
        (l({ x: 260, y: 100, w: 760, h: 410, vao: aJ.el }),
          (aI.cuon = c({ x: 275, y: 110, w: 730, h: 390, thanh: !0 })),
          aJ.them(aI.cuon.el),
          ae({ chu: M["领取任务"], x: 300, y: 530, w: 200, vao: aJ.el, onBam: () => al(aJ) }),
          m({
            kieu: "to",
            chu: M["地下钱庄"],
            x: 540,
            y: 530,
            w: 200,
            vao: aJ.el,
            onBam: () => a7.openBank(),
          }),
          m({
            kieu: "to",
            chu: D.GUIDE,
            x: 780,
            y: 530,
            w: 200,
            vao: aJ.el,
            onBam: () => ak(!0, null, !0),
          }));
      },
    );
    ((ac = { intro: aF, st: aG }),
      a6.askDefs([aF.silverItem]),
      ao(),
      ag("intro"),
      aH.cuon.capNhat(!0));
  }
  function ao() {
    let aF = a8.intro;
    if (!aF || !ac) return;
    let aG = I(ac.intro, ac.st),
      aH = (aL, aM) => t("div", "csm-dan" + (aL ? "\x20" + aL : ""), aM),
      aI = a6.itemDef(aG.prize.item),
      aJ = t("div", "csm-intro-thuong"),
      aK = r({
        x: 0,
        y: 0,
        hinh: Bn(aI),
        so: aG.prize.count,
        hienMot: !0,
        nhan: aI ? aI.name : String(aG.prize.item),
        khe: 30,
      });
    (Y(aK.el, () => ({ id: aG.prize.item, count: aG.prize.count })),
      aJ.append(aK.el, ...aG.prizeLines.map((aL) => aH("", aL))),
      aF.cuon.noi.replaceChildren(
        aH("csm-xanh", aG.lead),
        aH("csm-vang", D.COND),
        ...aG.cond.map((aL) => aH("", aL)),
        ...(aG.noLeft ? [aH("csm-do", aG.noLeft)] : []),
        aH("csm-vang", D.PLACE),
        aH("", aG.where),
        aH("csm-vang", D.PRIZE),
        aJ,
      ),
      aF.cuon.capNhat(!0));
  }
  function ap() {
    return ad("intro") ? (ah("intro"), !0) : !1;
  }
  function aq(aF, aG = null) {
    return ad("explain") ? (ah("explain"), !1) : (ak(aF, aG), !0);
  }
  function ar(aF) {
    if (ai("reward")) return;
    let aG = af(
      "reward",
      {
        cuaSo: (aH) =>
          L({
            tieuDe: M["刺杀成功"],
            x: 320,
            y: 120,
            w: 640,
            h: 420,
            ten: "csm csm-reward",
            ...aH,
          }),
      },
      (aH, aI) => {
        (l({ x: 340, y: 190, w: 600, h: 230, vao: aI.el }),
          (aH.text = J(aI.el, "", "csm-trang", 360, 205, 560, 100)),
          J(aI.el, M["碎银子：可以在地下钱庄兑换相应数额的金票"], "csm-vang", 360, 330, 560, 60),
          ae({
            chu: M["确定领取"],
            x: 540,
            y: 445,
            w: 200,
            vao: aI.el,
            onBam: () => {
              (aI.dong(), a7.claim());
            },
          }));
      },
    );
    ((aG.text.textContent = Q(aF)), ag("reward"));
  }
  function as(aF) {
    if (aF.length > 0 && ai("avenge")) return;
    let aG = af(
      "avenge",
      {
        cuaSo: (aH) =>
          L({
            tieuDe: M["复仇成功"],
            x: 290,
            y: 100,
            w: 700,
            h: 520,
            ten: "csm csm-avenge",
            ...aH,
          }),
      },
      (aH, aI) => {
        (l({ x: 310, y: 170, w: 660, h: 90, vao: aI.el }),
          J(
            aI.el,
            M["手刃仇人，复仇成功的玩家，可以在以下道具中任选一样，作为你的奖励。"],
            "csm-xanh",
            330,
            178,
            620,
            74,
          ),
          l({ x: 310, y: 272, w: 660, h: 160, vao: aI.el }),
          (aH.grid = u(t("div", "csm-grid"), { x: 330, y: 282, w: 620, h: 140 })),
          aI.them(aH.grid),
          ae({
            chu: M["领取"],
            x: 380,
            y: 455,
            w: 200,
            vao: aI.el,
            onBam: () => {
              if (a9 !== 0) {
                let aK = a9;
                (aI.dong(), a7.avenge(aK));
              }
            },
          }));
        let aJ = m({
          kieu: "to",
          chu: M["1元宝刷新"],
          x: 620,
          y: 455,
          w: 280,
          vao: aI.el,
          onBam: () => a7.refreshAvenge(),
        });
        a0(aJ, M["点击后元宝刷新后，将扣除元宝，同时刷新复仇奖励"]);
      },
    );
    if (aF.length === 0) {
      aG.w.dong();
      return;
    }
    ((a9 = aF[0].id), (aa = aF), a6.askDefs(aF.map((aH) => aH.item)), at(), ag("avenge"));
  }
  function at() {
    let aF = a8.avenge;
    if (!aF || aa.length === 0) return;
    let aG = aa.map((aH, aI) => {
      let aJ = a6.itemDef(aH.item),
        aK = r({
          x: (aI % Dn) * 124,
          y: Math.floor(aI / Dn) * 70,
          hinh: Bn(aJ),
          so: aH.count,
          hienMot: !0,
          nhan: aJ ? aJ.name : String(aH.item),
          chon: aH.id === a9,
          khe: 30,
          onBam: () => {
            ((a9 = aH.id), aG.forEach((aL, aM) => aL.datChon(aa[aM].id === a9)));
          },
        });
      return (
        (aK.el.dataset.row = String(aH.id)),
        Y(aK.el, () => ({ id: aH.item, count: aH.count })),
        aK
      );
    });
    aF.grid.replaceChildren(...aG.map((aH) => aH.el));
  }
  function au() {
    (ad("intro") && ao(), ad("bank") && aA(), ad("avenge") && at());
  }
  let av = h(),
    aw = null;
  function ax(aF) {
    if (ai("bank")) return;
    let aG = !ad("bank"),
      aH = af("bank", { cuaSo: () => null }, (aI) => ay(aI));
    return (
      (ab.rows = aF.rows),
      (ab.silver = aF.silver),
      (ab.far = !!aF.far),
      a6.askDefs(aF.rows.map((aI) => aI.item)),
      aG && (ab.perPage = E[E.length - 1]),
      (ab.page = 1),
      ag("bank"),
      aA(),
      aw && aw.row && ((aw.silver = aF.silver), aw.refresh()),
      aH
    );
  }
  function ay(aF) {
    let { w: aG, ds: aH } = d({
      tieuDe: M["地下钱庄"],
      ten: "csm csm-bank",
      onDong: () => {
        (a7.sound(!1), aB(), aH.datDs([]));
      },
      veDong: az,
    });
    ((aF.w = aG),
      (aF.ds = aH),
      k({ ds: [M["常用类"]], x: 119, y: 72, vao: aG.el, chon: 0, onChon: () => {} }),
      aG.them(
        u(t("div", "mnb-ghi", M["兑换的物品有时间期限，请注意尽早使用。"]), {
          x: 240,
          y: 587,
          w: 800,
          h: 27,
        }),
      ));
    let aI = t("div", "mnb-trang");
    (aG.them(aI),
      aI.append(u(t("div", "mhl-nhan-tien", M["每页显示"]), { x: 109, y: 639.5, w: 80, h: 27 })));
    let aJ = u(t("button", "mnb-moi"), { x: 194, y: 638, w: 90, h: 30 });
    ((aJ.type = "button"),
      aJ.setAttribute("aria-label", M["每页显示"]),
      (aF.moiSo = t("span", "", "")),
      aJ.append(aF.moiSo, t("i", "mnb-xo")),
      w(aJ, 90, 30),
      v(aJ),
      aJ.addEventListener("click", () =>
        p({
          neo: aJ,
          w: 90,
          chon: E.indexOf(ab.perPage),
          ds: E.map((aL) => ({
            chu: String(aL),
            onBam: () => {
              ((ab.perPage = aL), (ab.page = 1), aA());
            },
          })),
        }),
      ),
      aI.append(aJ));
    let aK = (aL, aM, aN, aO) => {
      let aP = u(t("button", "mhl-mui " + aL), { x: aM, y: 634, w: 17.5, h: 35 });
      return (
        (aP.type = "button"),
        aP.setAttribute("aria-label", aO),
        w(aP, 17.5, 35, { x: 15 }),
        aP.addEventListener("click", () => {
          ((ab.page += aN), aA());
        }),
        aI.append(aP),
        aP
      );
    };
    ((aF.truoc = aK("mhl-mui-trai", 568, -1, M["上页"])),
      (aF.sau = aK("mhl-mui-phai", 695.5, 1, M["下页"])),
      (aF.soTrang = u(t("div", "mhl-trang-o"), { x: 600.5, y: 636.5, w: 80, h: 30 })),
      aI.append(aF.soTrang));
  }
  function az(aF, aG, aH) {
    aF.forEach((aI, aJ) => {
      let aK = e({
        j: aJ,
        id: aI.id,
        ten: T(aI, a6.itemDef(aI.item)),
        iconBig: (a6.itemDef(aI.item) || {}).iconBig || 0,
        tip: () => B(aI),
        gioiHan: null,
        gia: aI.silver,
        tien: 0,
        chuMua: M["兑换"],
        tat: !1,
        vang: !1,
        onMua: () => (ab.far ? a7.notice(C) : aC(aI)),
      });
      ((aK.querySelector(".mnb-gia-nhan").textContent = M["需要碎银子："]),
        (aK.querySelector(".mnb-xu").style.display = "none"),
        aH.append(aK));
    });
  }
  function aA() {
    let aF = a8.bank;
    if (!aF || !aF.w.mo) return;
    let aG = V(ab.rows, ab.page, ab.perPage);
    ((ab.page = aG.page), (aF.soTrang.textContent = aG.page + "/" + aG.total));
    let aH = X(aG.page, aG.total);
    ((aF.truoc.disabled = !aH.prev),
      (aF.sau.disabled = !aH.next),
      (aF.moiSo.textContent = String(ab.perPage)));
    let aI = [];
    for (let aJ = 0; aJ < aG.rows.length; aJ += 3) aI.push(aG.rows.slice(aJ, aJ + 3));
    aF.ds.datDs(aI);
  }
  function aB() {
    (aw && ((aw.row = null), (aw = null)), av.dongHop());
  }
  function aC(aF) {
    let aG = av.cuaSoHoi({
      tieuDe: M["物品兑换"],
      x: 413,
      y: 150,
      w: 454,
      h: 391,
      tieuDeW: 268,
      ten: "mtk-mua csm-mua",
      onDong: () => {
        aw = null;
      },
    });
    g(aG);
    let aH = { row: aF, silver: ab.silver, refresh: () => {} };
    ((aw = aH), l({ x: 432, y: 200, w: 416, h: 141, vao: aG.el }));
    let aI = a6.itemDef(aF.item),
      aJ = r({
        x: 443,
        y: 211,
        hinh:
          aI && aI.iconBig > 0 ? a3("/res/data/ico_big/ico" + Math.floor(aI.iconBig) + ".png") : "",
        nhan: T(aF, aI),
        vao: aG.el,
      });
    Y(aJ.el, () => B(aH.row));
    let aK = (aQ, aR, aS, aT, aU = "") => {
      let aV = u(t("div", "mtk-mua-chu " + aU, aQ), { x: aR + 323, y: aS + -41, w: aT, h: 27 });
      return (aG.them(aV), aV);
    };
    (n({ x: 513, y: 211, w: 324, h: 30, chu: T(aF, aI), vao: aG.el }),
      aK(M["需要碎银子："], 190, 293.5, 100),
      n({ x: 613, y: 251, w: 224, h: 30, chu: aF.silver, vao: aG.el }),
      aK(M["兑换数量："], 110, 338, 175));
    let aL = o({
      x: 613,
      y: 291,
      w: 114,
      khe: 10,
      min: 0,
      max: 999999,
      giaTri: 1,
      vao: aG.el,
      onDoi: () => aH.refresh(),
    });
    aK(M["您的碎银子："], 110, 402, 175);
    let aM = n({ x: 613, y: 355, w: 224, h: 30, chu: aH.silver, vao: aG.el }),
      aN = aK("", 110, 447, 414, "mtk-giua"),
      aO = aK(M["您的碎银子不足"], 110, 470, 414, "mtk-giua mtk-do"),
      aP = m({
        kieu: "to",
        chu: M["兑换"],
        x: 540,
        y: 456,
        w: 200,
        vao: aG.el,
        onBam: () => {
          let aQ = aH.row;
          if (!aQ) return;
          let aR = Math.min(aL.giaTri, jn);
          (aB(), a7.exchange(aQ.id, aR));
        },
      });
    ((aH.refresh = () => {
      if (!aH.row) return;
      let aQ = aH.row.silver * aL.giaTri;
      ((aN.textContent = M["总共需花费："] + "\x20" + aQ), aM.datChu(aH.silver));
      let aR = aQ > aH.silver;
      (aO.classList.toggle("hidden", !aR), aP.datTat(aR));
    }),
      aH.refresh(),
      aG.hien());
  }
  function aD(aF) {
    ah(aF);
  }
  function aE() {
    for (let aF of Object.keys(a8)) ah(aF);
    aB();
  }
  Object.assign(a5.panels, {
    showOrder: aj,
    showExplain: ak,
    toggleExplain: aq,
    showReward: ar,
    showAvenge: as,
    renderAvenge: at,
    onDefs: au,
    showBank: ax,
    isOpen: ad,
    close: aD,
    closeAll: aE,
    showIntro: am,
    closeIntroIfOpen: ap,
  });
}
export { ee as dung };
