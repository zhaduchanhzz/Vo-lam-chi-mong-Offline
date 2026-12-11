import { A as e, F as f, ba as h, p as i, q as k, z as l } from "./chunk-L26IDQ3S.js";
import { a as m, b as n, d as o, e as p } from "./chunk-IHRIYAEX.js";
import { E as r, F as s, g as t } from "./chunk-5CCUKVRP.js";
import { q as u } from "./chunk-XUEWC4VW.js";
import "./chunk-6FNWBOG3.js";
import { b as v, c as w, d as x } from "./chunk-6R4OMS7L.js";
import "./chunk-5WUPSKXB.js";
import "./chunk-7POM45SP.js";
import "./chunk-PZ4QCT6Y.js";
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
import "./chunk-WOT6VMZA.js";
var X = 4,
  U = 4500,
  W = 6000,
  H = 12,
  V = 6;
function et(y) {
  (y.addStyle("css/lien-tram.css"),
    y.addStyle("css/m/tro-chien-phu.css"),
    y.bus.on("trochien:m-report", (C) => {
      C.out || (C.out = z(C.env));
    }),
    y.bus.on("trochien:m-hud", (C) => {
      C.out || (C.out = Q(C.env));
    }));
}
var b = i,
  c = (y, C, I) => {
    let J = b("div", C, I);
    return (y.append(J), J);
  };
function z(y) {
  let J = e({ tieuDe: "Chiến Báo", x: 210, y: 25, w: 860, h: 665, tieuDeW: 300, ten: "mcb" }),
    S = k(b("div", "mk-abs mcb-nd"), { x: 234, y: 90, w: 812, h: 560 });
  J.el.append(S);
  let Y = new Map(),
    Z = !1;
  function a0(a5, a6) {
    let a7 = v();
    a7 &&
      (!Z &&
        typeof a7.onChange == "function" &&
        ((Z = !0),
        a7.onChange((a8) => {
          if (a8 === "defs")
            for (let [a9, aa] of Y) {
              let ab = y.itemDef(a9);
              ab && (Y.delete(a9), aa.forEach((ac) => ac.datDo({ ...ac.du, hinh: u(ab.icon) })));
            }
        })),
      Y.set(a5, [...(Y.get(a5) || []), a6]),
      w([a5], a7));
  }
  function a1(a5, a6) {
    f({ chu: "ĐÓNG", kieu: "nho", x: a5, y: a6, w: 140, h: 40, onBam: () => a4.close(), vao: S });
  }
  function a2(a5, a6, a7, a8, a9) {
    let aa = k(b("div", "mk-abs mcb-o" + (a9 ? " is-nguy" : "")), {
      x: (a5 % 2) * 412,
      y: 60 + Math.floor(a5 / 2) * 56,
      w: 400,
      h: 50,
    });
    c(aa, "mcb-o-nhan", a6);
    let ab = (Array.isArray(a8) ? a8 : a8 ? [a8] : []).filter(Boolean);
    (ab.length && c(aa, "mcb-o-phu", ab[0]),
      c(aa, "mcb-o-so" + (a7 ? (a9 ? " is-nguy" : "") : " is-khong"), r(a7)),
      ab.length > 1 && (aa.classList.add("mcb-o-2"), c(aa, "mcb-o-phu mcb-o-phu2", ab[1])),
      S.append(aa));
  }
  function a3(a5) {
    if ((Y.clear(), S.replaceChildren(), !a5 || !a5.hasReport)) {
      let ab = k(b("div", "mcb-trong", "Chưa có Chiến Báo nào."), { x: 0, y: 210, w: 812 }),
        ac = k(b("div", "mcb-trong-phu", "Khởi hành Trợ Chiến rồi quay lại xem nhé."), {
          x: 0,
          y: 260,
          w: 812,
        });
      (S.append(ab, ac), a1(336, 516));
      return;
    }
    let a6 = k(b("div", "mk-abs mcb-dau"), { x: 0, y: 0, w: 812, h: 50 });
    c(a6, "mcb-dau-ten", a5.modeName || t(a5.mode));
    let a7 = [];
    (a5.startText && a7.push("bắt đầu " + a5.startText),
      a5.durationSec > 0 && a7.push(s(a5.durationSec)),
      c(a6, "mcb-dau-phu", a7.length ? "·\x20" + a7.join(" · ") : ""),
      a5.isNew && c(a6, "mcb-dau-moi", "VỪA XONG"),
      S.append(a6));
    let a8 = [];
    (a5.assists > 0 && a8.push("hỗ trợ " + r(a5.assists)),
      a5.bestStreak >= 2 && a8.push("liên trảm " + a5.bestStreak),
      [
        ["Kinh nghiệm", a5.exp, ""],
        ["Đồng nhặt được", a5.copper, ""],
        ["Quái đã hạ", a5.kills, a5.eliteKills > 0 ? "tinh anh " + r(a5.eliteKills) : ""],
        ["Boss · Sóc báu", a5.bossKills, ""],
        ["Hạ người chơi", a5.playerKills, a8.join(" · ")],
        ["Trọng thương", a5.deaths, o(a5)],
        ["Lượt hoàn thành", a5.runs, ""],
        [
          "Đồng bán đồ",
          a5.soldCopper,
          a5.soldItems > 0 ? "đã bán " + r(a5.soldItems) + " món" : "",
        ],
      ].forEach(([ad, ae, af], ag) => a2(ag, ad, ae, af, ag === 5 && ae > 0)));
    let a9 = k(b("div", "mk-abs mcb-kho"), { x: 0, y: 290, w: 812, h: 214 }),
      aa = a5.items || [];
    (c(a9, "mcb-kho-ten", "Chiến lợi phẩm"),
      c(
        a9,
        "mcb-kho-dem",
        aa.length > H ? "Hiện " + H + "/" + aa.length + " món" : aa.length + " món",
      ),
      aa.length === 0 && c(a9, "mcb-kho-trong", "Không nhặt được vật phẩm nào."),
      aa.slice(0, H).forEach((ad, ae) => {
        let af = 16 + (ae % V) * 130,
          ag = 44 + Math.floor(ae / V) * 82,
          ah = y.itemDef(ad.itemID),
          ai = { hinh: ah ? u(ah.icon) : "", so: ad.count, pc: p(ad.quality), nhan: ad.name },
          aj = h({ x: af + 35, y: ag, ...ai, vao: a9 });
        ((aj.du = ai),
          !ah && ad.itemID > 0 && a0(ad.itemID, aj),
          x(aj.el, () => ({ id: ad.itemID, count: ad.count, quality: ad.quality })));
        let ak = k(
          b("div", "mk-abs mcb-ten mcb-q" + Math.max(0, Math.min(6, ad.quality)), ad.name),
          { x: af, y: ag + 62, w: 130, h: 20 },
        );
        a9.append(ak);
      }),
      S.append(a9),
      S.append(
        k(b("div", "mk-abs mcb-ly-do", "Dừng vì: " + (a5.stopReason || "")), {
          x: 8,
          y: 516,
          w: 640,
          h: 40,
        }),
      ),
      a1(672, 516));
  }
  let a4 = {
    root: J.el,
    get visible() {
      return J.mo;
    },
    show(a5) {
      (a3(a5), J.hien());
    },
    close() {
      J.dong();
    },
  };
  return a4;
}
function Q(y) {
  let J = l({ ten: "mtn", full: !0, z: 30 });
  J.dataset.stack = "none";
  let S = b("div", "mtn-thanh hidden");
  c(S, "mtn-huy");
  let Y = c(S, "mtn-dong"),
    Z = c(Y, "mtn-ten", "Trợ Chiến"),
    a0 = c(Y, "mtn-dem"),
    a1 = c(Y, "mtn-free hidden", "MIỄN PHÍ"),
    a2 = c(Y, "mtn-chu"),
    a3 = f({ chu: "Dừng", kieu: "nho", x: 0, y: 0, w: 120, h: 68, onBam: () => y.stop(), vao: S });
  (a3.classList.add("mtn-dung"),
    (a3.style.position = ""),
    a3.addEventListener("click", (ab) => ab.stopPropagation()),
    S.addEventListener("click", () => y.open()),
    J.append(S));
  let a4 = b("div", "mtn-lop");
  J.append(a4);
  let a5 = [],
    a6 = 0,
    a7 = 0;
  function a8() {
    let ab = performance.now(),
      ac = Math.min(100, ab - a7);
    a7 = ab;
    for (let ad = a5.length - 1; ad >= 0; ad--) {
      let ae = a5[ad];
      (ae.hover || (ae.life -= ac), ae.life <= 0 && (ae.node.remove(), a5.splice(ad, 1)));
    }
    a5.length === 0 && (clearInterval(a6), (a6 = 0));
  }
  function a9(ab, ac, ad = "") {
    let ae = { node: ab, life: ac, hover: !1, key: ad };
    (ab.addEventListener("pointerenter", () => {
      ae.hover = !0;
    }),
      ab.addEventListener("pointerleave", () => {
        ae.hover = !1;
      }),
      ab.addEventListener("click", () => {
        ((ae.life = 0), a8());
      }));
    let af = ad ? a5.findIndex((ag) => ag.key === ad) : -1;
    for (
      af >= 0 ? (a5[af].node.replaceWith(ab), (a5[af] = ae)) : (a4.prepend(ab), a5.unshift(ae));
      a5.length > X;
    )
      a5.pop().node.remove();
    a6 || ((a7 = performance.now()), (a6 = setInterval(a8, 100)));
  }
  function aa(ab, ac, ad, ae, af, ag) {
    let ah = b("div", "mtn-tb " + ab);
    if (ag) {
      let aj = h({ ...ag });
      (aj.el.classList.add("mtn-tb-o"), (aj.el.style.position = ""), ah.append(aj.el));
    }
    let ai = c(ah, "mtn-tb-cot");
    return (
      ac && c(ai, "mtn-tb-ten mtn-t-" + ad, ac),
      c(ai, "mtn-tb-chu", ae),
      af && c(ai, "mtn-tb-phu", af),
      ah
    );
  }
  return {
    update(ab, ac) {
      if ((S.classList.toggle("hidden", !ab.isRunning), !ab.isRunning)) return;
      ((Z.textContent = t(ab.mode)), (a2.textContent = ab.statusText));
      let ad = Math.max(ab.runsPlanned, ab.runsDone);
      ((a0.textContent = ad > 0 ? ab.runsDone + "/" + ad : ""), a1.classList.toggle("hidden", !ac));
    },
    treasure(ab) {
      let ac = y.itemDef(ab.itemID),
        ad = [ab.source ? "từ " + ab.source : "", ab.mapName ? "tại " + ab.mapName : ""]
          .filter(Boolean)
          .join("\x20"),
        ae = aa(
          "is-quy",
          "BẢO VẬT HIỆN THẾ!",
          "vang",
          ab.name + "\x20x" + Math.max(1, ab.count),
          ad ? ad.charAt(0).toUpperCase() + ad.slice(1) : "",
          { hinh: ac ? u(ac.icon) : "", pc: p(ab.quality), nhan: ab.name },
        );
      (ae
        .querySelector(".mtn-tb-chu")
        .classList.add("mcb-q" + Math.max(0, Math.min(6, ab.quality))),
        a9(ae, W));
    },
    alert(ab) {
      let ac = ab.name || "Kẻ lạ mặt",
        ad = "BỊ TẤN CÔNG!",
        ae = "do",
        af = ac + " đang tấn công hiệp sĩ" + (ab.mapName ? " tại " + ab.mapName : "");
      (ab.type === 2
        ? ((ad = "TRỌNG THƯƠNG"),
          (ae = "cam"),
          (af =
            ac +
            " đã hạ hiệp sĩ" +
            (ab.count > 0 ? " (lần thứ " + ab.count + ")" : "") +
            ". Đã ghi vào Sổ Ân Oán."))
        : ab.type === 3 &&
          ((ad = "BÁO THÙ THÀNH CÔNG!"),
          (ae = "vang"),
          (af = "Đã hạ " + ac + (ab.count > 0 ? " (lần báo thù thứ " + ab.count + ")" : ""))),
        a9(aa("is-an-oan-" + ab.type, ad, ae, af), U));
    },
    streak(ab) {
      let ac = n(ab);
      (ac.classList.add("is-chuoi-" + ab.type), a9(ac, m, ab.type === 1 ? "chuoi" : ""));
    },
    text(ab, ac) {
      a9(aa("is-chu", ab, "vang", ac), U);
    },
  };
}
export { et as dung };
