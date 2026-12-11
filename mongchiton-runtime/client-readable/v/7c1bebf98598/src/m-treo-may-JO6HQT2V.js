import {
  A as d,
  B as g,
  D as h,
  F as i,
  G as j,
  K as l,
  ea as m,
  p as n,
  r as o,
  t as p,
} from "./chunk-L26IDQ3S.js";
import { a as q, b as r, c as t, g as u, i as v } from "./chunk-HX3BBBZL.js";
import { a as w } from "./chunk-MVYY4DDK.js";
import { V as x } from "./chunk-MBGQJ7I7.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import { g as y } from "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var E = "AutoFightPanel#",
  Nt = [
    ["isAutoUseWuShenLinTi", "武神临体"],
    ["isAutoUseGeKongDuQi", "隔空渡气"],
    ["isAutoUseFuQiShouHu", "夫妻守护"],
    ["isAutoUseZhanYiJiAng", "战意激昂"],
    ["isAutoUsePuDuCiHang", "普渡慈航"],
    ["isAutoUsePoXueKuangSha", "破血狂杀"],
    ["isAutoUseNingXueLiHun", "凝血离魂"],
  ],
  Ht = (z) => z === 1 || z === !0,
  M = (z) => {
    try {
      return y(globalThis.localStorage).getItem("vlcm_" + z) === "1";
    } catch {
      return !1;
    }
  },
  Ut = (z, A) => {
    try {
      y(globalThis.localStorage).setItem("vlcm_" + z, A ? "1" : "0");
    } catch {}
  },
  s = (z, A, B) => {
    let C = n("div", z, B);
    return (A.append(C), C);
  },
  f = (z, A, B) => s("mtm-t " + (B || ""), z, A);
function Jt(z) {
  (z.addStyle("css/m/treo-may.css"),
    z.bus.on("auto:m", (A) => {
      A.panel || (A.panel = It(z, A.handlers));
    }));
}
function It(z, D) {
  let H = z.bus,
    I = {},
    N = [],
    Q = [],
    Y = null,
    a0 = null,
    a1 = [],
    a2 = () => a1.forEach((aG) => aG()),
    a3 = (aG, aH) => s("mtm-hang" + (aH ? "\x20" + aH : ""), aG);
  function a4(aG, aH, aI, aJ = {}) {
    let aK = j({
        chu: "",
        vao: aG,
        onDoi: (aM) => {
          aJ.onDoi ? aJ.onDoi(aM) : (I[aI] = aM ? 1 : 0);
        },
      }),
      aL = aK.el.querySelector(".mk-tick-chu");
    for (let aM of [].concat(aH)) aL.append(typeof aM == "string" ? aM : n("span", "mtm-g", aM.g));
    return (a1.push(() => aK.datBat(Ht(I[aI]))), aK);
  }
  function a5(aG, aH, aI) {
    let aJ = l({
      w: 110,
      h: 80,
      toiDa: 4,
      giaTri: "0",
      vao: aG,
      onDoi: (aK) => {
        let aL = u(aK, aI);
        (aL !== aK && aJ.datGiaTri(aL), (I[aH] = parseInt(aL, 10) || 0));
      },
    });
    return (
      aJ.el.classList.add("is-giua", "mtm-so"),
      (aJ.input.inputMode = "numeric"),
      a1.push(() => aJ.datGiaTri(String(I[aH] || 0))),
      aJ
    );
  }
  function a6(aG, aH) {
    let aI = 0,
      aJ = 0;
    for (let aK = aG; aK && aK !== aH; aK = aK.offsetParent)
      ((aI += aK.offsetLeft), (aJ += aK.offsetTop));
    return { x: aI, y: aJ };
  }
  function a7(aG, aH, aI) {
    let aJ = n("button", "mk-dien mtm-tha" + (aI.giua ? " is-giua" : ""));
    ((aJ.type = "button"), (aJ.dataset.vlTap = "1"));
    let aK = n("span", "mtm-tha-chu");
    aJ.append(aK, n("i", "mtm-tha-mui"));
    let aL = () => {
      let aM = aI.ds().find((aN) => aN.value === aI.lay());
      aK.textContent = aM ? aM.show : aI.trong || "";
    };
    return (
      aJ.addEventListener("click", () => {
        let aM = aI.ds();
        if (aM.length === 0) return;
        let aN = a6(aJ, aG.el),
          aO = Math.max(aJ.offsetWidth, 300),
          aP = Math.min(aM.length, 5),
          aQ = aP * 80 + 16,
          aR = aN.y + aJ.offsetHeight + 2;
        aR + aQ > 712 && (aR = Math.max(8, aN.y - aQ - 2));
        let aS = n("div", "mtm-che"),
          aT = h({ x: aN.x + aJ.offsetWidth - aO, y: aR, w: aO, h: aQ, kieu: "toi" });
        aT.classList.add("mtm-menu");
        let aU = () => {
          (aS.remove(), aT.remove());
        };
        aS.addEventListener("click", aU);
        let aV = aM.findIndex((aX) => aX.value === aI.lay());
        aG.el.append(aS, aT);
        let aW = m({
          x: 8,
          y: 8,
          w: aO - 16,
          h: aP * 80,
          dongCao: 80,
          ds: aM,
          chon: aV,
          vao: aT,
          veDong: (aX, aY, aZ) => {
            aZ.textContent = aX.show;
          },
          onChon: (aX) => {
            (aI.dat(aX.value), aL(), aU());
          },
        });
        (aW.datDs(aM), aW.datChon(aV), aV >= 0 && aW.cuonToi(aV));
      }),
      aH.append(aJ),
      a1.push(aL),
      { ve: aL }
    );
  }
  function a8(aG, aH, aI) {
    let aJ = d({
      tieuDe: aG,
      x: 560,
      y: 26,
      w: 680,
      h: 688,
      tieuDeW: 385,
      ten: "mtm mbq-nua mk-full " + aH,
      onDong: aI,
    });
    return ((aJ.noi = s("mbq-noi", aJ.cs)), aJ);
  }
  function a9(aG) {
    let aH = s("mk-ds mk-bang mtm-cuon", aG),
      aI = s("mtm-cuon-view", aH),
      aJ = s("mtm-cot", aI),
      aK = new x({ parent: aH, viewport: aI, content: aJ, x: 0, y: 0, height: 300 });
    return { cot: aJ, el: aH, cap: () => aK.update(aJ.offsetHeight, !0) };
  }
  let aa = a8(w["智能托管打怪设置"], "mtm-chinh", () => aE()),
    ab = g({
      ds: ["Bế quan", "Treo máy"],
      x: 0,
      y: 0,
      buoc: 190,
      vao: s("mbq-hang-the", aa.noi),
      chon: 1,
      onChon: (aG) => {
        (ab.datChon(1), aG === 0 && (aa.an(), aE(), H.emit("biguan:open")));
      },
    }),
    ac = s("mtm-than", aa.noi),
    ad = s("mtm-ray", ac),
    ae = s("mtm-trang", ac),
    af = [a9(ae), a9(ae), a9(ae)],
    [ag, ah, ai] = af.map((aG) => aG.cot),
    aj = [],
    ak = 0,
    al = (aG) => s("mtm-ray-dau", ad, aG),
    am = (aG, aH) => {
      let aI = p(n("button", "mk-kd-the mtm-the"));
      ((aI.type = "button"),
        (aI.dataset.vlTap = "1"),
        aI.append(o(aG, "the-trai")),
        aI.addEventListener("click", () => ao(aH)),
        ad.append(aI),
        aj.push(aI));
    };
  (al("Tự đánh"), am("Cơ bản", 0), am("Mở rộng", 1), al("Khác"), am("Nhiệm vụ & hoạt động", 2));
  let an = null;
  function ao(aG) {
    ((ak = aG),
      aj.forEach((aH, aI) => {
        (aH.classList.toggle("is-chon", aI === aG),
          (aH.firstChild.className = "mk-chu mk-chu--the-trai" + (aI === aG ? "-chon" : "")));
      }),
      af.forEach((aH, aI) => aH.el.classList.toggle("hidden", aI !== aG)),
      af[aG].cap(),
      an && an.classList.toggle("hidden", aG === 2));
  }
  s("mtm-muc", ag, "Tấn công dùng");
  let ap = a3(ag);
  (f(ap, "Nhân vật"),
    a7(aa, ap, {
      ds: () => N,
      lay: () => Y,
      dat: (aG) => {
        Y = aG;
      },
    }),
    (ap = a3(ag)),
    f(ap, "Thú cưỡi"),
    a7(aa, ap, {
      ds: () => Q,
      lay: () => a0,
      dat: (aG) => {
        a0 = aG;
      },
    }),
    (ap = a3(ag)),
    f(ap, "Phạm vi đánh", "mtm-ngoc mtm-gian"),
    a5(ap, "afkRangeCount", r),
    f(ap, "ô", "mtm-ngoc mtm-don-vi"),
    (ap = a3(ag)),
    f(ap, "Thời gian đánh", "mtm-ngoc mtm-gian"),
    a5(ap, "afkTime", t),
    f(ap, "phút", "mtm-ngoc mtm-don-vi"),
    a4(ag, w[E + "自动战斗结束后"], "isAfkOverComeback"),
    a4(ag, w[E + "自动战斗时"], "isHideBoss"),
    a4(ag, w[E + "人物死亡后"], "isAutoUseFlower"),
    a4(ag, w[E + "装备耐久为零时自动使用打磨石修理"], "isAutoUseDaMoShi"),
    s("mtm-muc", ag, "Võ công hỗ trợ"));
  let aq = s("mtm-luoi", ag);
  (Nt.forEach(([aG, aH]) => a4(aq, w[aH], aG)),
    a4(ag, "Dùng tất cả võ công hỗ trợ", "isAutoUseAllSKill", {
      onDoi: (aG) => {
        I.isAutoUseAllSKill = aG ? 1 : 0;
        for (let [aH] of Nt) I[aH] = aG ? 1 : 0;
        a2();
      },
    }));
  let ar = (aG, aH) => {
      let aI = a3(ah);
      (f(aI, aG, "mtm-gian mtm-xuong"),
        i({ chu: "Thiết lập", kieu: "to", w: 180, h: 80, vao: aI, onBam: aH }).classList.add(
          "mtm-tl",
        ));
    },
    as = aD("Tự dùng vật phẩm hỗ trợ");
  ([
    ["isSupplyHP", "hpCount", "hpType", "Sinh lực"],
    ["isSupplyMP", "mpCount", "mpType", "Nội lực"],
    ["isSupplySP", "spCount", "spType", "Thể lực"],
  ].forEach(([aG, aH, aI, aJ]) => {
    let aK = a3(as.cot);
    (a4(aK, aJ + " thấp hơn", aG).el.classList.add("mtm-gian"),
      a5(aK, aH, q),
      f(aK, "%", "mtm-don-vi"));
    let aL = a3(as.cot, "mtm-thut");
    (f(aL, "tự động dùng thuốc", "mtm-gian"),
      a7(as, aL, {
        giua: !0,
        ds: () => [
          { value: 1, show: w["从小到大"] },
          { value: 2, show: w["从大到小"] },
        ],
        lay: () => ([1, 2].includes(I[aI]) ? I[aI] : null),
        dat: (aM) => {
          I[aI] = aM;
        },
      }));
  }),
    s("mtm-vach", as.cot),
    a4(as.cot, ["Tự dùng ", { g: "[Kinh Nghiệm Đơn]" }, " x2 cho nhân vật"], "isAutoUseCharExp"),
    a4(as.cot, ["Tự dùng ", { g: "[Chân Khí Đơn]" }, " x2 cho nhân vật"], "isAutoUseCharZhenqi"),
    a4(as.cot, ["Tự dùng ", { g: "[Kinh Nghiệm Đơn]" }, " x2 cho thú cưỡi"], "isAutoUseMountExp"));
  let au = aD("Tự nhặt đồ");
  a4(au.cot, "Nhặt trang bị", "isAutoPickUpEquip");
  let av = (aG, aH) => {
    let aI = a3(au.cot);
    (f(aI, aG, "mtm-gian"), a7(au, aI, { giua: !0, ...aH }));
  };
  (av("Cấp trang bị", {
    ds: () =>
      v().map((aG) => ({ value: aG, show: aG === 0 ? w["全部等级"] : aG + w[E + "级以上"] })),
    lay: () => I.equipLevel,
    dat: (aG) => {
      I.equipLevel = aG;
    },
  }),
    av("Môn phái", {
      ds: () =>
        [w["全门派"], w["少林派"], w["全真教"], w["古墓派"], w["桃花岛"]].map((aG, aH) => ({
          value: aH,
          show: aG,
        })),
      lay: () => I.equipMenpai,
      dat: (aG) => {
        I.equipMenpai = aG;
      },
    }),
    av("Phẩm chất tối thiểu", {
      ds: () =>
        [w["全部品质"], w["白品以上"], w["蓝品以上"], w["绿品以上"], w["紫品以上"]].map(
          (aG, aH) => ({ value: aH, show: aG }),
        ),
      lay: () => I.equipPinZhi,
      dat: (aG) => {
        I.equipPinZhi = aG;
      },
    }),
    s("mtm-vach", au.cot));
  let aw = s("mtm-luoi", au.cot);
  [
    [w["拾取任务品"], "isAutoPickUpTask"],
    [w["拾取材料"], "isAutoPickUpCaiLiao"],
    [w["拾取药品"], "isAutoPickUpDrug"],
    [w["拾取其他"], "isAutoPickUpOther"],
    [w["拾取铜币"], "isAutoPickUpMoney"],
  ].forEach(([aG, aH]) => a4(aw, aG, aH));
  let ax = aD("Thiết lập thao tác"),
    ay = j({
      chu: "Tự động khinh công",
      vao: ax.cot,
      bat: M("autoJumpDodge"),
      onDoi: (aG) => Ut("autoJumpDodge", aG && M("autoActionPk")),
    });
  (ar("Tự sử dụng vật phẩm hỗ trợ", () => as.hien()), ar("Tự nhặt đồ", () => au.hien()));
  let az = a3(ah),
    aA = j({
      chu: "Thiết lập thao tác trong giao tranh",
      vao: az,
      bat: M("autoActionPk"),
      onDoi: (aG) => Ut("autoActionPk", aG),
    });
  (aA.el.classList.add("mtm-gian", "mtm-xuong"),
    i({
      chu: "Thiết lập",
      kieu: "to",
      w: 180,
      h: 80,
      vao: az,
      onBam: () => ax.hien(),
    }).classList.add("mtm-tl"),
    a1.push(() => {
      (aA.datBat(M("autoActionPk")), ay.datBat(M("autoJumpDodge")));
    }));
  let aB = () => z.game.auto && z.game.auto.tuLamNv,
    aC = [];
  ([
    ["ngay", "Làm nhiệm vụ ngày"],
    ["tuan", "Làm nhiệm vụ tuần"],
    ["", "Làm nhiệm vụ chính tuyến & phụ tuyến"],
    ["", "Vượt ải nhanh"],
    ["", "Vận tiêu nhanh"],
    ["", "Tự động săn Boss thế giới"],
    ["", "Tự động săn Sóc báu"],
    ["", "Tự động báo danh sự kiện"],
  ].forEach(([aG, aH]) => {
    let aI = j({
      chu: aG ? aH : aH + " (Sắp mở)",
      vao: ai,
      tat: !aG,
      onDoi: (aJ) => {
        let aK = aB();
        (aJ && aC.forEach((aL) => aL !== aI && aL.datBat(!1)),
          aK && (aK.chon = aJ ? aG : aK.chon === aG ? "" : aK.chon));
      },
    });
    aG ? aC.push(aI) : aI.el.classList.add("mtm-sap-mo");
  }),
    a1.push(() => aC.forEach((aG, aH) => aG.datBat(!!aB() && aB().chon === ["ngay", "tuan"][aH]))),
    (an = s("mbq-hang-nut", aa.noi)),
    i({ chu: w["停止挂机"], kieu: "to", w: 200, h: 80, vao: an, onBam: () => D.onStop() }),
    i({
      chu: w["开始挂机"],
      kieu: "to",
      w: 200,
      h: 80,
      vao: an,
      onBam: () => {
        D.onStart(aF.read());
        let aG = aB();
        aG && aG.batTuTick();
      },
    }));
  function aD(aG) {
    let aH = a8(aG, "mtm-pop"),
      aI = a9(aH.noi);
    ((aH.cot = aI.cot),
      i({
        chu: "Xác nhận",
        kieu: "vang",
        w: 240,
        h: 80,
        vao: s("mbq-hang-nut mtm-giua", aH.noi),
        onBam: () => aH.an(),
      }));
    let aJ = aH.hien;
    return (
      (aH.hien = () => {
        (aJ(), aI.cap());
      }),
      aH
    );
  }
  function aE() {
    (as.an(), au.an());
  }
  let aF = {
    root: aa.el,
    body: aa.el,
    get visible() {
      return aa.mo;
    },
    open() {
      (aa.hien(), ao(ak));
    },
    close() {
      (aa.an(), aE());
    },
    setCharSkills(aG) {
      N = aG.map((aJ) => ({ value: aJ.id, show: aJ.name }));
      let aH = (aJ) => N.some((aK) => aK.value === aJ),
        aI = I.charSkill != null ? I.charSkill : 50000;
      ((Y = aH(aI) ? aI : aH(50000) ? 50000 : N.length ? N[0].value : null), a2());
    },
    setRideSkills(aG) {
      ((Q = aG.map((aH) => ({ value: aH.id, show: aH.name }))),
        (a0 =
          aG.length && I.mountSkill != null && Q.some((aH) => aH.value === I.mountSkill)
            ? I.mountSkill
            : null),
        a2());
    },
    write(aG) {
      ((I = { ...aG }), a2());
    },
    read() {
      let aG = { ...I };
      for (let aH of ["hpType", "mpType", "spType"]) aG[aH] = [1, 2].includes(aG[aH]) ? aG[aH] : 2;
      ((aG.charSkill = Y !== null ? Y : aG.charSkill || 50000),
        a0 !== null && (aG.mountSkill = a0));
      for (let aI of Object.keys(aG)) typeof aG[aI] == "boolean" && (aG[aI] = aG[aI] ? 1 : 0);
      return aG;
    },
  };
  return aF;
}
export { Jt as dung };
