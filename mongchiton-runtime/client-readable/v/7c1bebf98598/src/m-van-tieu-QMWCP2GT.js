import { a as d, b as e } from "./chunk-CFUF5SHC.js";
import { a as f, b as g } from "./chunk-TGBCKXVX.js";
import {
  A as h,
  B as i,
  C as j,
  D as l,
  F as m,
  K as n,
  ba as o,
  p,
  q as s,
  r as t,
  t as u,
  u as w,
  z as x,
} from "./chunk-L26IDQ3S.js";
import { J as y, K as z, M as A, b as B, c as D, h as E, i as F } from "./chunk-NIOVY62M.js";
import "./chunk-BL6TMPPL.js";
import "./chunk-7TBP35M4.js";
import "./chunk-2VQ6R7QO.js";
import "./chunk-CFPO2GHV.js";
import {
  $ as G,
  A as H,
  B as I,
  C as J,
  D as K,
  E as L,
  F as M,
  G as N,
  Ga as O,
  H as P,
  I as R,
  J as T,
  K as V,
  M as W,
  N as X,
  O as Y,
  P as Z,
  Q as a0,
  R as a1,
  S as a2,
  T as a3,
  U as a4,
  V as a5,
  W as a6,
  X as a7,
  Y as a8,
  Z as a9,
  _ as aa,
  aa as ab,
  ba as ac,
  ca as ad,
  da as af,
  ea as ag,
  fa as ah,
  ha as ai,
  ia as aj,
  ja as ak,
  k as al,
  l as am,
  la as ao,
  m as ap,
  n as aq,
  na as ar,
  o as as,
  oa as au,
  p as av,
  pa as aw,
  q as ax,
  qa as ay,
  qb as az,
  r as aA,
  ra as aB,
  s as aC,
  t as aD,
  u as aE,
  v as aF,
  va as aG,
  w as aH,
  x as aI,
  xa as aJ,
  y as aK,
  ya as aL,
  z as aM,
  za as aN,
} from "./chunk-D3YG72IE.js";
import { d as aO } from "./chunk-6R4OMS7L.js";
import "./chunk-5WUPSKXB.js";
import "./chunk-7POM45SP.js";
import "./chunk-PZ4QCT6Y.js";
import "./chunk-PYORAQIA.js";
import { L as aP } from "./chunk-MBGQJ7I7.js";
import "./chunk-QNC2KIPX.js";
import { i as aQ } from "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import { A as aR, x as aS } from "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var zn = ["self", "guild", "upgrade"],
  oe = [330, 330, 184],
  It = null;
function ae() {
  return (
    It ||
      (It = new Promise((aT) => {
        let aU = document.createElement("link");
        ((aU.rel = "stylesheet"),
          (aU.href = aR("css/m/van-tieu.css")),
          (aU.onload = () => aT(!0)),
          (aU.onerror = () => aT(!1)),
          document.head.appendChild(aU));
      })),
    It
  );
}
var _ = (aT) => String(aT).replace(/[:：\s]+$/, ""),
  q = (aT) => az(aT),
  ie = (aT) => (aT.icon > 0 ? aS("/res/data/ico_jpg/icon_" + Math.floor(aT.icon) + ".jpg") : "");
function b(aT, aU, aV, aW, aX, aY, aZ) {
  let b0 = s(p("div", "vtm-t " + (aV || ""), aU), { x: aW, y: aX, w: aY, h: aZ });
  return (aT.append(b0), b0);
}
function S(aT, aU, aV, aW, aX, aY) {
  let aZ = s(p("div", "vtm-i vtm-i-" + aU), { x: aV, y: aW, w: aX, h: aY });
  return (aT.append(aZ), aZ);
}
function U(aT, aU, aV, aW, aX, aY) {
  return b(aT, aU, "vtm-giua " + (aV || ""), aW - aY / 2, aX, aY, 27);
}
function v(aT, aU, aV, aW, aX, aY, aZ, b0 = "") {
  let b1 = s(p("div", "vtm-o " + b0), { x: aU, y: aV, w: aW, h: aX }),
    b2 = p("span", "vtm-o-nhan", aY),
    b3 = p("span", "vtm-o-so", aZ == null ? "" : String(aZ));
  return (
    b1.append(b2, b3),
    aT.append(b1),
    { e: b1, l: b2, v: b3, dat: (b4) => (b3.textContent = String(b4)) }
  );
}
function Nt(aT, aU, aV, aW, aX) {
  let aY = o({
    x: aV,
    y: aW,
    hinh: ie(aU),
    so: aU.count > 1 ? aU.count : "",
    nhan: aU.name,
    onBam: aX,
  });
  return (aO(aY.el, () => aU), aT.append(aY.el), aY);
}
function se(aT) {
  let aU = aT.el.querySelector(".mk-cs-tieu-de .mk-chu");
  aU && e(aU, 28, 16);
}
function Jn(aT, aU, aV, aW) {
  let aX = x({ ten: "vtm " + aT, an: !0 });
  ((aX.dataset.stack = "modal"), (aX.style.zIndex = "54"), aX.append(p("div", "mk-che")));
  let aY = u(w(p("button", "mk-close"), 80, 80));
  ((aY.type = "button"),
    aY.setAttribute("aria-label", "Đóng"),
    s(aY, { x: aU, y: aV, w: 80, h: 80 }));
  let aZ = {
    el: aX,
    get mo() {
      return !aX.classList.contains("hidden");
    },
    hien() {
      (aX.classList.remove("hidden"), aQ(aX));
    },
    an() {
      aZ.mo && (aX.classList.add("hidden"), aW && aW());
    },
    gan(...b0) {
      (aX.append(...b0), aX.append(aY));
    },
  };
  return (aY.addEventListener("click", () => aZ.an()), aZ);
}
function wt(aT, aU) {
  let aV = b(aT, "", "vtm-gia-tri", aU.val.x, aU.val.y, aU.val.w, 27),
    aW = s(p("button", "vtm-hit"), aU.hit);
  ((aW.type = "button"), aT.append(aW));
  let aX = s(p("div", "vtm-ds hidden"), { x: aU.ds.x, y: aU.ds.y, w: aU.ds.w, h: 138 }),
    aY = d({ x: 0, y: 0, w: aU.ds.w, h: 138 });
  aX.append(aY.el);
  let aZ = () => !aX.classList.contains("hidden"),
    b0 = () => aX.classList.add("hidden");
  return (
    aW.addEventListener("click", () => {
      (aX.classList.toggle("hidden"), aZ() && aY.capNhat());
    }),
    {
      val: aV,
      ds: aX,
      dong: b0,
      mo: aZ,
      dat(b1, b2) {
        (b0(),
          (aY.noi.textContent = ""),
          b1.forEach((b3, b4) => {
            let b5 = p(
              "button",
              "vtm-ds-dong" + (b3.dim ? " is-dim" : "") + (b4 === b2 ? " is-chon" : ""),
              b3.label,
            );
            ((b5.type = "button"),
              b5.addEventListener("click", () => {
                (b0(), aU.onChon(b4));
              }),
              aY.noi.append(b5));
          }),
          (aV.textContent = b1[b2] ? b1[b2].label : ""));
      },
    }
  );
}
async function fe(aT) {
  let aU = aT.game && aT.game.partytaskM;
  if (!aU) return;
  await Promise.all([ae(), f()]);
  let { store: aV, env: aW } = aU,
    aX = "self",
    aY = h({
      tieuDe: al,
      x: 153,
      y: 35,
      w: 969,
      h: 664,
      tieuDeW: 385,
      ten: "vtm vtm-win",
      onDong: () => ba(),
    });
  j({ x: 163, y: 115, w: 949, h: 499, vao: aY.el });
  let aZ = i({
    ds: [am, ap, aq],
    x: 215,
    y: 67,
    buoc: 331,
    vao: aY.el,
    onChon: (br) => b9(zn[br]),
  });
  aZ.nodes.forEach((br, bs) => {
    br.style.width = oe[bs] + "px";
  });
  let b0 = [];
  function b1(br, bs, bu) {
    let bv = z(br);
    return (bv.img.classList.add("vtm-anim"), s(bv.img, { x: bs - 143, y: bu - 88 }), bv);
  }
  function b2(br) {
    let bs = p("div", "vtm-pane hidden");
    (aY.el.append(bs), S(bs, "nen-ca", 172.5, 124, 930, 481));
    let bu = b1("yunbiao", 417.5, 243.5);
    (bs.append(bu.img),
      U(bs, X, "vtm-xanh", 418, 322, 430),
      U(bs, _(aI), "vtm-muc", 418, 379, 200));
    let bv = v(bs, 183, 416, 140, 39, _("SL:"), "", "vtm-o--cam"),
      bw = v(bs, 328, 416, 179, 39, _(aK), "", "vtm-o--cam"),
      bx = v(bs, 512, 416, 140, 39, _(aM), "", "vtm-o--cam");
    U(bs, H, "vtm-muc", 418, 465, 200);
    let by = d({ x: 183, y: 499, w: 439, h: 100, thanh: !0 });
    (by.el.classList.add("vtm-phat"),
      bs.append(by.el),
      S(bs, "o-chon", 672, 125, 300, 65),
      S(bs, "mui-vang", 942.5, 133.5, 23, 12),
      S(bs, "mui-ngoc", 942, 167, 24, 13),
      b(bs, "", "vtm-nhan", 672, 126, 130, 27).append(t(_(av), "vt-nhan")),
      b(bs, "", "vtm-nhan", 672, 160, 130, 27).append(t(_(ax), "vt-nhan")));
    let bz = 0,
      bA = 0,
      bB = wt(bs, {
        hit: { x: 802, y: 125, w: 170, h: 31 },
        val: { x: 812, y: 126, w: 122 },
        ds: { x: 802, y: 158, w: 170 },
        onChon: (bJ) => {
          ((bz = bJ), (bA = 0), bI());
        },
      }),
      bC = wt(bs, {
        hit: { x: 802, y: 159, w: 170, h: 31 },
        val: { x: 812, y: 160, w: 122 },
        ds: { x: 802, y: 192, w: 170 },
        onChon: (bJ) => {
          ((bA = bJ), bI());
        },
      });
    (m({
      chu: aA,
      kieu: "to",
      x: 977,
      y: 125,
      w: 125,
      h: 63,
      vao: bs,
      onBam: () => {
        let bJ = bH();
        bJ && bJ.line[bA] && bc.xem(bJ.line[bA].scene);
      },
    }).classList.add("vtm-nut-2"),
      U(bs, _(aC), "vtm-ngoc", 887, 193, 300));
    let bD = [
        v(bs, 672, 225, 430, 32, N, "", "vtm-o--dk"),
        v(bs, 672, 257, 430, 32, _(P), "", "vtm-o--dk"),
        v(bs, 672, 289, 430, 32, _(R), "", "vtm-o--dk"),
      ],
      bE = U(bs, _(aD), "vtm-ngoc", 887, 326, 360),
      bF = [
        v(bs, 672, 358, 212, 32, _(T), "", "vtm-o--th"),
        v(bs, 889, 358, 212, 32, aL, "", "vtm-o--th"),
        v(bs, 672, 395, 213, 32, af, "", "vtm-o--th"),
        v(bs, 890, 395, 212, 32, _(V), "", "vtm-o--th"),
      ];
    (S(bs, "o-thuong", 682, 437, 413, 158.5), U(bs, W, "vtm-vang", 887, 437, 410));
    let bG = p("div", "vtm-mon");
    (bs.append(bG), bs.append(bC.ds, bB.ds));
    function bH() {
      let bJ = aV.carts[br];
      return bJ ? bJ.carts[bz] : null;
    }
    function bI() {
      let bJ = aV.carts[br];
      if ((bB.dong(), bC.dong(), !bJ || bJ.carts.length === 0)) return;
      bz = Math.min(bz, bJ.carts.length - 1);
      let bK = bJ.carts[bz];
      (bB.dat(
        bJ.carts.map((bM) => ({ label: bM.name, dim: !bM.enable })),
        bz,
      ),
        (bA = Math.min(bA, Math.max(0, bK.line.length - 1))),
        bC.dat(
          bK.line.map((bM) => ({ label: bM.name, dim: bM.level > aW.level() })),
          bA,
        ),
        bu.set(bK.id),
        bv.dat(bK.hp),
        bw.dat(bK.recover),
        bx.dat(bK.speed),
        (by.noi.textContent = ""));
      let bL = (bM, bN) => {
        let bO = p("div", "vtm-phat-dong" + (bN ? " vtm-do" : ""), bM);
        by.noi.append(bO);
      };
      (bL("" + I + bK.punish + J),
        bL(K),
        bL(L),
        bL(M, !0),
        by.capNhat(),
        bD[0].dat("Cấp " + bK.needLevel + " trở lên"),
        bD[1].dat(q(bK.deposit)),
        bD[2].dat(bK.needGong),
        (bE.textContent = ""),
        bE.append(...(bJ.vll ? [Z, p("span", "vtm-xanh", Y)] : [_(aD)])),
        bF[0].dat(q(bK.rewardExp)),
        bF[1].dat(bK.rewardGong),
        bF[2].dat(q(bK.rewardCopper)),
        bF[3].dat(bK.rewardQi),
        (bG.textContent = ""),
        bK.goods.forEach((bM, bN) =>
          Nt(bG, bM, 683 + (bN % 6) * 70, 469 + Math.floor(bN / 6) * 65.5),
        ),
        aX === b3(br) && b8.datTat(!bK.enable));
      for (let bM of bs.querySelectorAll(".vtm-gia-tri, .vtm-o-nhan")) e(bM, 18, 13);
    }
    return {
      P: bs,
      ve: bI,
      anim: bu,
      nhan() {
        let bJ = bH();
        bJ && bJ.line[bA] && aV.accept(br, bJ.id, bJ.line[bA].scene);
      },
      khoa() {
        let bJ = bH();
        return !bJ || !bJ.enable;
      },
      hien(bJ) {
        (bs.classList.toggle("hidden", !bJ), bu.play(bJ), bJ && (aV.needCarts(br), bI()));
      },
    };
  }
  let b3 = (br) => (br === E ? "self" : "guild");
  function b4() {
    let br = p("div", "vtm-pane hidden");
    (aY.el.append(br), S(br, "nen-nc", 172.5, 219, 930, 386));
    let bs = b1("shengji", 417.5, 365.5);
    br.append(bs.img);
    let bu = b(br, "", "vtm-giua", 268, 211, 300, 36);
    bu.append(t("", "vt-xe"));
    let bv = 0;
    b(br, "", "vtm-nhan", 672, 131.5, 100, 27).append(t(a3, "vt-nhan"));
    let bw = n({ x: 777, y: 130, w: 190, h: 30, goiY: a9, toiDa: 12, vao: br });
    (bw.input.addEventListener("keydown", (bE) => bE.stopPropagation()),
      bw.input.setAttribute("aria-label", a3),
      m({
        chu: a4,
        kieu: "nho",
        x: 972,
        y: 125,
        vao: br,
        khe: { y: 5 },
        onBam: () => {
          let bE = aV.upgrade ? aV.upgrade.rows : [],
            bF = bw.input.value.trim().normalize("NFC");
          bE[bv] &&
            (bF === ""
              ? aW.alert([{ text: ac }])
              : [...bF].length < 2
                ? aW.alert([{ text: ad }])
                : aV.rename(bE[bv].id, bF));
        },
      }),
      b(br, "", "vtm-nhan", 672, 176.5, 100, 27).append(t(a5, "vt-nhan")),
      S(br, "o-nc", 777, 175, 190, 31));
    let bx = wt(br, {
      hit: { x: 777, y: 175, w: 190, h: 31 },
      val: { x: 787, y: 176.5, w: 150 },
      ds: { x: 787, y: 208, w: 170 },
      onChon: (bE) => {
        ((bv = bE), (bw.input.value = ""), bD());
      },
    });
    (m({
      chu: aq,
      kieu: "nho",
      x: 972,
      y: 170,
      vao: br,
      khe: { y: 5 },
      onBam: () => aV.upgradeCart(),
    }),
      U(br, a6, "vtm-muc", 888, 230, 200));
    let by = v(br, 682, 267, 202, 39, aa, "", "vtm-o--cam"),
      bz = v(br, 889, 267, 202, 39, G, "", "vtm-o--cam"),
      bA = v(br, 682, 311, 410, 39, ab, "", "vtm-o--cam");
    U(br, a7, "vtm-muc", 888, 360, 200);
    let bB = [0, 1, 2, 3, 4].map((bE) =>
        v(br, 682, 397 + 40.4 * bE, 410, 35.4, "", "", "vtm-o--gia"),
      ),
      bC = b(br, a8, "vtm-giua vtm-do-vien", 248, 489, 339, 27);
    br.append(bx.ds);
    function bD() {
      let bE = aV.upgrade ? aV.upgrade.rows : [];
      if ((bx.dong(), bE.length === 0)) return;
      bv = Math.min(bv, bE.length - 1);
      let bF = bE[bv];
      (bx.dat(
        bE.map((bG) => ({ label: bG.name, dim: !bG.enable })),
        bv,
      ),
        bs.set(bF.id),
        (bu.firstChild.textContent = bF.name),
        (bu.firstChild.dataset.t = bF.name),
        document.activeElement !== bw.input &&
          bw.input.value === "" &&
          (bw.input.placeholder = bF.nick || a9),
        by.dat(bF.hp),
        bz.dat(bF.speed),
        bA.dat(bF.recover),
        bB.forEach((bG, bH) => {
          let bI = bF.items[bH];
          ((bG.l.textContent = bH < 4 ? (bI ? bI.name : "") : bF.copper > 0 ? af : ""),
            bG.dat(bH < 4 ? (bI ? bI.count : "") : bF.copper > 0 ? q(bF.copper) : ""));
        }));
      for (let bG of br.querySelectorAll(".vtm-gia-tri, .vtm-o-nhan")) e(bG, 18, 13);
    }
    return {
      P: br,
      ve: bD,
      anim: bs,
      ghi: bC,
      focusNext() {
        let bE = aV.upgrade ? aV.upgrade.rows : [],
          bF = bE.findIndex((bG) => !bG.enable);
        bv = bF > 0 ? bF - 1 : bE.length - 1;
      },
      hien(bE) {
        (br.classList.toggle("hidden", !bE), bs.play(bE), bE && (aV.needUpgrade(), bD()));
      },
    };
  }
  let b5 = b2(E),
    b6 = b2(F),
    b7 = b4();
  (b0.push(b5, b6, b7),
    m({
      chu: aE,
      kieu: "to",
      x: 270,
      y: 624,
      vao: aY.el,
      khe: { x: 43 },
      onBam: () => {
        (ba(), aY.an(), aW.goNpc());
      },
    }));
  let b8 = m({
    chu: aF,
    kieu: "vang",
    x: 513,
    y: 624,
    w: 255,
    vao: aY.el,
    khe: { x: 43 },
    onBam: () => {
      aX === "self" ? b5.nhan() : aX === "guild" && b6.nhan();
    },
  });
  m({ chu: aH, kieu: "to", x: 810, y: 624, vao: aY.el, khe: { x: 43 }, onBam: () => bb.hien() });
  function b9(br) {
    (!aW.leader() && br !== "self" && (aW.notice(as, aP), (br = aX)),
      (aX = br),
      aZ.datChon(zn.indexOf(br)),
      b5.hien(br === "self"),
      b6.hien(br === "guild"),
      b7.hien(br === "upgrade"),
      b8.classList.toggle("hidden", br === "upgrade"),
      br !== "upgrade" && b8.datTat((br === "self" ? b5 : b6).khoa()));
  }
  function ba() {
    (b5.anim.play(!1), b6.anim.play(!1), b7.anim.play(!1), bc.an(), bb.an());
  }
  let bb = Jn("vtm-gt", 882, 181);
  {
    let br = a0;
    S(bb.el, "hop-nho", 314.25, 211, 602.5, 316);
    let bs = (bv, bw) => {
      (S(bb.el, "tieu-nho", 380.5, bv - 1, 469, 29), U(bb.el, _(bw), "vtm-muc", 615.5, bv, 400));
    };
    (bs(237, br[0].text),
      b(
        bb.el,
        br
          .slice(1, 4)
          .map((bv) => bv.text)
          .join("")
          .trim(),
        "vtm-slab",
        338,
        284,
        555,
        75,
      ),
      bs(379, br[4].text));
    let bu = b(bb.el, "", "vtm-slab", 338, 426, 555, 75);
    for (let bv of br.slice(5)) bu.append(p("div", "", bv.text));
    bb.gan();
  }
  let bc = Jn("vtm-lo", 899, 96);
  {
    l({ kieu: "toi", x: 301, y: 136, w: 638, h: 471, vao: bc.el });
    let bw = s(p("div", "vtm-ban"), { x: 311, y: 146, w: 618, h: 451 }),
      bx = 451 / 403,
      by = -(569 * bx - 618) / 2,
      bz = 10,
      bA = 3,
      bB = s(p("div", "vtm-ban-nen"), { x: by, y: 0, w: 569 * bx, h: 451 });
    bw.append(bB);
    for (let bD of D.slice(0, 14)) {
      let bE = s(p("div", "vtm-ban-diem"), {
        x: by + (bD.x + B - bz) * bx,
        y: (bD.y + B - bA) * bx,
        w: bD.w * bx,
        h: bD.h * bx,
      });
      ((bE.style.backgroundImage =
        'url("' +
        aS("/art/program526/skin/ui.tse/ui.mpa.world.button." + bD.art + ".up.png") +
        "\x22)"),
        bw.append(bE));
    }
    let bC = y.map((bF) => {
      let bG = s(p("img", "vtm-ban-tuyen"), { x: by + (bF.x - bz) * bx, y: (bF.y - bA) * bx });
      return (
        (bG.alt = ""),
        (bG.draggable = !1),
        (bG.style.transform = "scale(" + bx + ")"),
        (bG.src = aS("/art/program526/skin/ui.tse/" + bF.art + ".png")),
        bw.append(bG),
        bG
      );
    });
    (bw.append(p("div", "vtm-ban-bong")),
      bc.el.append(bw),
      bc.gan(),
      (bc.xem = (bF) => {
        let bG = y.findIndex((bH) => bH.scene === bF);
        bG < 0 || (bC.forEach((bH, bI) => bH.classList.toggle("is-gray", bI !== bG)), bc.hien());
      }));
  }
  let bd = h({
      tieuDe: ag,
      x: 233,
      y: 109,
      w: 814,
      h: 501,
      tieuDeW: 385,
      ten: "vtm vtm-moi",
      onDong: () => bi(!1),
    }),
    be = 0,
    bf = 0,
    bg = !0,
    bh = {};
  {
    S(bd.el, "nen-moi", 251, 147.25, 778, 358.5);
    let bF = s(p("img", "vtm-moi-anh"), { x: 269.4, y: 164.4, w: 393.6, h: 287.2 });
    ((bF.alt = ""),
      (bF.draggable = !1),
      bd.them(bF, s(p("div", "vtm-moi-bong"), { x: 269.4, y: 164.4, w: 393.6, h: 287.2 })),
      (bh.dong = [
        b(bd.el, "", "vtm-giua vtm-vang", 678, 158, 339, 27),
        b(bd.el, "", "vtm-giua vtm-vang", 678, 185, 339, 27),
      ]),
      U(bd.el, "Phần thưởng", "vtm-ngoc", 847, 216, 140),
      (bh.exp = v(bd.el, 679, 249.5, 167, 35, ao, "", "vtm-o--moi")),
      (bh.dong2 = v(bd.el, 851, 249.5, 167, 35, af, "", "vtm-o--moi")),
      (bh.qi = v(bd.el, 679, 284.5, 167, 35, ar, "", "vtm-o--moi")),
      v(bd.el, 851, 284.5, 167, 35, au, "", "vtm-o--moi vtm-o--chi"),
      (bh.cuon = d({ x: 682, y: 329.5, w: 338, h: 129 })),
      bh.cuon.noi.classList.add("vtm-moi-mon"),
      bd.them(bh.cuon.el),
      (bh.dem = b(bd.el, "", "vtm-giua vtm-vang vtm-dem", 447, 478, 387, 27)),
      m({ chu: ah, kieu: "vang", x: 405, y: 525, vao: bd.el, khe: { x: 70 }, onBam: () => bj(!0) }),
      m({ chu: a2, kieu: "to", x: 675, y: 525, vao: bd.el, khe: { x: 70 }, onBam: () => bj(!1) }),
      (bh.anh = bF));
  }
  function bi(bG) {
    (clearInterval(be), (be = 0), bG && !bg && ((bg = !0), aV.answerInvite(!1)));
  }
  function bj(bG) {
    (bg || ((bg = !0), aV.answerInvite(bG)), clearInterval(be), (be = 0), bd.an());
  }
  function bk() {
    let bG = bh.dem;
    if (((bG.textContent = ""), bf <= 0)) {
      ((bG.textContent = aB), clearInterval(be), (be = 0));
      return;
    }
    let bH = p("span", "vtm-xanh", String(bf));
    (bG.append(aw + ":", bH, ay), (bf -= 1));
  }
  let bl = h({ tieuDe: aG, x: 395, y: 157, w: 490, h: 405, tieuDeW: 385, ten: "vtm vtm-thuong" }),
    bm = {};
  (S(bl.el, "nen-thuong", 413, 195, 454, 264),
    (bm.mon = p("div", "vtm-mon")),
    bl.them(bm.mon),
    (bm.exp = v(bl.el, 425, 376.5, 212, 34.5, aJ, "", "vtm-o--moi vtm-o--thuong")),
    (bm.gong = v(bl.el, 642, 376.5, 213, 34.5, aL, "", "vtm-o--moi vtm-o--thuong")),
    (bm.dong = v(bl.el, 425, 411, 212, 35, af, "", "vtm-o--moi vtm-o--thuong")),
    (bm.qi = v(bl.el, 642, 411, 213, 35, _(ar), "", "vtm-o--moi vtm-o--thuong")),
    (bm.vll = U(bl.el, Y, "vtm-xanh hidden", 640, 352, 300)),
    (bm.xong = m({
      chu: aN,
      kieu: "vang",
      x: 412,
      y: 477,
      w: 220,
      vao: bl.el,
      khe: { x: 20 },
      onBam: () => {
        bm.chon > 0 && aV.deliver(bm.chon);
      },
    })),
    m({
      chu: a2,
      kieu: "to",
      x: 652,
      y: 477,
      w: 220,
      vao: bl.el,
      khe: { x: 20 },
      onBam: () => bl.an(),
    }),
    (bm.chon = 0));
  let bo = null,
    bp = () => {
      if (bo) {
        let bG = bo;
        ((bo = null), bG.an(), bG.huy());
      }
    };
  (Object.defineProperties(
    aU.win,
    Object.getOwnPropertyDescriptors({
      get visible() {
        return aY.mo;
      },
      open(bG = "self") {
        (aY.hien(), b9(bG));
      },
      close() {
        (aY.mo && aY.an(), ba());
      },
      refresh() {
        aY.mo && b9(aW.leader() ? aX : "self");
      },
    }),
  ),
    Object.defineProperties(
      aU.invite,
      Object.getOwnPropertyDescriptors({
        get visible() {
          return bd.mo;
        },
        show(bG) {
          ((bh.dong[0].textContent = ai + "\x20" + String(bG.leader).trim() + aj + "，"),
            (bh.dong[1].textContent = ak + "。"),
            bh.exp.dat(q(bG.exp)),
            bh.dong2.dat(q(bG.copper)),
            bh.qi.dat(bG.qi));
          let bH = y.findIndex((bI) => bI.scene === bG.dest);
          (bh.anh.classList.toggle("hidden", bH < 0),
            bH >= 0 &&
              (bh.anh.src = aS(
                "/art/program526/skin/ui.tse/ui.party.task.yaoqing." + A[bH] + ".png",
              )),
            (bh.cuon.noi.textContent = ""),
            (bh.cuon.noi.style.height = Math.ceil(bG.goods.length / 5) * 64.5 + "px"),
            bG.goods.forEach((bI, bJ) =>
              Nt(bh.cuon.noi, bI, (bJ % 5) * 67.5, Math.floor(bJ / 5) * 64.5),
            ),
            bh.cuon.capNhat(),
            (bg = !1),
            (bf = bG.seconds),
            clearInterval(be),
            bk(),
            (be = setInterval(bk, 1000)),
            bd.hien(),
            se(bd));
          for (let bI of bh.dong) (bI.classList.remove("vtm-2"), e(bI, 18, 13));
        },
        dismiss() {
          ((bg = !0), clearInterval(be), (be = 0), bd.an());
        },
        close() {
          bd.an();
        },
      }),
    ),
    Object.defineProperties(
      aU.prize,
      Object.getOwnPropertyDescriptors({
        get visible() {
          return bl.mo;
        },
        show(bG) {
          ((bm.chon = 0), bm.xong.datTat(!0), (bm.mon.textContent = ""));
          let bH = [];
          (bG.goods.forEach((bI, bJ) => {
            let bK = Nt(bm.mon, bI, 435 + (bJ % 6) * 70, 217 + Math.floor(bJ / 6) * 70, () => {
              (bH.forEach((bL) => bL.datChon(!1)),
                bK.datChon(!0),
                (bm.chon = bI.id),
                bm.xong.datTat(!1));
            });
            bH.push(bK);
          }),
            bm.vll.classList.toggle("hidden", !bG.vll),
            bm.exp.dat(q(bG.exp)),
            bm.gong.dat(bG.gong),
            bm.dong.dat(q(bG.copper)),
            bm.qi.dat(bG.qi),
            bl.hien());
        },
        close() {
          bl.an();
        },
      }),
    ));
  let bq = (bG, bH, bI, bJ) => {
    (bp(),
      (bo = g({
        tieu: bJ,
        lines: bG.map((bK) => ({ text: bK.text })),
        nuts: [
          {
            chu: a1,
            onBam: () => {
              ((bo = null), bH && bH());
            },
          },
        ],
        onDong: () => {
          ((bo = null), bI && bI());
        },
      })));
  };
  (Object.defineProperties(
    aU.alert,
    Object.getOwnPropertyDescriptors({
      get visible() {
        return !!(bo && bo.mo);
      },
      show(bG) {
        bq(bG, null, null, "Thông báo");
      },
      ask(bG, bH, bI) {
        bq(bG, bH, bI, bG[0] && bG[0].text === O ? "Hủy nhiệm vụ" : "Thông báo");
      },
      close: bp,
    }),
  ),
    aV.on("carts", (bG) => {
      aY.mo && ((bG === E ? b5 : b6).ve(), aX === b3(bG) && b8.datTat((bG === E ? b5 : b6).khoa()));
    }),
    aV.on("upgrade", () => {
      aY.mo && (b7.focusNext(), b7.ve());
    }));
}
export { fe as dung };
