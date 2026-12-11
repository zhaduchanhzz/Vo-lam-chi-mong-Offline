import { a as c } from "./chunk-56EPH2IP.js";
import { c as d } from "./chunk-EWN7VH5J.js";
import {
  A as e,
  B as f,
  C as g,
  D as h,
  F as i,
  G as j,
  H as k,
  M as l,
  N as o,
  O as p,
  S as q,
  T as r,
  ba as s,
  p as t,
  q as u,
  r as v,
  s as w,
  t as x,
  u as y,
  z,
} from "./chunk-L26IDQ3S.js";
import {
  A,
  C as B,
  D as C,
  F as D,
  H as E,
  a as F,
  f as G,
  s as H,
  t as I,
  u as L,
  v as N,
  w as O,
  x as P,
  y as Q,
  z as R,
} from "./chunk-YK442HTZ.js";
import { J as S, K as T, M as U, P as V, Q as W, j as X, o as Y } from "./chunk-RDTCHREO.js";
import { a as a0 } from "./chunk-WKYB46DC.js";
import { w as a1 } from "./chunk-MBGQJ7I7.js";
import { d as a2 } from "./chunk-M2HFZX25.js";
import { x as a3 } from "./chunk-DUIZS5LM.js";
var Dt = (a4) => a3("/res/data/ico_jpg/icon_" + (a4 | 0) + ".jpg"),
  J = {
    mota: "Chọn ô kỹ năng tổ hợp ở bảng bên phải, sau đó chạm một biểu tượng kỹ năng đã học ở bảng bên trái để cài vào ô đó, thứ tự sử dụng kỹ năng sẽ như số trong bảng. Chạm lại ô đang chọn để bỏ kỹ năng.",
    gian: "Giãn cách sử dụng",
    giay: "giây",
    trang: "Trang",
    nhom: ["Phái", "Giang hồ", "Hành vi", "Học tập", "Hợp luyện", "Công pháp"],
    moO: { tieuDe: "Mở khóa ô", hoi: "Mở khóa thêm ô kỹ năng khi kích hoạt combo tự động?" },
    moTrang: {
      tieuDe: "Mở khóa trang",
      hoi: "Mở khóa thêm trang kỹ năng khi kích hoạt combo tự động?",
    },
    chiDienThoai: "Chỉ mở được trên điện thoại",
    phi: "Chi phí",
    mienPhi: "Miễn phí",
    dongY: "Đồng ý",
    huy: "Hủy",
    thoiGian: "Thời gian",
    gianHoi: "Giãn cách sử dụng kỹ năng",
    xoa: "Xoá",
  },
  eo = [593, 724.1, 855.3, 986.4],
  $t = [349, 439, 529],
  io = [673, 804.1, 935.3],
  ao = [671.5, 724.5, 777.5, 830.5],
  ct = 999,
  co = [88001, 88002, 88003, 90001],
  so = (a4) => ({ x: eo[a4 % 4], y: $t[Math.floor(a4 / 4)] });
function xn(a4, a5, a6, a7, a8, a9) {
  let aa = u(t("div", "mvc-i mvc-i-" + a5), { x: a6, y: a7, w: a8, h: a9 });
  return (a4.append(aa), aa);
}
function An(a4, a5, a6, a7, a8, a9, aa) {
  let ab = u(t("div", "mvc-t " + (a6 || ""), a5), { x: a7, y: a8, w: a9, h: aa });
  return (a4.append(ab), ab);
}
function Zn(a4, a5, a6, a7, a8) {
  let a9 = u(t("div", "mvc-ten"), { x: a6, y: a7, w: a8, h: 27 });
  return (a9.append(v(a5, "the-chon")), a4.append(a9), a9);
}
function nt(a4, a5) {
  let a6 = t("span", a4);
  return (a6.append(v(a5, "the-chon")), a6);
}
function lo(a4) {
  if (co.includes(a4.id)) return 5;
  if (a4.tab === H) return 0;
  if (a4.tab === I) return 1;
  if (a4.tab === L || a4.tab === N || a4.tab === O) {
    let a5 = a4.showOrder | 0;
    return a5 <= 8 ? 2 : a5 <= 16 ? 3 : a5 <= 20 ? 4 : -1;
  }
  return -1;
}
function st(a4) {
  let a5 = J.nhom.map(() => []);
  for (let a6 of a4) {
    let a7 = lo(a6);
    a7 >= 0 && a5[a7].push(a6);
  }
  return (
    a5.forEach((a8) => a8.sort((a9, aa) => a9.showOrder - aa.showOrder || a9.id - aa.id)),
    a5
  );
}
function lt(a4, a5) {
  let { ui: a6, model: a7 } = a5,
    a8 = [
      { x: 290, cot: 3, hang: 1 },
      { x: 220, cot: 4, hang: 2 },
      { x: 255, cot: 4, hang: 1 },
      { x: 255, cot: 4, hang: 1 },
      { x: 255, cot: 4, hang: 1 },
      { x: 255, cot: 4, hang: 1 },
    ],
    a9 = d({ x: 210, y: 144, w: 350, h: 524, thanh: { x: 322, y: 10, w: 25, h: 504 }, vao: a4 });
  a9.noi.style.position = "relative";
  function aa(ab, ac) {
    let ad = u(t("div", "mvcb-muc"), { x: 10, y: ac, w: 330, h: 27 });
    (ad.append(t("b", "mvcb-muc-chu", ab)), a9.noi.append(ad));
  }
  return (ab, ac) => {
    a9.noi.textContent = "";
    let ad = 21;
    (ab.forEach((ae, af) => {
      let ag = a8[af];
      (aa(J.nhom[af], ad),
        ae.forEach((ah, ai) => {
          let aj = u(t("div", "mvc-o mvcb-ban"), {
            x: ag.x - 210 + 70 * (ai % ag.cot),
            y: ad + 47 + 60 * Math.floor(ai / ag.cot),
            w: 50,
            h: 50,
          });
          ((aj.dataset.skill = String(ah.id)),
            (aj.dataset.vlTap = "1"),
            aj.append(t("div", "mvc-o-khung")));
          let ak = t("img", "mvc-o-hinh");
          ((ak.alt = ah.name),
            (ak.draggable = !1),
            (ak.src = Dt(ah.icon)),
            aj.append(ak, t("div", "mvc-o-chon")),
            aj.classList.toggle("is-chon", ac.includes(ah.id)),
            y(aj, 50, 50, 8),
            aj.addEventListener("click", () => a5.onCham(ah.id)),
            p(aj, (al) => Ln(aj, a6.tipModel(ah, a7.known.get(ah.id) || null), al)),
            a9.noi.append(aj));
        }),
        (ad += 97 + 60 * (Math.max(ag.hang, Math.ceil(ae.length / ag.cot)) - 1) + 12));
    }),
      (a9.noi.style.height = ad + "px"),
      a9.capNhat(!0));
  };
}
function Bt(a4) {
  let { win: a5, ui: a6, game: a7, bus: a8, model: a9 } = a4,
    aa = t("div", "mvc-pane mvcb hidden");
  a5.el.append(aa);
  let ab = (aI) => {
      let aJ = a4.pad();
      return aJ ? aJ.opt(aI) | 0 : 0;
    },
    ac = (aI, aJ) => {
      let aK = a4.pad();
      aK && aK.setOpt(aI, aJ);
    },
    ad = () => a7.pkChain || null,
    ae = 0,
    af = -1;
  (g({ x: 200, y: 134, w: 880, h: 544, vao: aa }),
    xn(aa, "cb-trai", 210, 144, 350, 524),
    aa.append(u(t("div", "mvcb-phai"), { x: 570, y: 144, w: 500, h: 524 })),
    xn(aa, "cb-mota", 592, 163, 456, 132),
    An(aa, J.mota, "mvcb-mota", 603, 176, 430, 100),
    Zn(aa, J.gian, 692, 305.5, 118));
  let ag = y(x(u(t("button", "mvcb-gian"), { x: 815, y: 304, w: 100, h: 30 })), 100, 30, 8);
  ((ag.type = "button"),
    aa.append(ag),
    Zn(aa, J.giay, 920, 305.5, 28),
    ag.addEventListener("click", () => aE()));
  let ah = [];
  for (let aI = 0; aI < 10; aI++) {
    let { x: aJ, y: aK } = so(aI),
      aL = u(t("div", "mvcb-o"), { x: aJ, y: aK, w: 60, h: 60 });
    ((aL.dataset.slot = String(aI)), (aL.dataset.vlTap = "1"));
    let aM = t("img", "mvcb-o-hinh");
    ((aM.alt = ""),
      (aM.draggable = !1),
      aL.append(
        t("div", "mvc-o-chon"),
        t("div", "mvcb-o-khung"),
        aM,
        nt("mvcb-o-so", String(aI + 1)),
      ),
      y(aL, 60, 60, 6),
      aL.addEventListener("click", () => ay(aI)),
      p(aL, (aN) => {
        let aO = aI < as(ae) ? aq(ae)[aI] : 0,
          aP =
            aO > 0 && a7.skillBar && typeof a7.skillBar.known == "function"
              ? (a7.skillBar.known(aO) || {}).def
              : null;
        return aP ? Ln(aL, a6.tipModel(aP, a9.known.get(aP.id) || null), aN) : null;
      }),
      aa.append(aL),
      ah.push({ n: aL, ic: aM }));
  }
  let ai = [];
  for (let aN = 0; aN < 9; aN++)
    ai.push(
      aN % 4 === 3 ? null : xn(aa, "cb-mx", io[aN % 4], $t[Math.floor(aN / 4)] + 20, 31.1, 20),
    );
  Zn(aa, J.trang, 588, 612.5, 40);
  let aj = [-1, 1].map((aO) => {
      let aP = y(
        x(
          u(t("button", "mvcb-mui mvcb-mui-" + (aO < 0 ? "trai" : "phai")), {
            x: aO < 0 ? 641 : 883.5,
            y: 608.5,
            w: 17.5,
            h: 35,
          }),
        ),
        17.5,
        35,
        12,
      );
      return (
        (aP.type = "button"),
        aP.addEventListener("click", () => ax(Math.max(0, Math.min(S - 1, ae + aO)))),
        aa.append(aP),
        aP
      );
    }),
    ak = ao.map((aO, aP) => {
      let aQ = y(x(u(t("button", "mvcb-trang"), { x: aO, y: 606, w: 40, h: 40 })), 40, 40, 6);
      return (
        (aQ.type = "button"),
        (aQ.dataset.trang = String(aP)),
        aQ.append(nt("mvcb-trang-so", String(aP + 1))),
        aQ.addEventListener("click", () => ax(aP)),
        aa.append(aQ),
        aQ
      );
    }),
    al = lt(aa, { ui: a6, model: a9, onCham: (aO) => az(aO) }),
    am = (aO) => al(aO, ar());
  function ap() {
    return st(
      a9 && a9.known
        ? [...a9.known.values()].filter((aO) => U(aO) && aO.def.icon > 0).map((aO) => aO.def)
        : [],
    );
  }
  let aq = (aO) => (ad() ? ad().ids(aO) : new Array(T).fill(0)),
    ar = () => aq(ae).filter((aO) => aO > 0);
  function as(aO) {
    let aP = -1;
    return (
      aq(aO).forEach((aQ, aR) => {
        aQ > 0 && (aP = aR);
      }),
      Math.min(T, Math.max(ab("padCU" + aO), aP + 1))
    );
  }
  let au = (aO) => aO < 3 || ab("padCP") >= 4 || aq(3).some((aP) => aP > 0),
    av = () => (au(3) ? 4 : 3);
  function aw(aO) {
    ad() && ad().set(ae, aO);
  }
  function ax(aO) {
    if (!au(aO)) {
      aB("trang");
      return;
    }
    ((ae = aO), (af = -1), ad() && ad().select(aO), aH());
  }
  function ay(aO) {
    if (aO >= as(ae)) {
      aB("o");
      return;
    }
    let aP = aq(ae);
    (af === aO
      ? ((af = -1), aP[aO] > 0 && ((aP[aO] = 0), aw(aP)))
      : af >= 0 && aP[af] > 0 && aP[aO] > 0
        ? (([aP[af], aP[aO]] = [aP[aO], aP[af]]), (af = -1), aw(aP))
        : (af = aO),
      aH());
  }
  function az(aO) {
    let aP = aq(ae),
      aQ = aP.indexOf(aO),
      aR = as(ae),
      aS = af >= 0 ? af : aP.findIndex((aT, aU) => aT === 0 && aU < aR);
    (aS < 0 && (aS = aR - 1), aQ >= 0 && (aP[aQ] = aP[aS]), (aP[aS] = aO), (af = -1), aw(aP), aH());
  }
  let aA = null;
  function aB(aO) {
    aC();
    let aP = aO === "trang" ? J.moTrang : J.moO,
      aQ = e({
        tieuDe: aP.tieuDe,
        x: 451,
        y: 218,
        w: 437,
        h: 273,
        tieuDeW: 202,
        hoaVan: !1,
        ten: "mvcb-khoa",
        onDong: () => aC(),
      });
    ((aA = aQ),
      (aQ.el.dataset.stack = "modal"),
      (aQ.el.style.zIndex = "55"),
      aQ.el.insertBefore(t("div", "mk-che"), aQ.el.firstChild),
      aQ.them(xn(aQ.el, "cb-kh-nen", 469, 255, 401, 132)),
      aQ.them(An(aQ.el, aP.hoi, "mvc-vang mvc-giua", 491, 268, 357, 27)),
      aQ.them(Zn(aQ.el, J.phi, 542, 336.5, 75)),
      aQ.them(An(aQ.el, J.mienPhi, "mvcb-phi", 680, 339, 150, 22)),
      aQ.them(
        i({
          kieu: "vang",
          chu: J.dongY,
          x: 497.5,
          y: 406,
          w: 150,
          onBam: () => {
            (aO === "trang" ? ac("padCP", 4) : ac("padCU" + ae, Math.min(T, as(ae) + 1)),
              aC(),
              aH());
          },
        }),
      ),
      aQ.them(i({ kieu: "to", chu: J.huy, x: 687.5, y: 406, w: 150, onBam: () => aC() })),
      aQ.hien());
  }
  function aC() {
    if (aA) {
      let aO = aA;
      ((aA = null), aO.huy());
    }
  }
  let aD = null;
  function aE() {
    (aD || (aD = aF()), aD.mo(ab("padCG" + ae)));
  }
  function aF() {
    let aO = z({ ten: "mvcb-so", an: !0 });
    ((aO.dataset.stack = "none"), (aO.style.zIndex = "56"));
    let aP = u(t("div", "mvcb-so-che"), { x: 0, y: 0, w: 1280, h: 720 });
    (aP.addEventListener("pointerdown", () => aX()),
      aO.append(aP),
      xn(aO, "cb-so-nen", 539.25, 200, 312.5, 411.5),
      xn(aO, "cb-so-td", 590, 179, 212, 60));
    let aQ = u(t("div", "mvcb-so-td"), { x: 590, y: 179, w: 212, h: 60 });
    (aQ.append(v(J.thoiGian, "tieu-de")),
      aO.append(aQ),
      An(aO, J.gianHoi, "mvcb-ngoc mvc-giua", 565, 259, 261, 27));
    let aR = u(t("div", "mvcb-so-gt", "0"), { x: 578, y: 306, w: 236, h: 39 });
    aO.append(aR);
    let aS = x(y(t("button", "mk-close mvcb-so-dong"), 80, 80));
    ((aS.type = "button"),
      aS.setAttribute("aria-label", "Đóng"),
      u(aS, { x: 804, y: 175 }),
      aS.addEventListener("click", () => aX()),
      aO.append(aS));
    let aT = "",
      aU = () => {
        aR.textContent = aT === "" ? "0" : aT;
      },
      aV = (aY) => {
        let aZ = (aT + aY).replace(/^0+/, "");
        ((aT = aZ === "" ? "" : String(Math.min(Number(aZ), ct))), aU());
      },
      aW = (aY, aZ, b0, b1, b2) => {
        let b3 = x(
          y(t("button", "mvcb-phim" + (b2 ? " mvcb-phim-so" : ""), aY), 68, 39, { x: 16, y: 15 }),
        );
        ((b3.type = "button"),
          u(b3, { x: 578 + 84 * aZ, y: 365 + 54 * b0, w: 68, h: 39 }),
          b3.addEventListener("click", b1),
          aO.append(b3));
      };
    for (let aY = 1; aY <= 9; aY++)
      aW(String(aY), (aY - 1) % 3, Math.floor((aY - 1) / 3), () => aV(String(aY)), !0);
    (aW(
      J.xoa,
      0,
      3,
      () => {
        ((aT = aT.slice(0, -1)), aU());
      },
      !1,
    ),
      aW("0", 1, 3, () => aV("0"), !0),
      aW(
        J.dongY,
        2,
        3,
        () => {
          (ac("padCG" + ae, Math.min(ct, Number(aT) || 0)), aX(), aH());
        },
        !1,
      ));
    let aX = () => aO.classList.add("hidden");
    return {
      el: aO,
      mo(aZ) {
        ((aT = aZ > 0 ? String(Math.min(aZ, ct)) : ""), aU(), aO.classList.remove("hidden"));
      },
      an: aX,
    };
  }
  let aG = "";
  function aH() {
    if (aa.classList.contains("hidden")) return;
    let aO = aq(ae),
      aP = as(ae);
    (ah.forEach((aT, aU) => {
      let aV = aO[aU],
        aW =
          aV > 0 && a7.skillBar && typeof a7.skillBar.known == "function"
            ? a7.skillBar.known(aV)
            : null,
        aX = aU >= aP;
      if (
        (aT.n.classList.toggle("is-khoa", aX),
        aT.n.classList.toggle("is-chon", aU === af),
        aT.n.classList.toggle("is-co", !!(aW && aW.def) && !aX),
        aW && aW.def && !aX)
      ) {
        let aY = Dt(aW.def.icon);
        (aT.ic.getAttribute("src") !== aY && (aT.ic.src = aY),
          aT.n.setAttribute("aria-label", "Ô\x20" + (aU + 1) + ":\x20" + aW.def.name));
      } else
        (aT.ic.removeAttribute("src"),
          aT.n.setAttribute(
            "aria-label",
            aX ? "Ô\x20" + (aU + 1) + ": khóa" : "Ô\x20" + (aU + 1) + ": trống",
          ));
    }),
      ai.forEach((aT, aU) => {
        aT &&
          (aT.classList.toggle("mvc-i-cb-mv", aU + 1 < aP),
          aT.classList.toggle("mvc-i-cb-mx", aU + 1 >= aP));
      }));
    let aQ = av();
    (ak.forEach((aT, aU) => {
      (aT.classList.toggle("is-chon", aU === ae), aT.classList.toggle("is-khoa", aU >= aQ));
    }),
      aj[0].classList.toggle("is-tat", ae <= 0),
      aj[1].classList.toggle("is-tat", ae >= S - 1),
      (ag.textContent = String(ab("padCG" + ae))));
    let aR = ap(),
      aS = JSON.stringify([aR.map((aT) => aT.map((aU) => aU.id)), ar()]);
    aS !== aG && ((aG = aS), am(aR));
  }
  return (
    a8.on("pkchain:state", aH),
    a8.on("skill:learned", aH),
    a8.on("settings:locked", () => q(J.chiDienThoai)),
    a8.on("settings:changed", (aO) => {
      aO && typeof aO.key == "string" && aO.key.startsWith("padC") && aH();
    }),
    {
      el: aa,
      ve: aH,
      mo(aO) {
        (aa.classList.remove("hidden"),
          (ae =
            Number.isInteger(aO) && aO >= 0 && aO < S
              ? aO
              : Math.min(S - 1, Math.max(0, ab("padChain")))),
          au(ae) || (ae = 0),
          (af = -1),
          (aG = ""),
          aH());
      },
      an() {
        (aa.classList.add("hidden"), aC(), aD && aD.an());
      },
      get dang() {
        return !aa.classList.contains("hidden");
      },
      get trang() {
        return ae;
      },
      get chon() {
        return af;
      },
    }
  );
}
var Xt = E,
  ro = 300,
  ho = 1000,
  uo = 600,
  rt = 2,
  po = "Tiếp",
  go = "Bỏ qua",
  fo = "Xong",
  vo = "Hướng dẫn chỉnh kỹ năng",
  Kt = () => document.documentElement.classList.contains("mk-on");
function hn(a4, a5) {
  let a6 = a4.querySelector(a5);
  return a6 && a6.getClientRects().length > 0 ? a6 : null;
}
var jn = ".mvc-cs .mvpt:not(.hidden)",
  Rt = (a4) => ".vl-pad .mkh-dk-s" + (a4.cai ? a4.cai.slot : 0),
  mt = (a4) => !!a4.cai && a4.cai.page !== a4.page();
function ko(a4) {
  for (let a5 = 0; a5 < 3 && !hn(a4, ".vl-pad .mkh-dk-s0"); a5++) {
    let a6 = hn(a4, ".mkh-i-luoi");
    if (!a6) return;
    a6.click();
  }
}
var pn = [
  {
    key: "vo-cong",
    anchor: { sel: ".mkh-i-vo-cong", side: "top" },
    text: () =>
      "Muốn đổi kỹ năng trên các nút đánh ở góc phải màn hình:\nchạm Võ Công để mở bảng Kĩ năng võ công.",
    done: (a4) => !!hn(a4, '.mvc-cs [data-the="phim-tat"]'),
  },
  {
    key: "the",
    anchor: { sel: '.mvc-cs [data-the="phim-tat"]', side: "bottom", dx: "mid", at: 30, gap: 50 },
    text: () => "Chạm thẻ «Cài đặt phím tắt».",
    done: (a4) => !!hn(a4, jn + " .mvpt-o"),
  },
  {
    key: "o",
    anchor: { sel: jn + " .mvpt-o", side: "left" },
    text: () =>
      "Chạm chọn một ô trống bên phải (chạm ô đang có kỹ năng là gỡ kỹ năng).\nMỗi ô là một nút kỹ năng trên màn hình chơi (cùng số).",
    done: (a4) => !!hn(a4, jn + " .mvpt-o.is-chon"),
  },
  {
    key: "ky-nang",
    anchor: { sel: jn + " .mvcb-ban", side: "bottom", dx: "mid", at: 30, gap: 46 },
    text: () =>
      "Chạm một kỹ năng đã học để cài vào ô vừa chọn,\nhoặc giữ kỹ năng rồi kéo thả vào ô.",
    hit: jn + " .mvcb-ban",
  },
  {
    key: "dong",
    anchor: { sel: ".mvc-cs .mk-close", side: "left" },
    text: () => "Cài xong. Đóng bảng để xem kỹ năng trên nút ở màn hình chơi.",
    done: (a4) => !hn(a4, ".mvc-cs .mk-close"),
  },
  {
    key: "luoi",
    anchor: { sel: ".mkh-i-luoi", side: "left" },
    text: () => "Đang mở lưới nút. Chạm vào đây tới khi hiện lại cụm nút đánh.",
    when: (a4) => !hn(a4, ".vl-pad .mkh-dk-s0") && !!hn(a4, ".mkh-i-luoi"),
    done: (a4) => !!hn(a4, ".vl-pad .mkh-dk-s0"),
    next: ko,
    pre: !0,
  },
  {
    key: "trang",
    anchor: { sel: ".vl-pad .mkh-dk-spage", side: "left" },
    text: (a4) =>
      "Kỹ năng vừa cài ở trang " +
      (a4.cai.page + 1) +
      ".\nChạm nút đổi trang tới khi số trên nút là " +
      (a4.cai.page + 1) +
      ".",
    when: (a4, a5) => mt(a5) && !!hn(a4, ".vl-pad .mkh-dk-spage"),
    done: (a4, a5) => !mt(a5),
    next: (a4, a5) => a5.setPage(a5.cai.page),
    pre: !0,
  },
  {
    key: "hud",
    anchor: (a4) => ({ sel: Rt(a4), side: "left" }),
    text: () =>
      "Kỹ năng vừa cài nằm ở nút này, chạm để ra chiêu.\nNút xoay vòng dưới ô to ẩn / hiện các ô kỹ năng.",
    when: (a4, a5) => !mt(a5) && !!hn(a4, Rt(a5)),
    last: !0,
  },
];
function Wt(a4) {
  let a5 = a4.ui || document.getElementById("ui"),
    { game: a6, bus: a7 } = a4,
    a8 = -1,
    a9 = 0,
    aa = !1,
    ab = 0,
    ac = 0,
    ad = {
      cai: null,
      page: () => {
        let av = a4.mobile && a4.mobile.pad;
        return av ? Math.min(3, Math.max(0, av.opt("padPage") | 0)) : 0;
      },
      setPage: (av) => {
        let aw = a4.mobile && a4.mobile.pad;
        aw && aw.setOpt("padPage", av);
      },
    },
    ae = (av) => pn.slice(a9, av + 1).filter((aw) => !aw.pre).length + (pn[av].pre ? 1 : 0),
    af = () => pn.slice(a9).filter((av) => !av.pre).length,
    ag = () => a6.guide && a6.guide.view,
    ah = () => a6.guide && a6.guide.book,
    ai = (av) => {
      let aw = pn[av];
      return !!aw && ((aw.done && aw.done(a5, ad)) || (!!aw.hit && av === a8 && aa));
    },
    aj = (av) => {
      let aw = pn[av];
      return (aw.when && !aw.when(a5, ad)) || (av !== a8 && aw.done && aw.done(a5, ad));
    };
  function ak() {
    a8 < 0 ||
      ((a8 = -1),
      clearInterval(ab),
      (ab = 0),
      document.removeEventListener("pointerdown", ap, !0),
      ag() && ag().hide(Xt));
  }
  function al(av) {
    let aw = av;
    for (; aw < pn.length && aj(aw);) aw++;
    if (aw >= pn.length) {
      ak();
      return;
    }
    (aw !== a8 && (aa = !1), (a8 = aw));
    let ax = pn[aw];
    ag().show(Xt, ax.text(ad), {
      anchor: typeof ax.anchor == "function" ? ax.anchor(ad) : ax.anchor,
      title: vo,
      no: ae(aw),
      total: af(),
      glow: !0,
      buttons: ax.last
        ? [{ label: fo, run: ak }]
        : [
            {
              label: po,
              run: () => {
                (ax.next && ax.next(a5, ad), al(a8 + 1));
              },
            },
            { label: go, run: ak },
          ],
      onClose: ak,
      onLost: () => (ai(a8) ? al(a8 + 1) : ak()),
    });
  }
  function am() {
    a8 >= 0 && ai(a8) && al(a8 + 1);
  }
  function ap(av) {
    let aw = pn[a8],
      ax = av.target;
    aw && aw.hit && ax instanceof Element && ax.closest(aw.hit) && (aa = !0);
  }
  function aq(av = 0) {
    ag() &&
      (ak(),
      (a9 = av),
      (ad.cai = null),
      al(av),
      !(a8 < 0) && ((ab = setInterval(am, ro)), document.addEventListener("pointerdown", ap, !0)));
  }
  function ar() {
    let av = ah();
    return Kt() && !!av && !(av.loaded && (av.done(E) || !av.listed.has(E) || !av.enabled()));
  }
  function as() {
    let av = ah();
    return !!(
      av &&
      av.loaded &&
      !a6.loading &&
      a2().length === 0 &&
      !a5.querySelector(".tci-wrap, .vl-alert, .lead-steps, .lead-btns, .lead-level") &&
      hn(a5, pn[0].anchor.sel)
    );
  }
  function au() {
    if (ac || a8 >= 0 || !ar()) return;
    let av = 0;
    ac = setInterval(() => {
      if (a8 >= 0 || !ar() || ++av > uo) {
        (clearInterval(ac), (ac = 0));
        return;
      }
      as() && (clearInterval(ac), (ac = 0), ah().mark(E) && aq(0));
    }, ho);
  }
  return (
    a7.on("scene:enter", au),
    a7.on("skill:pad-set", (av) => {
      a8 >= 0 && av && Number.isInteger(av.slot) && (ad.cai = { slot: av.slot, page: av.page | 0 });
    }),
    a7.on("skill:guide", (av) => {
      Kt() && aq(av && Number.isInteger(av.from) ? av.from : 0);
    }),
    au(),
    {
      start: aq,
      stop: ak,
      replay: () => aq(rt),
      get step() {
        return a8;
      },
      get key() {
        return a8 >= 0 ? pn[a8].key : "";
      },
    }
  );
}
var jt = (a4) => a3("/res/data/ico_jpg/icon_" + (a4 | 0) + ".jpg"),
  dt = {
    mota: "Chọn một biểu tượng kỹ năng đã học từ bảng bên trái, kéo biểu tượng đã chọn thả vào ô phím tắt tùy chọn bên phải để cài đặt kỹ năng.",
    chonO: "Hãy chạm chọn một ô bên phải trước",
    huongDan: "Hướng dẫn",
  },
  bo = -282,
  yo = -60,
  xo = (a4) => {
    let a5 = c.find((a6) => a6.id === a4);
    return { x: a5.x + bo, y: a5.y + yo, w: a5.w, h: a5.h };
  },
  Yt = Array.from({ length: 10 }, (a4, a5) => xo("s" + a5));
function qt(a4) {
  let { win: a5, ui: a6, game: a7, bus: a8, model: a9 } = a4,
    aa = t("div", "mvc-pane mvcb mvpt hidden");
  a5.el.append(aa);
  let ab = () => a4.pad(),
    ac = (aG) => (ab() ? ab().opt(aG) | 0 : 0),
    ad = () => 0,
    ae = () => a7.skillBar || null,
    af = -1;
  (g({ x: 200, y: 134, w: 880, h: 544, vao: aa }),
    xn(aa, "cb-trai", 210, 144, 350, 524),
    aa.append(u(t("div", "mvcb-phai"), { x: 570, y: 144, w: 500, h: 524 })),
    xn(aa, "cb-mota", 592, 163, 456, 132),
    An(aa, dt.mota, "mvcb-mota", 603, 176, 430, 100));
  let ag = Yt.map((aG, aH) => {
    let aI = u(t("div", "mvcb-o mvpt-o"), aG);
    ((aI.dataset.slot = String(aH)), (aI.dataset.vlTap = "1"));
    let aJ = t("img", "mvcb-o-hinh");
    return (
      (aJ.alt = ""),
      (aJ.draggable = !1),
      aI.append(
        t("div", "mvc-o-chon"),
        t("div", "mvcb-o-khung"),
        aJ,
        nt("mvcb-o-so", String((aH + 1) % 10)),
      ),
      y(aI, aG.w, aG.h, 6),
      aI.addEventListener("click", () => ap(aH)),
      p(aI, (aK) => {
        let aL = ah(aH),
          aM = aL && aL.known ? aL.known.def : null;
        return aM ? Ln(aI, a6.tipModel(aM, a9.known.get(aM.id) || null), aK) : null;
      }),
      aa.append(aI),
      { n: aI, ic: aJ }
    );
  });
  i({
    kieu: "nho-vang",
    chu: dt.huongDan,
    x: 920,
    y: 608,
    w: 130,
    vao: aa,
    onBam: () => a8.emit("skill:guide", { from: rt }),
  }).classList.add("mvpt-huong-dan");
  function ah(aG) {
    let aH = Y(ad(), aG),
      aI = ae();
    if (!aI) return null;
    if (aH.bar >= 0) return (aI.bar && aI.bar[aH.bar]) || null;
    let aJ = ac("padX" + aH.extra),
      aK = aJ > 0 && typeof aI.known == "function" ? aI.known(aJ) : null;
    return aK ? { known: aK } : null;
  }
  function ai(aG) {
    let aH = a7.items && typeof a7.items.def == "function" ? a7.items.def(aG) : null;
    return aH && aH.icon > 0 ? aH.icon : 0;
  }
  function aj(aG, aH) {
    (al(ak(aG), aH), aD());
  }
  function ak(aG) {
    let aH = Y(ad(), aG);
    return aH.bar >= 0 ? aH.bar : 10 + aH.extra;
  }
  function al(aG, aH) {
    V(ae(), ac, (aI, aJ) => ab() && ab().setOpt(aI, aJ), aG, aH);
  }
  function am(aG, aH) {
    let aI = ah(aG),
      aJ = aI && aI.known ? aI.known.def.id : 0;
    if (!(aJ > 0) || aG === aH) return;
    let aK = ah(aH),
      aL = aK && aK.known ? aK.known.def.id : 0,
      aM = ak(aG),
      aN = ak(aH);
    (aL > 0 && aM >= 10 ? (al(aM, aL), al(aN, aJ)) : (al(aN, aJ), aL > 0 && aN >= 10 && al(aM, aL)),
      aD());
  }
  function ap(aG) {
    if (ah(aG)) {
      ((af = aG), aj(aG, 0), aF());
      return;
    }
    ((af = af === aG ? -1 : aG), aF());
  }
  function aq(aG) {
    let aH = af;
    if ((aH < 0 && (aH = Yt.findIndex((aI, aJ) => !ah(aJ))), aH < 0)) {
      q(dt.chonO);
      return;
    }
    ((af = -1), aj(aH, aG), a8.emit("skill:pad-set", { slot: aH, page: ad() }), aF());
  }
  function ar() {
    let aG = ae(),
      aH = aG && typeof aG.coupleList == "function" ? aG.coupleList() : [],
      aI = [...(a9 && a9.known ? a9.known.values() : []), ...aH].filter(
        (aJ) => aJ.def.mode !== 2 && aJ.def.icon > 0,
      );
    return st(W(aI).map((aJ) => aJ.def));
  }
  let as = lt(aa, { ui: a6, model: a9, onCham: (aG) => aq(aG) }),
    au = 250,
    av = 8,
    aw = null;
  function ax(aG, aH) {
    let aI = document.elementFromPoint(aG, aH),
      aJ = aI && aI.closest ? aI.closest(".mvpt-o") : null;
    return aJ && aa.contains(aJ) ? Number(aJ.dataset.slot) : -1;
  }
  function ay() {
    let aG = (aH) => {
      (aH.stopPropagation(), aH.preventDefault());
    };
    (addEventListener("click", aG, !0),
      setTimeout(() => removeEventListener("click", aG, !0), 400));
  }
  function az() {
    (removeEventListener("pointermove", aA, !0),
      removeEventListener("pointerup", aB, !0),
      removeEventListener("pointercancel", aB, !0),
      aw && aw.bong && aw.bong.remove(),
      ag.forEach((aG) => aG.n.classList.remove("is-keo")),
      (aw = null));
  }
  function aA(aG) {
    if (!aw || aG.pointerId !== aw.id) return;
    let aH = aG.clientX - aw.x0,
      aI = aG.clientY - aw.y0;
    if (!aw.bong) {
      let aJ = performance.now() - aw.t0 >= au,
        aK = Math.hypot(aH, aI);
      if (
        aw.tuO >= 0 ? aK > av : aJ ? aK > 4 : Math.abs(aH) > av && Math.abs(aH) > 2 * Math.abs(aI)
      ) {
        let aL = (aw.src.querySelector("img") || aw.src).getBoundingClientRect(),
          aM = t("img", "mvpt-bong");
        ((aM.alt = ""),
          (aM.draggable = !1),
          (aM.src = jt(aw.icon)),
          (aw.w = aL.width * 1.4),
          (aw.h = aL.height * 1.4),
          (aM.style.width = aw.w + "px"),
          (aM.style.height = aw.h + "px"),
          document.body.append(aM),
          (aw.bong = aM),
          o(() => null));
      } else {
        !aJ && Math.abs(aI) > av && az();
        return;
      }
    }
    (aG.stopPropagation(),
      aG.preventDefault(),
      (aw.bong.style.left = aG.clientX - aw.w / 2 + "px"),
      (aw.bong.style.top = aG.clientY - aw.h + "px"),
      (aw.dich = ax(aG.clientX, aG.clientY)),
      ag.forEach((aN, aO) => aN.n.classList.toggle("is-keo", aO === aw.dich)));
  }
  function aB(aG) {
    if (!aw || aG.pointerId !== aw.id) return;
    let aH = aw;
    (az(),
      aH.bong &&
        (ay(),
        !(aG.type !== "pointerup" || aH.dich < 0) &&
          ((af = -1),
          aH.tuO < 0
            ? (aj(aH.dich, aH.skill), a8.emit("skill:pad-set", { slot: aH.dich, page: ad() }))
            : am(aH.tuO, aH.dich),
          aF())));
  }
  aa.addEventListener("pointerdown", (aG) => {
    aw && az();
    let aH =
      (aG.button || 0) === 0 && aG.target.closest ? aG.target.closest(".mvcb-ban, .mvpt-o") : null;
    if (!aH) return;
    let aI = aH.classList.contains("mvpt-o") ? Number(aH.dataset.slot) : -1,
      aJ = aI >= 0 ? ah(aI) : null,
      aK =
        aI >= 0
          ? aJ && aJ.known
          : ae() && typeof ae().known == "function"
            ? ae().known(Number(aH.dataset.skill))
            : null,
      aL = aK ? aK.def : null;
    !aL ||
      !(aL.icon > 0) ||
      ((aw = {
        id: aG.pointerId,
        tuO: aI,
        skill: aL.id,
        icon: aL.icon,
        x0: aG.clientX,
        y0: aG.clientY,
        t0: performance.now(),
        src: aH,
        bong: null,
        dich: -1,
        w: 0,
        h: 0,
      }),
      addEventListener("pointermove", aA, !0),
      addEventListener("pointerup", aB, !0),
      addEventListener("pointercancel", aB, !0));
  });
  let aC = 0;
  function aD() {
    (clearTimeout(aC), (aC = setTimeout(aF, 400)));
  }
  let aE = "";
  function aF() {
    if (aa.classList.contains("hidden")) return;
    let aG = [];
    ag.forEach((aJ, aK) => {
      let aL = ah(aK),
        aM = aL && aL.known ? aL.known : null,
        aN = aM ? aM.def.icon | 0 : aL ? ai(aL.itemId) : 0;
      if (
        (aM && aG.push(aM.def.id),
        aJ.n.classList.toggle("is-chon", aK === af),
        aJ.n.classList.toggle("is-co", aN > 0),
        aN > 0)
      ) {
        let aO = jt(aN);
        aJ.ic.getAttribute("src") !== aO && (aJ.ic.src = aO);
      } else aJ.ic.removeAttribute("src");
      aJ.n.setAttribute(
        "aria-label",
        "Ô\x20" + (aK + 1) + ":\x20" + (aM ? aM.def.name : aL ? "vật phẩm" : "trống"),
      );
    });
    let aH = ar(),
      aI = JSON.stringify([aH.map((aJ) => aJ.map((aK) => aK.id)), aG]);
    aI !== aE && ((aE = aI), as(aH, aG));
  }
  return (
    a8.on("skill:learned", aF),
    a8.on("settings:changed", (aG) => {
      aG &&
        typeof aG.key == "string" &&
        (aG.key.startsWith("padX") || aG.key === "padPage") &&
        aF();
    }),
    {
      el: aa,
      ve: aF,
      mo() {
        (aa.classList.remove("hidden"), (af = -1), (aE = ""), aF());
      },
      an() {
        (aa.classList.add("hidden"), clearTimeout(aC), az());
      },
      get dang() {
        return !aa.classList.contains("hidden");
      },
      get chon() {
        return af;
      },
      get trang() {
        return ad();
      },
    }
  );
}
var wo = a3("/art/program526/skin/ui.tse/"),
  To = a3("/art/program526/skin/sceneRes.tse/"),
  Co = wo + "ui.kungfu.ico.add.png",
  Pn = (a4) => a3("/res/data/ico_jpg/icon_" + (a4 | 0) + ".jpg"),
  mn = (a4) => String(a4).replace(/[\s:：]+$/, ""),
  Z = (a4) => F["StudyCanvas#" + a4],
  bn = (a4) => F["UpgradeCanvas#" + a4],
  Mn = {
    dieuKien: "Điều kiện",
    nangCap: "Nâng cấp",
    phimTat: "Cài đặt phím tắt",
    combo: "Cài đặt combo",
    cgTieuDe: "Cảnh Giới Võ Học",
    cg: [
      "Giang Hồ Tiểu Tốt",
      "Cao Thủ Võ Lâm",
      "Hành Hiệp Giang Hồ",
      "Nhất Đại Tôn Sư",
      "Vấn Thiên Tôn Sư",
      "Anh Hùng Thiên Hạ",
      "Cửu Ngũ Chí Tôn",
    ],
    nhom: ["Hành vi", "Học tập", "Hợp Luyện"],
  },
  Lo = [154, 229.7, 305.3, 381, 456.7, 532.3, 608],
  Zt = {
    1: [380, 154],
    2: [380, 323],
    3: [380, 492],
    4: [264, 211],
    5: [322, 270],
    6: [264, 380],
    7: [322, 439],
    8: [264, 549],
    9: [322, 608],
  };
Lo.forEach((a4, a5) => {
  Zt[10 + a5] = [448, a4];
});
var no = [
  { o: 2, g: [403.5, 209, 3, 101, "v"], m: [395, 308] },
  { o: 3, g: [403.5, 378, 3, 101, "v"], m: [395, 477] },
  { o: 4, g: [289, 179, 86, 18, "tl"], m: [279, 196] },
  { o: 5, g: [319, 236, 28, 20, "tr"], m: [337, 255] },
  { o: 6, g: [289, 348, 86, 18, "tl"], m: [279, 365] },
  { o: 7, g: [319, 405, 28, 20, "tr"], m: [337, 424] },
  { o: 8, g: [289, 517, 86, 18, "tl"], m: [279, 534] },
  { o: 9, g: [319, 574, 28, 20, "tr"], m: [337, 593] },
];
[211.8, 287.4, 363.1, 438.8, 514.4, 590.1].forEach((a4, a5) =>
  no.push({ o: 11 + a5, m: [463, a4] }),
);
var Eo = 5,
  Vt = 25,
  tt = {};
([154, 255, 355, 456, 556].forEach((a4, a5) => {
  tt[1 + a5] = [360, a4];
}),
  [203.4, 305.4, 407.4, 509.4, 608].forEach((a4, a5) => {
    tt[6 + a5] = [280, a4];
  }),
  [204, 305, 407, 508].forEach((a4, a5) => {
    tt[11 + a5] = [440, a4];
  }));
var ot = [];
([209, 309, 410, 510].forEach((a4, a5) =>
  ot.push({ o: 2 + a5, g: [383.5, a4, 3, 32, "v"], m: [375, a4 + 31] }),
),
  [188.4, 290.4, 392.4, 494.4, 593].forEach((a4, a5) =>
    ot.push({ o: 6 + a5, g: [303.5, a4 - 11.4, 52, 12, "tl"], m: [295, a4] }),
  ),
  ot.push(
    { o: 12, g: [463.5, 259, 3, 32, "v"], m: [455, 290] },
    { o: 14, g: [463.5, 462, 3, 32, "v"], m: [455, 493] },
  ));
var to = [254.5, 324.5, 394.5, 464.5],
  So = [211, 271, 388, 480, 597],
  oo = {};
for (let n = 1; n <= 20; n++) oo[n] = [to[(n - 1) % 4], So[Math.floor((n - 1) / 4)]];
var Io = to.map((a4, a5) => ({ o: 13 + a5, g: [a4 + 23.5, 445, 3, 23, "v"], m: [a4 + 15.5, 466] })),
  Oo = [
    [359, 165, 52],
    [359.5, 342, 51],
    [351, 551, 68],
  ],
  wn = [
    { id: P, chu: F["门派绝学"], nen: "nen-phai", pos: Zt, lines: no },
    { id: Q, chu: F["江湖绝学"], nen: "nen-gh", pos: tt, lines: ot },
    { id: R, chu: F["其他绝学"], nen: "nen-khac", pos: oo, lines: Io },
  ],
  Ft = 1,
  ht = 2;
function zt(a4) {
  return a4.tab === L || a4.id === B;
}
function Gn(a4, a5, a6, a7, a8, a9) {
  let aa = u(t("div", "mvc-i mvc-i-" + a5), { x: a6, y: a7, w: a8, h: a9 });
  return (a4.append(aa), aa);
}
function an(a4, a5, a6, a7, a8, a9, aa) {
  let ab = u(t("div", "mvc-t " + (a6 || ""), a5), { x: a7, y: a8, w: a9, h: aa });
  return (a4.append(ab), ab);
}
function Jt(a4, a5, a6, a7, a8, a9, aa) {
  let ab = an(a4, "", "mvc-nhe " + a6, a7, a8, a9, aa),
    ac = /^(.*?)(\d+)$/.exec(a5);
  return (ab.append(ac ? ac[1] : a5), ac && ab.append(t("span", "mvc-so", ac[2])), ab);
}
function Qt(a4, a5, a6, a7) {
  let a8 = u(t("div", "mvc-ten"), { x: a5, y: a6, w: a7, h: 27 }),
    a9 = v("", "the-chon");
  return (a8.append(a9), a4.append(a8), (aa) => w(a9, aa));
}
function Ln(a4, a5, a6) {
  let a7 = [{ chu: a5.name, mau: "rgb(255, 186, 47)" }];
  for (let a8 of a5.lines)
    a8.rule
      ? a7.push(
          {
            chu: a5.desc.map((a9) => a9.text).join(""),
            kieu: "mo-ta",
            mau: a5.desc[0] ? a5.desc[0].color : void 0,
          },
          { kieu: "ke" },
        )
      : a8.text && a8.text.trim() && a7.push({ chu: a8.text, kieu: "mo-ta", mau: a8.color });
  return l({ neo: a4, w: 400, dong: a7, xuyen: a6 });
}
function ce(a4) {
  let { bus: a5, game: a6 } = a4,
    a7 = a6 && a6.skillPanels;
  if (!a7) return;
  let a8 = D(
    a4.addStyle,
    ["css/skills.css", "css/m/vo-cong.css", "css/m/vo-cong-combo.css"],
    "kỹ năng",
  );
  a6.skillGuide = Wt(a4);
  let a9 = a7.ui,
    aa = a7.xinfa,
    ab = a9.model;
  a9.mTip = (aY, aZ) => o((b0) => Ln(aY, aZ, b0));
  let ac = (aY, aZ, b0) =>
      p(aY, (b1) => Ln(aY, a9.tipModel(aZ, ab.known.get(aZ.id) || b0 || null), b1)),
    ad = null,
    ae = null,
    af = null,
    ag = null,
    ah = null,
    ai = "",
    aj = new Map(),
    ak = new Map(),
    al = null,
    am = !1,
    ap = null,
    aq = null,
    ar = 0,
    as;
  function au() {
    ((ad = e({
      tieuDe: F["武功技能"],
      x: 180,
      y: 53,
      w: 920,
      h: 645,
      tieuDeW: 385,
      ten: "mvc-cs",
      onDong: () => aM(),
    })),
      (af = t("div", "mvc-pane")),
      ad.el.append(af),
      (ap = qt({
        win: ad,
        ui: a9,
        game: a6,
        bus: a5,
        model: ab,
        pad: () => a4.mobile && a4.mobile.pad,
      })),
      (aq = Bt({
        win: ad,
        ui: a9,
        game: a6,
        bus: a5,
        model: ab,
        pad: () => a4.mobile && a4.mobile.pad,
      })),
      a0(ad.el, 580, 540, 480, 128),
      (ae = f({
        ds: [...wn.map((b0) => b0.chu), Mn.phimTat, Mn.combo],
        x: 238,
        y: 86,
        buoc: 161,
        kieu: "ngang",
        vao: ad.el,
        onChon: (b0) => {
          ((ar = Math.max(0, b0 - wn.length + 1)),
            ar ? (as = void 0) : ((a9.tab = wn[b0].id), (a9.selectedId = 0)),
            aA());
        },
      })),
      (ae.nodes[wn.length].dataset.the = "phim-tat"),
      (ae.nodes[wn.length + 1].dataset.the = "combo"));
    let aY = x(y(u(t("button", "mvc-nut-cg"), { x: 1118, y: 645, w: 150, h: 35 }), 150, 35));
    ((aY.type = "button"),
      aY.append(t("span", "mvc-nut-cg-chu", F["武学境界"])),
      aY.addEventListener("click", () => {
        ((am = !am), av());
      }),
      ad.el.append(aY),
      (al = { nut: aY, el: t("div", "mvc-cg"), rows: [] }),
      Gn(al.el, "cg-nen", 1015, 89, 253, 546),
      an(al.el, Mn.cgTieuDe, "mvc-muc-chu mvc-giua", 1067, 102, 148, 27),
      A.forEach((b0, b1) => {
        let b2 = 145 + 64 * b1,
          b3 = Gn(al.el, "cg-o", 1025, 148.5 + 64 * b1, 47, 47),
          b4 = t("img", "mvc-cg-hinh");
        ((b4.alt = ""),
          (b4.draggable = !1),
          (b4.src = To + "ui.jingjie.j" + (b1 + 1) + ".png"),
          u(b4, { x: 1026, y: 149.5 + 64 * b1, w: 45, h: 45 }),
          al.el.append(b4));
        let b5 = an(al.el, Mn.cg[b1], "mvc-cg-ten", 1081, b2, 175, 27),
          b6 = an(
            al.el,
            F["KungFuLvCanvas#0"].replace("$0", String(b0)),
            "mvc-cg-can",
            1081,
            b2 + 27,
            175,
            27,
          );
        al.rows.push({ need: b0, o: b3, img: b4, ten: b5, can: b6 });
      }),
      (al.tong = an(al.el, "", "mvc-cg-tong mvc-giua", 1015, 598, 253, 27)));
    let aZ = u(t("div", "mvc-cg-clip"), { x: 1015, y: 89, w: 253, h: 546 });
    (aZ.append(al.el), ad.el.append(aZ));
  }
  function av() {
    if (!al) return;
    let aY = ab.totalLevel;
    (al.nut.classList.toggle("is-mo", am), al.el.classList.toggle("is-mo", am));
    for (let aZ of al.rows) {
      let b0 = aY >= aZ.need;
      ((aZ.o.className = "mvc-i mvc-i-cg-o" + (b0 ? "" : "-xam")),
        aZ.img.classList.toggle("is-xam", !b0),
        aZ.ten.classList.toggle("is-xam", !b0),
        aZ.can.classList.toggle("is-xam", !b0));
    }
    al.tong.textContent = F["KungFuLvCanvas#1"].replace("$0", String(aY));
  }
  function aw(aY, aZ) {
    let b0 = ab.known.get(aY.id) || null,
      b1 = a9.learnedIn(aY),
      b2 = u(
        t("div", "mvc-o" + (b1 ? "" : " is-xam") + (aY.id === a9.selectedId ? " is-chon" : "")),
        { x: aZ[0], y: aZ[1], w: 50, h: 50 },
      );
    ((b2.dataset.skill = String(aY.id)),
      (b2.dataset.vlTap = "1"),
      b2.append(t("div", "mvc-o-khung")));
    let b3 = t("img", "mvc-o-hinh");
    if (
      ((b3.alt = ""),
      (b3.draggable = !1),
      (b3.src = Pn(aY.icon)),
      b2.append(b3),
      (a9.tab !== R || aY.tab === N) && b2.append(t("span", "mvc-o-cap", a9.levelText(b0))),
      a9.canLevelUp(aY, b0))
    ) {
      let b4 = t("img", "mvc-o-cong");
      ((b4.alt = ""), (b4.src = Co), b2.append(b4));
    }
    return (
      b2.append(t("div", "mvc-o-chon")),
      y(b2, 50, 50, 8),
      b2.addEventListener("click", () => {
        (a9.setPick(b0 ? aY.id : 0), a9.selectedId !== aY.id && ((a9.selectedId = aY.id), aA()));
      }),
      ac(b2, aY, b0),
      b2
    );
  }
  function ax(aY, aZ) {
    let b0 = [];
    if (aY.g) {
      let [b1, b2, b3, b4, b5] = aY.g,
        b6 = t("div", "mvc-ke mvc-ke-" + b5 + (aZ ? " is-sang" : ""));
      (b5 === "v"
        ? u(b6, { x: b1, y: b2, w: b3, h: b4 })
        : b5 === "tl"
          ? u(b6, { x: b1 - 1.5, y: b2 - 1.5, w: b3 + 1.5, h: b4 + 1.5 })
          : u(b6, { x: b1, y: b2 - 1.5, w: b3 + 1.5, h: b4 + 1.5 }),
        b0.push(b6));
    }
    return (
      aY.m &&
        b0.push(
          u(t("div", "mvc-i mvc-i-mui-" + (aZ ? "vang" : "xam")), {
            x: aY.m[0],
            y: aY.m[1],
            w: 20,
            h: 10.5,
          }),
        ),
      b0
    );
  }
  function ay(aY, aZ, b0, b1) {
    aY.append(u(t("div", "mvc-nhan", b0), { x: aZ, y: 0, w: 80, h: 27 }));
    let b2 = u(t("div", "mvc-gt"), { x: aZ + 90, y: 0, w: 135, h: 27 });
    (b1 instanceof HTMLElement ? b2.append(b1) : (b2.textContent = b1), aY.append(b2));
  }
  function az(aY, aZ, b0, b1) {
    (an(af, aZ, "mvc-ngoc", 580, 549.5 + 40 * aY, 135, 27),
      k({
        x: 715,
        y: 548 + 40 * aY,
        w: 205,
        h: 30,
        chu: b0,
        mau: b1 ? "" : "rgb(255, 58, 58)",
        vao: af,
      }));
  }
  function aA() {
    if (!ad || !ad.mo) return;
    if (ar === Ft) {
      (aD(), ae.datChon(wn.length), aq.an(), ap.dang ? ap.ve() : ap.mo(), av());
      return;
    }
    if ((ap.an(), ar === ht)) {
      (aD(), ae.datChon(wn.length + 1), aq.dang ? aq.ve() : aq.mo(as), (as = void 0), av());
      return;
    }
    aq.an();
    let aY = Math.max(
        0,
        wn.findIndex((b4) => b4.id === a9.tab),
      ),
      aZ = wn[aY];
    ae.datChon(aY);
    let b0 = a9.tabSkills();
    b0.some((b4) => b4.id === a9.selectedId) || (a9.selectedId = b0.length > 0 ? b0[0].id : 0);
    let b1 = ab.defs.get(a9.selectedId),
      b2 = aY + "|" + b0.map((b4) => b4.id).join(",") + "|" + (aZ.id === R ? a9.selectedId : "");
    (b2 !== ai
      ? (aD(),
        (ai = b2),
        (ag = t("div", "mvc-cay")),
        (ag.style.display = "contents"),
        (ah = t("div", "mvc-ct")),
        (ah.style.display = "contents"),
        af.append(ag, ah),
        aE(aZ, b0, b1))
      : aF(aZ, b0),
      (ah.textContent = ""));
    let b3 = af;
    af = ah;
    try {
      let b4 = ab.defs.get(a9.selectedId);
      b4 && aG(b4, ab.known.get(b4.id) || null);
    } finally {
      af = b3;
    }
    av();
  }
  let aB = (aY) => {
      let aZ = ab.known.get(aY.id) || null;
      return (
        (a9.learnedIn(aY) ? 1 : 0) +
        "|" +
        (aZ ? 1 : 0) +
        "|" +
        a9.levelText(aZ) +
        "|" +
        (a9.canLevelUp(aY, aZ) ? 1 : 0) +
        "|" +
        (aY.id === a9.selectedId ? 1 : 0)
      );
    },
    aC = (aY) => aY !== void 0 && a9.learnedIn(aY);
  function aD() {
    ((af.textContent = ""), (ai = ""), (ag = null), (ah = null), aj.clear(), ak.clear());
  }
  function aE(aY, aZ, b0) {
    let b1 = af;
    af = ag;
    try {
      let b2 = Gn(af, aY.nen, 198, 132, 884, 548);
      if (aY.id === R) {
        let b3 = !!b0 && zt(b0);
        ((b3 || (b0 && !a9.learnedIn(b0) && !b0.book)) &&
          (b2.classList.add("is-gon"), Gn(af, "khac-bu", 569, 499, 504, 6)),
          b3 && Gn(af, "tang-bu", 952, 152, 110, 33),
          Oo.forEach(([b4, b5, b6], b7) =>
            an(af, Mn.nhom[b7], "mvc-muc-chu mvc-giua", b4 - 20, b5, b6 + 40, 27),
          ));
      }
      for (let b4 of aY.lines) {
        let b5 = aC(aZ.find((b7) => b7.showOrder === b4.o)),
          b6 = ax(b4, b5);
        (af.append(...b6), ak.set(b4, { lit: b5, els: b6 }));
      }
      for (let b7 of aZ) {
        let b8 = aY.pos[b7.showOrder];
        if (b8) {
          let b9 = aw(b7, b8);
          (af.append(b9), aj.set(b7.id, { ky: aB(b7), el: b9 }));
        }
      }
    } finally {
      af = b1;
    }
  }
  function aF(aY, aZ) {
    for (let b0 of aY.lines) {
      let b1 = aC(aZ.find((b3) => b3.showOrder === b0.o)),
        b2 = ak.get(b0);
      if (b2 && b2.lit !== b1 && b2.els.length > 0) {
        let b3 = ax(b0, b1);
        (b2.els[0].before(...b3),
          b2.els.forEach((b4) => b4.remove()),
          ak.set(b0, { lit: b1, els: b3 }));
      }
    }
    for (let b4 of aZ) {
      let b5 = aj.get(b4.id),
        b6 = b5 ? aB(b4) : "";
      if (b5 && b5.ky !== b6) {
        let b7 = aw(b4, aY.pos[b4.showOrder]);
        (b5.el.replaceWith(b7), aj.set(b4.id, { ky: b6, el: b7 }));
      }
    }
  }
  function aG(aY, aZ) {
    let b0 = a9.learnedIn(aY),
      b1 = zt(aY),
      b2 = aY.mode !== G,
      b3 = aY.tab === O,
      b4 = ab.up.get(aY.id) || null,
      b5 = b3 || !b4 || b4.top,
      b6 = u(t("div", "mvc-o" + (b0 || b1 ? "" : " is-xam")), { x: 580, y: 154, w: 50, h: 50 });
    b6.append(t("div", "mvc-o-khung"));
    let b7 = t("img", "mvc-o-hinh");
    if (
      ((b7.alt = ""),
      (b7.src = Pn(aY.icon)),
      b6.append(b7),
      af.append(b6),
      Qt(af, 640, 149, 320)(aY.name),
      !b1)
    ) {
      if (b0) {
        if ((Jt(af, bn(4) + (aZ ? aZ.level : 0), "mvc-cam mvc-giua", 958, 155.5, 97, 27), b4)) {
          let bb = a9.actions.level(),
            bc = b4.total - b4.train,
            bd = bn(7),
            be = "mvc-xanh";
          (bb <= b4.need
            ? (bd = bn(5))
            : (a9.actions.copper() < b4.copper || ab.zhenqi < bc) &&
              ((bd = bn(6).replace("$0", String(bb))), (be = "mvc-ngoc")),
            an(af, bd, be, 641, 176, 400, 27));
        }
      } else {
        let bf = a9.actions.level() >= aY.needLevel;
        (an(af, Z(bf ? 4 : 5), bf ? "mvc-xanh" : "mvc-do", 641, 176, 320, 27),
          Jt(af, Z(0), "mvc-cam mvc-giua", 973, 155.5, 67, 27));
      }
    }
    let b8 = d({ x: 580, y: 234, w: 485, h: 247, vao: af });
    ((b8.noi.style.position = "relative"), (b8.noi.style.width = "455px"));
    let b9 = [];
    if (!b1) {
      if (
        (b9.push([mn(Z(6)), Z(b2 ? 7 : 9)]),
        b2 && b9.push([mn(Z(8)), aY.scope === 1 ? Z(16) : Z(12)]),
        b0)
      ) {
        if (b5) b9.push([mn(bn(9)), mn(bn(8).replace(bn(9), ""))]);
        else {
          let bg = r({ x: 0, y: 9.5, w: 135, h: 8, giaTri: b4.train, toiDa: b4.total });
          b9.push([mn(bn(9)), bg.el]);
        }
      }
      b2 && b9.push([mn(Z(10)), String(aY.range)]);
    }
    for (let bh = 0; bh < b9.length; bh += 2) {
      let bi = t("div", "mvc-hang");
      (ay(bi, 0, b9[bh][0], b9[bh][1]),
        b9[bh + 1] && ay(bi, 230, b9[bh + 1][0], b9[bh + 1][1]),
        b8.noi.append(bi));
    }
    let ba = t("div", "mvc-sub");
    (ba.append(t("span", "", mn(b1 ? F["OtherCanvas#1"] : Z(11)))), b8.noi.append(ba));
    for (let bj of String(aY.desc || "").split("\x0a")) b8.noi.append(t("div", "mvc-mota", bj));
    (requestAnimationFrame(() => b8.capNhat()), !b1 && (b0 ? aI(aY, aZ, b4, b5, b3) : aH(aY)));
  }
  function aH(aY) {
    if (!aY.book) return;
    let aZ = a9.actions.level(),
      b0 = a9.actions.items(),
      b1 = b0 && b0.store ? b0.store.countOf(aY.book) : 0,
      b2 = aY.tab === N;
    (az(0, mn(Z(13)), String(aY.needLevel), aZ >= aY.needLevel),
      az(1, mn(Z(14)), b2 || b1 === 0 ? a9.bookName(aY) : "", b1 > 0),
      b2 && az(2, mn(Z(15)), String(aY.bangGong), !(aY.bangGong > a9.actions.guildGong())));
    let b3 = b0 && b0.def ? b0.def(aY.book) : void 0,
      b4 = b3 && b3.icon > 0 ? b3.icon : aY.bookIcon;
    if (b4 > 0) {
      let b5 = s({
        x: 965,
        y: 548,
        hinh: Pn(b4),
        so: b1 > 1 ? b1 : "",
        tat: b1 === 0,
        nhan: a9.bookName(aY),
        onBam: () => a9.showItemTip(aY.book, b5.el),
        onGiu: () => a9.showItemTip(aY.book, b5.el),
        vao: af,
      });
    }
    i({
      chu: Z(3),
      kieu: "nho-vang",
      x: 930,
      y: 618,
      w: 130,
      h: 40,
      tat: b1 === 0,
      vao: af,
      onBam: () => a9.actions.learn(aY),
    }).classList.add("mvc-nut-hoc");
  }
  function aI(aY, aZ, b0, b1, b2) {
    if (
      (Gn(af, "muc", 580, 510, 480, 29),
      an(af, Mn.dieuKien, "mvc-muc-chu mvc-giua", 760, 511, 120, 27),
      b2)
    )
      return;
    let b3 = a9.actions.level(),
      b4 = a9.actions.copper(),
      b5 = b0 ? b0.total - b0.train : 0;
    if (
      (az(0, mn(Z(13)), b1 ? "0" : String(b0.need), b1 || b3 >= b0.need),
      az(1, mn(bn(2)), b1 ? "0" : String(b0.copper), b1 || b4 >= b0.copper),
      az(2, mn(bn(3)), b1 ? "0" : String(b5), b1 || ab.zhenqi >= b5),
      i({
        chu: Mn.nangCap,
        kieu: "nho-vang",
        x: 930,
        y: 578,
        w: 130,
        h: 40,
        tat: b1,
        vao: af,
        khe: { y: 14 },
        onBam: () => a9.actions.upgrade(aY.id, a9.useItem),
      }),
      b1)
    )
      a9.useItem = !1;
    else {
      let b6 = j({
        chu: "",
        x: 930,
        y: 620,
        bat: a9.useItem,
        khe: { y: 14 },
        vao: af,
        onDoi: (ba) => {
          a9.useItem = ba;
        },
      });
      b6.el.classList.add("mvc-tick");
      let b7 = F["使用武功升级丹"].split("\x20"),
        b8 = Math.ceil(b7.length / 2),
        b9 = b6.el.querySelector(".mk-tick-chu");
      [b7.slice(0, b8), b7.slice(b8)]
        .filter((ba) => ba.length)
        .forEach((ba) => b9.append(v(ba.join("\x20"), "tick-don")));
    }
  }
  function aJ() {
    if (a8.hong()) {
      a8.bao(a4.ui || document.getElementById("ui"), aJ);
      return;
    }
    ((aL = !1), ad || au(), (a9.panelOpen = !0), ad.hien(), aA());
  }
  let aK = () => !!document.querySelector(".cp-char.kf-on:not(.hidden)"),
    aL = !1;
  a9.giuChon = () => aL && aK();
  function aM() {
    ((ar = 0),
      (a9.tab = P),
      (a9.selectedId = 0),
      aq && (aq.an(), ap.an()),
      (a9.panelOpen = !1),
      a9.hideTip(),
      (aL = a9.pickId > 0 && aK()),
      aL || a9.setPick(0),
      ad && ad.an());
  }
  ((a9.togglePanel = () => {
    ad && ad.mo ? aM() : aJ();
  }),
    (a9.openCombo = (aY) => {
      ((ar = ht), (as = aY), !ad || !ad.mo ? aJ() : aA());
    }),
    (a9.openPhimTat = () => {
      ((ar = Ft), !ad || !ad.mo ? aJ() : aA());
    }),
    a5.on("skill:phim-tat", () => a9.openPhimTat()),
    a5.on("pkchain:open", (aY) =>
      a9.openCombo(aY && Number.isInteger(aY.chain) ? aY.chain : void 0),
    ),
    a5.on("pkchain:close", () => {
      ar === ht && ad && ad.mo && aM();
    }),
    (a9.openAt = (aY) => {
      let aZ = ab.defs.get(aY),
        b0 = aZ ? C(aZ) : 0;
      b0 && ((a9.tab = b0), (a9.selectedId = aY), (ar = 0), aJ());
    }));
  let aN = a9.refresh.bind(a9),
    aO = a1(aA);
  ((a9.refresh = () => {
    (aN(), aO());
  }),
    (a9.refreshDetail = aO),
    (a9.flyToBar = (aY, aZ) => {
      let b0 = ab.defs.get(aY),
        b1 = af && af.querySelector('.mvc-o[data-skill="' + aY + "\x22]"),
        b2 = a4.mobile && a4.mobile.pad,
        b3 = null;
      for (let b8 = 0; b2 && !b3 && b8 < X; b8++)
        b3 = b2.ctl["s" + b8] && Y(b2.page(), b8).bar === aZ - 1 ? b2.ctl["s" + b8].el : null;
      if (!b0 || !b1 || !b3) return;
      let b4 = b1.getBoundingClientRect(),
        b5 = b3.getBoundingClientRect();
      if (b4.width <= 0 || b5.width <= 0) return;
      let b6 = t("div", "skill-fly"),
        b7 = t("img", "skill-icon");
      ((b7.alt = ""),
        (b7.draggable = !1),
        (b7.src = Pn(b0.icon)),
        b6.append(b7, t("span", "skill-key", String(aZ % 10))),
        Object.assign(b6.style, {
          position: "fixed",
          left: b4.left + "px",
          top: b4.top + "px",
          width: b4.width + "px",
          height: b4.height + "px",
          zIndex: "100000",
        }),
        Object.assign(b7.style, { width: b4.width + "px", height: b4.height + "px" }),
        document.body.append(b6),
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            b6.style.transform =
              "translate(" +
              Math.round(b5.left - b4.left) +
              "px, " +
              Math.round(b5.top - b4.top) +
              "px)";
          }),
        ),
        setTimeout(() => b6.remove(), 4100));
    }));
  let aP = null,
    aQ = 0,
    aR = !1,
    aS = "",
    aT = (aY) => aY.map((aZ) => aZ.def.id).join(",");
  function aU() {
    let aY = e({
        tieuDe: F["心法修炼"],
        x: 420,
        y: 160,
        w: 440,
        h: 445,
        tieuDeW: 288,
        ten: "mvc-tp",
        onDong: () => aX(!1),
      }),
      aZ = aY.el;
    (Gn(aZ, "tp-nen", 438, 200.5, 404, 326),
      an(
        aZ,
        F["打坐时您不但可以获得经验与真气收益，还可以选择修炼一种心法，增加熟练度"],
        "mvc-vang mvc-giua mvc-xuong",
        465,
        212,
        351,
        54,
      ),
      an(
        aZ,
        F["XinfaPanel#请在本处选择一种心法"].replace(/<br>/g, "\x20"),
        "mvc-muc-chu mvc-giua",
        519,
        276,
        242,
        27,
      ));
    let b0 = Qt(aZ, 489, 314, 190);
    an(aZ, F["当前层数"] + ":", "mvc-ngoc mvc-nhe", 499, 342.5, 85, 27);
    let b1 = an(aZ, "", "mvc-vang mvc-nhe", 584, 342.5, 95, 27),
      b2 = s({ x: 688, y: 313, vao: aZ });
    p(b2.el, (ba) => {
      let bb = aV();
      return bb ? Ln(b2.el, a9.tipModel(bb.def, ab.known.get(bb.def.id) || bb), ba) : null;
    });
    let b3 = x(y(u(t("button", "mvc-tp-mo"), { x: 750, y: 313, w: 22, h: 59 }), 22, 59, { x: 4 }));
    ((b3.type = "button"),
      b3.setAttribute("aria-label", F["XinfaPanel#心法层数"].replace("$0", "").trim()),
      b3.addEventListener("click", () => {
        ((aR = !aR), aW());
      }),
      aZ.append(b3));
    let [b4, b5] = F["XinfaPanel#武功或心法的熟练度"].split("</u></font>"),
      b6 = u(t("div", "mvc-tp-note"), { x: 450, y: 413, w: 380, h: 102 });
    b6.append(t("div", "mvc-cam-dam", F["温馨提示"] + ":"));
    let b7 = t("div", "mvc-tp-note-than");
    (b7.append(t("span", "", F["当"] + "\x20"), t("span", "mvc-cam", b4), t("span", "", b5)),
      b6.append(b7),
      (b6.dataset.vlTap = "1"),
      b6.addEventListener("click", () => {
        let ba = (bb, bc) =>
          F[bb]
            .split("<br>")
            .filter(Boolean)
            .map((bd) => ({ chu: bd, mau: bc }));
        l({
          neo: b6,
          w: 420,
          dong: [
            ...ba("XinfaPanel#武功层数信息", "var(--mk-vang)"),
            ...ba("XinfaPanel#武功熟练度信息", "var(--mk-xanh)"),
            ...ba("XinfaPanel#武功熟练度信息2", "var(--mk-cam)"),
          ],
        });
      }),
      aZ.append(b6));
    let b8 = i({
      chu: F["确定"],
      kieu: "nho-vang",
      x: 495,
      y: 545,
      w: 120,
      h: 40,
      vao: aZ,
      onBam: () => {
        let ba = aV();
        (ba && aa.actions.pick(ba.def.id), aX(!1));
      },
    });
    i({ chu: F["取消"], kieu: "nho", x: 665, y: 545, w: 120, h: 40, vao: aZ, onBam: () => aX(!1) });
    let b9 = t("div", "mvc-tp-menu hidden");
    (aZ.append(b9), (aP = { w: aY, ten: b0, cap: b1, o: b2, moBtn: b3, ok: b8, menu: b9 }));
  }
  function aV() {
    return aa.list().find((aY) => aY.def.id === aQ) || null;
  }
  function aW() {
    if (!aP || !aP.w.mo) return;
    let aY = aa.list(),
      aZ = aV();
    if (
      (aP.ten(aZ ? aZ.def.name : ""),
      (aP.cap.textContent = aZ ? aa.levelText(aZ) : ""),
      aP.o.datDo({ hinh: aZ ? Pn(aZ.def.icon) : "", nhan: aZ ? aZ.def.name : "" }),
      aP.ok.datTat(!aZ),
      aP.moBtn.classList.toggle("is-mo", aR),
      aP.menu.classList.toggle("hidden", !aR),
      (aP.menu.textContent = ""),
      aR)
    ) {
      let b0 = Math.max(1, Math.ceil(aY.length / 4)),
        b1 = Math.min(b0, Eo),
        b2 = b0 > b1 ? 290 + Vt : 290,
        b3 = h({ x: 779, y: 303, w: b2, h: 10 + 70 * b1, kieu: "toi" });
      aP.menu.append(b3.el || b3);
      let b4 = d({
        x: 779,
        y: 303,
        w: 290,
        h: 10 + 70 * b1,
        thanh: { x: 290, y: 0, w: Vt, h: 10 + 70 * b1 },
        vao: aP.menu,
      });
      (b4.el.classList.add("mvc-tp-cuon"),
        (b4.noi.style.position = "relative"),
        (b4.noi.style.height = 10 + 70 * b0 + "px"),
        aY.forEach((b5, b6) => {
          let b7 = s({
            x: 10 + 70 * (b6 % 4),
            y: 10 + 70 * Math.floor(b6 / 4),
            hinh: Pn(b5.def.icon),
            so: aa.levelText(b5),
            chon: b5.def.id === aQ,
            nhan: b5.def.name,
            khe: 10,
            vao: b4.noi,
            onBam: () => {
              ((aQ = b5.def.id), (aR = !1), aW());
            },
          });
          ac(b7.el, b5.def, b5);
        }),
        requestAnimationFrame(() => b4.capNhat()));
    }
  }
  function aX(aY) {
    let aZ = aY !== aa.open;
    if (((aa.open = aY), (aR = !1), a9.hideTip(), aY)) {
      (aP || aU(), aP.w.hien());
      let b0 = aa.list(),
        b1 = b0.find((b2) => b2.def.id === ab.mental);
      ((aQ = b1 ? b1.def.id : b0.length > 0 ? b0[0].def.id : 0), (aS = aT(b0)), aW());
    } else aP && aP.w.an();
    aZ && aa.actions.sound && aa.actions.sound(aY);
  }
  ((aa.toggle = () => aX(!(aP && aP.w.mo))),
    (aa.setOpen = (aY) => aX(aY)),
    (aa.refresh = (aY = !1) => {
      if (!aP || !aP.w.mo) return;
      let aZ = aa.list(),
        b0 = aT(aZ);
      ((aY || b0 !== aS) && ((aS = b0), (aQ = aZ.length > 0 ? aZ[0].def.id : 0)), aW());
    }),
    a5.on("net:state", (aY) => {
      aY && aY.state === "closed" && (ad && ad.mo && aM(), aP && aP.w.mo && aX(!1));
    }));
}
export { Ln as a, ce as b };
