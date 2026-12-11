import { a as e, c as f, d as g, e as h, g as i, h as k } from "./chunk-AF7YNM7Y.js";
import {
  A as l,
  B as m,
  C as n,
  F as o,
  G as p,
  S as q,
  ea as r,
  p as s,
  q as t,
  z as u,
} from "./chunk-L26IDQ3S.js";
import "./chunk-MBGQJ7I7.js";
import {
  a as v,
  c as w,
  d as x,
  e as y,
  g as z,
  h as C,
  i as D,
  j as E,
  n as G,
  o as H,
} from "./chunk-75BPVTPC.js";
import { d as K, e as L } from "./chunk-7L5GGQ6D.js";
import "./chunk-2FIECZBC.js";
import "./chunk-JFBACHMP.js";
import { N as M } from "./chunk-DIDV7LM4.js";
import "./chunk-AW75MBJ3.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import { A as N, s as O } from "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var Ut = 64,
  Wt = 128,
  Xt = "••••••••",
  tt = 20;
function _t(P) {
  return new Promise((R) => {
    let S = document.createElement("link");
    ((S.rel = "stylesheet"),
      (S.href = N(P)),
      (S.onload = S.onerror = () => R()),
      document.head.appendChild(S));
  });
}
function Ht(P, R, S, T) {
  let U = s("button", "mk-wl-nut");
  ((U.type = "button"), t(U, { x: P, y: R - 16, w: 300, h: 105 }));
  let V = s("span", "mk-wl-nut-chu", S);
  (U.append(V), U.addEventListener("pointerdown", () => U.classList.add("is-an")));
  for (let W of ["pointerup", "pointercancel", "pointerleave"])
    U.addEventListener(W, () => U.classList.remove("is-an"));
  return (U.addEventListener("click", T), (U.datChu = (X) => (V.textContent = X)), U);
}
function Zt(P) {
  return Promise.all([_t("css/m/web-login.css"), _t("css/m/the-may.css")]).then(() => {
    (!P.ui || P.ui.isConnected) && Gt(P);
  });
}
function Gt() {
  let a0 = null,
    a1 = s("div", "mk-wl-nen");
  (document.querySelector(".wl-ui") || document.body).prepend(a1);
  let a2 = u({ ten: "mk-wl-tuoi" }),
    a3 = t(s("img", "mk-wl-tuoi-anh"), { x: 20, y: 16, w: 230, h: 55 });
  ((a3.src = M.age.set[0][0]), (a3.alt = M.age.alt), a2.append(a3));
  let a4 = u({ ten: "mk-wl-logo" }),
    a5 = t(s("img", "mk-wl-logo-anh"), { x: 510, y: 6, w: 260, h: 200 });
  ((a5.src = M.logo.set[1][0]), (a5.alt = M.logo.alt), a4.append(a5));
  let a6 = l({
      tieuDe: "Đăng nhập",
      dong: !1,
      hoaVan: !1,
      x: 410,
      y: 190,
      w: 460,
      h: 436,
      tieuDeW: 260,
      ten: "mk-wl-dn",
      an: !0,
    }).el,
    a7 = t(s("div", "mk-wl-loi is-bao"), { x: 240, y: 640, w: 800, h: 30 }),
    a8 = s("form", "mk-wl-form");
  ((a8.noValidate = !0), a8.setAttribute("autocomplete", "on"));
  let a9 = (aN, aO, aP, aQ, aR, aS) => {
      let aT = t(s("label", "mk-wl-o"), { x: 455, y: aN, w: 370, h: 86 }),
        aU = s("input", "mk-wl-input");
      return (
        (aU.type = aO),
        (aU.name = aP),
        (aU.autocomplete = aQ),
        (aU.maxLength = aR),
        (aU.spellcheck = !1),
        (aU.placeholder = aS),
        aU.setAttribute("aria-label", aS),
        aU.setAttribute("autocapitalize", "none"),
        aU.setAttribute("autocorrect", "off"),
        aT.append(aU),
        a8.append(aT),
        aU
      );
    },
    aa = a9(258, "text", "username", "username", Ut, "Tên tài khoản"),
    ab = a9(356, "password", "password", "current-password", Wt, "Mật khẩu"),
    ac = t(s("div", "mk-wl-loi"), { x: 420, y: 506, w: 440, h: 28 });
  ac.setAttribute("role", "alert");
  let ad = null,
    ae = () =>
      !!ad && ad.account.toLowerCase() === aa.value.trim().toLowerCase() && ab.value === "",
    af = () => {
      ab.placeholder =
        ad && ad.account.toLowerCase() === aa.value.trim().toLowerCase() ? Xt : "Mật khẩu";
    };
  (aa.addEventListener("input", af), ab.addEventListener("input", af));
  let ag = p({
      chu: "Lưu mật khẩu",
      x: 455,
      y: 468,
      khe: { x: 20 },
      onDoi: (aN) => {
        (a0.doiGhiNho(aN), aN || (ad = null), af());
      },
    }),
    ah = o({
      chu: "Đăng ký",
      kieu: "nho",
      x: 695,
      y: 464,
      khe: { x: 20 },
      onBam: () => window.open(w, "_blank", "noopener,noreferrer"),
    }),
    ai = Ht(490, 540, "Đăng nhập", () => a8.requestSubmit()),
    aj = s("button");
  ((aj.type = "submit"),
    (aj.hidden = !0),
    a8.append(aj),
    a8.addEventListener("submit", async (aN) => {
      if ((aN.preventDefault(), a0.state.busy)) return;
      let aO = aa.value.trim(),
        aP = ab.value,
        aQ = ae();
      if (!aO) {
        ac.textContent = G.noAccount;
        return;
      }
      if (!aP && !aQ) {
        ac.textContent = G.noPassword;
        return;
      }
      ((ac.textContent = ""),
        (a0.state.busy = !0),
        (ai.disabled = !0),
        ai.datChu("Đang đăng nhập..."));
      let aR = await a0.dangNhap(aO, aP, ag.bat, aQ ? ad : null, () => {
        ((a0.state.busy = !1), (ai.disabled = !1), ai.datChu("Đăng nhập"));
      });
      aR.ok ||
        (aQ && aR.forget && ((ad = null), af()),
        (ac.textContent = aR.error || "Đăng nhập thất bại, vui lòng thử lại sau."),
        aR.httpStatus !== 429 && (ab.value = ""));
    }),
    a6.append(a7, a8, ac, ag.el, ah, ai));
  let ak = !1,
    al = 0,
    am = () => document.activeElement === aa || document.activeElement === ab,
    an = () => {
      (clearTimeout(al),
        (al = setTimeout(
          () => {
            let aN = am() || ak;
            (a6.classList.toggle("is-go", aN), a4.classList.toggle("is-go", aN));
          },
          am() ? 0 : 350,
        )));
    };
  for (let aN of [aa, ab]) (aN.addEventListener("focus", an), aN.addEventListener("blur", an));
  a6.addEventListener("pointerdown", () => (ak = !0));
  for (let aO of ["pointerup", "pointercancel"])
    window.addEventListener(aO, () => {
      ak && ((ak = !1), an());
    });
  let ao = u({ ten: "mk-wl-chan-khung", an: !0 }),
    ap = t(s("div", "mk-wl-chan", "GROWX - TEPAYLINK., JSC"), { x: 340, y: 687, w: 600, h: 27 }),
    aq = t(s("div", "mk-wl-ban"), { x: 40, y: 687, w: 300, h: 25 });
  ao.append(ap, aq);
  let ar = l({ tieuDe: "Chọn máy chủ", x: 70, y: 66, w: 1140, h: 620, tieuDeW: 327, dong: !1 });
  ar.el.classList.add("mk-wl-mc");
  let as = s("div", "mk-abs mk-wl-the mkm-the-trai");
  (ar.el.append(as), n({ x: 322, y: 128, w: 866, h: 452, vao: ar.el }));
  let au = r({
    x: 332,
    y: 140,
    w: 854,
    h: 428,
    dongCao: 100,
    khe: 8,
    kieu: "tron",
    ds: [],
    vao: ar.el,
    caoDong: (aP) => (aP.cum ? aE + aF * 2 + aH(aP.cum) * 100 + (aH(aP.cum) - 1) * 8 : 100),
    veDong: (aP, aQ, aR) => {
      if (!aP.cum) {
        aP.cap.forEach((aU, aV) => aR.append(aI(aU, aV * (aG + 8), 0, aG)));
        return;
      }
      let aS = t(s("div", aP.cum.moi ? "mk-wl-cum mk-wl-cum-moi" : "mk-wl-cum"), {
          x: 0,
          y: 0,
          w: 825,
          h: aE + aF * 2 + aH(aP.cum) * 100 + (aH(aP.cum) - 1) * 8,
        }),
        aT = s("div", "mk-wl-cum-dau");
      (aT.append(s("b", "", aP.cum.tieuDe), s("span", "", " · " + aP.cum.phu)),
        aS.append(aT),
        aR.append(aS),
        aP.cum.may.forEach((aU, aV) =>
          aR.append(aI(aU, 12 + (aV % 3) * (aG + 8), aE + aF + Math.floor(aV / 3) * 108, aG)),
        ));
    },
  });
  au.el.classList.add("mk-wl-luoi");
  let av = s("div", "mkm-trong-ds hidden", "Chưa có máy chủ nào mở.");
  (t(av, { x: 322, y: 300, w: 866, h: 40 }), ar.el.append(av), ar.el.append(k({ x: 100, y: 606 })));
  let aw = o({
      chu: "Làm mới",
      kieu: "nho",
      x: 1028,
      y: 602,
      w: 150,
      khe: { x: 18 },
      onBam: () => a0.lamMoi(),
    }),
    ax = t(s("div", "mk-wl-tk"), { x: 600, y: 604, w: 230, h: 35 }),
    ay = s("span", "mk-wl-tk-ten");
  ax.append(ay);
  let az = o({
    chu: "Đổi tài khoản",
    kieu: "nho",
    x: 846,
    y: 602,
    w: 170,
    khe: { x: 18 },
    onBam: () => a0.dangXuat(),
  });
  ar.el.append(ax, az, aw);
  let aA = t(s("div", "mk-wl-loi is-bao"), { x: 760, y: 2, w: 300, h: 50 });
  ((aA.style.fontSize = "16px"), (aA.style.lineHeight = "22px"), ar.el.append(aA));
  let aB = "",
    aC = null;
  function aD() {
    let aP = a0.state,
      aQ = x(aP.servers),
      aR = [],
      aS = K(aP.servers, aP.last).filter((aV) => aV.id === aP.last || D(aV).length > 0);
    aS.length > 0 && aR.push({ ten: "Máy đã chơi", ds: aS, so: aS.length });
    let aT = K(aP.servers, aP.last).filter((aV) => aV.recommended || aV.new);
    aT.length > 0 && aR.push({ ten: "Đề cử", ds: aT });
    let aU = new Map();
    for (let aV of aQ) {
      let aW = Math.max(0, Math.floor(((aV.no || 0) - 1) / tt));
      (aU.has(aW) || aU.set(aW, []), aU.get(aW).push(aV));
    }
    for (let [aX, aY] of [...aU].sort((aZ, b0) => aZ[0] - b0[0]))
      aR.push({ ten: "S" + (aX * tt + 1) + " – S" + (aX + 1) * tt, ds: aY });
    return aR;
  }
  let aE = 34,
    aF = 8,
    aG = 261,
    aH = (aP) => Math.ceil(aP.may.length / 3);
  function aI(aP, aQ, aR = 0, aS = aG) {
    let aT = C(aP),
      aU = D(aP),
      aV = !!a0.state.picked && aP.id === a0.state.picked.id,
      aW = E(aP, a0.state.last).map((aZ) => ({ chu: aZ.text, lop: f[aZ.kind] || "moi" })),
      aX = g({
        x: aQ,
        y: aR,
        w: aS,
        h: 100,
        ten: L(aP),
        lop: e[aT.kind] || "nhanh",
        tt: aT.text,
        nhan: aW,
        chon: aV,
        tat: !aT.open,
      });
    (aX.classList.add("mk-wl-o-may"), aX.querySelector(".mkm-ten").classList.add("mk-wl-o-ten"));
    let aY = [];
    if ((aT.bypass && aY.push(s("span", "mkm-chu-ip", z)), aT.kind === "closed"))
      aY.push(s("span", "mkm-gio", "Đang bảo trì"));
    else {
      if (aT.soon) aY.push(s("span", "mkm-gio", aP.note || "Máy chủ bản PC"));
      else {
        if (aU.length > 0) {
          let aZ = aU[0];
          aY.push(
            i(aZ.key),
            s(
              "span",
              "",
              aZ.name +
                " · Cấp " +
                aZ.level +
                " · " +
                aZ.party +
                (aU.length > 1 ? " (+" + (aU.length - 1) + ")" : ""),
            ),
          );
        } else aY.push(s("span", "mkm-trong", aP.note || "Chưa có nhân vật"));
      }
    }
    return (
      h(aX, ...aY),
      aX.addEventListener("click", () => {
        if (!aT.open && !aT.soon) {
          q(H(aT), { giu: !0 });
          return;
        }
        (a0.chon(aP), aT.soon || a0.vao(aP, aX), aK());
      }),
      aX
    );
  }
  let aJ = (aP, aQ) => aP.classList.toggle("hidden", !aQ);
  function aK() {
    let aP = aD(),
      aQ = aP.findIndex((aS) => aS.ten === aB),
      aR = aQ >= 0;
    if (aQ < 0) {
      let aS = a0.state.picked;
      aQ =
        aP[0] && aP[0].so
          ? 0
          : Math.max(
              0,
              aP.findIndex((aT) => !!aS && aT.ds.some((aU) => aU.id === aS.id)),
            );
    }
    ((as.textContent = ""),
      (aC = aP.length
        ? m({
            ds: aP.map((aT) => aT.ten),
            x: 92,
            y: 130,
            kieu: "trai",
            chon: aQ,
            vao: as,
            onChon: (aT) => {
              ((aB = aP[aT].ten), aL(aP[aT].ds, !1));
            },
          })
        : null),
      aC &&
        aC.nodes.forEach((aT, aU) => {
          ((aT.style.width = "214px"),
            aP[aU].so && aT.append(s("span", "mkm-so", String(aP[aU].so))));
        }),
      (aB = aP[aQ] ? aP[aQ].ten : ""),
      aL(aP[aQ] ? aP[aQ].ds : [], aR),
      (ay.textContent = a0.state.account),
      (aq.textContent = O.version || ""));
  }
  function aL(aP, aQ) {
    let aR = [],
      aS = [],
      aT = () => {
        for (let aW = 0; aW < aS.length; aW += 3) aR.push({ cap: aS.slice(aW, aW + 3) });
        aS = [];
      };
    for (let aW of y(aP, a0.state.servers))
      aW.gop || aW.moi ? (aT(), aR.push({ cum: aW })) : aS.push(...aW.may);
    (aT(), au.datDs(aR, aQ), av.classList.toggle("hidden", aP.length > 0));
    let aU = a0.state.picked,
      aV = aU
        ? aR.findIndex((aX) => (aX.cum ? aX.cum.may : aX.cap).some((aY) => aY.id === aU.id))
        : -1;
    aV >= 0 && !aQ && au.cuonToi(aV);
  }
  let aM = null;
  v({
    bao(aP, aQ, aR) {
      (aM && aM.remove(),
        (aM = q(aP, {
          giu: !0,
          ms: aR > 0 ? aR : 12000,
          mau: aQ === "error" ? "rgb(255, 58, 58)" : aQ === "ok" ? "rgb(56, 255, 38)" : void 0,
        })));
    },
    noi(aP) {
      a0 = aP;
    },
    hienDangNhap(aP, aQ) {
      let aR = a0.ghiNho();
      ((ad = aR.saved),
        ag.datBat(aR.on),
        (aa.value = aR.account),
        (ab.value = ""),
        af(),
        (ac.textContent = aP || ""),
        (a7.textContent = aQ || ""),
        ar.el.classList.add("hidden"),
        a1.classList.remove("is-ds"),
        aJ(a4, !0),
        aJ(ao, !1),
        aJ(a6, !0));
    },
    hienMayChu(aP) {
      ((aA.textContent = aP || ""),
        aJ(a6, !1),
        aJ(a4, !1),
        aJ(ao, !0),
        a1.classList.add("is-ds"),
        ar.el.classList.contains("hidden") && ((aB = ""), ar.el.classList.remove("hidden")),
        aK());
    },
  });
}
export { Zt as dung };
