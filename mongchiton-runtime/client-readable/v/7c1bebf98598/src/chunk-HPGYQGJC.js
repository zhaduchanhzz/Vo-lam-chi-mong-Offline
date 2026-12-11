import { a as c, b as d, c as e } from "./chunk-56EPH2IP.js";
import {
  D as f,
  F as g,
  G as h,
  L as i,
  M as j,
  N as k,
  Q as m,
  R as n,
  T as o,
  a as p,
  b as q,
  ca as r,
  e as s,
  fa as t,
  n as u,
  o as v,
  p as w,
  q as x,
  t as y,
  u as z,
  z as A,
} from "./chunk-L26IDQ3S.js";
import { A as B, O as C, a as D, b as E, c as F, n as G } from "./chunk-RULH24N7.js";
import { F as H } from "./chunk-3LTENEVM.js";
import { c as I } from "./chunk-7POM45SP.js";
import { c as J, d as K, e as L, g as M } from "./chunk-RT7KKQA7.js";
import { t as N, u as O } from "./chunk-IHQ6HGSG.js";
import { a as P } from "./chunk-MVYY4DDK.js";
import { D as Q, E as R, M as S, P as T, q as U, z as V } from "./chunk-MBGQJ7I7.js";
import { c as W, d as X } from "./chunk-M2HFZX25.js";
import { w as Y, x as Z } from "./chunk-DUIZS5LM.js";
var $n = "vlcm_mhud_chinh_v1",
  at = {
    chon: "Chạm một phần tử HUD để chọn",
    cha: "Khung cha",
    luu: "Lưu",
    daLuu: "Đã lưu",
    chep: "Chép vị trí",
    daChep: "Đã chép",
    veZeplin: "Về Zeplin",
    thoat: "Thoát",
    doiThanh: "Dời thanh",
    chuaDoi: "Chưa đổi phần tử nào",
  },
  $o = new Map(c.map((a0) => [a0.id, a0.ax])),
  Rt = (() => {
    try {
      return window.localStorage;
    } catch {
      return null;
    }
  })();
function mn(a0, a1) {
  return !(a0 instanceof HTMLElement) || a0 === a1
    ? !1
    : a0.classList.contains("mkh-dk")
      ? !0
      : a1.contains(a0) &&
        [...a0.classList].some(
          (a2) => (a2.startsWith("mkh-") && a2 !== "mkh-nut") || a2 === "hud-event",
        );
}
function zn(a0, a1) {
  let a2 = [...a0.classList].find((a5) => a5.startsWith("mkh-dk-"));
  if (a2) return a2.slice(4);
  if (a0.classList.contains("hud-event"))
    return (
      "su-kien:" + ([...a0.classList].find((a5) => a5 !== "hud-event" && a5 !== "hidden") || "?")
    );
  let a3 =
      [...a0.classList].find(
        (a5) => a5.startsWith("mkh-") && a5 !== "mkh-nut" && !a5.startsWith("mkh-i-"),
      ) || [...a0.classList].find((a5) => a5.startsWith("mkh-i-")),
    a4 = [...a1.querySelectorAll("." + a3)];
  return a4.length > 1 ? a3 + "#" + (a4.indexOf(a0) + 1) : a3;
}
function io(a0) {
  return [...a0.childNodes].some((a1) => a1.nodeType === 3 && a1.textContent.trim() !== "");
}
function zo(a0, a1) {
  let a2 = [...a0.classList].find((a5) => a5.startsWith("mkh-dk-"));
  if (a2) return { ax: $o.get(a2.slice(7)) || "l", ay: "b" };
  let a3 = a0;
  for (; a3.parentElement && a3.parentElement !== a1;) a3 = a3.parentElement;
  let a4 = a3.style;
  return {
    ax: a4.right !== "" ? "r" : a4.left.includes("calc") ? "c" : "l",
    ay: a4.bottom !== "" ? "b" : "t",
  };
}
function Go(a0, a1, a2, a3) {
  let a4 = a0.width / a2,
    a5 = a0.height / a2,
    a6 = (a0.left - a1.left) / a2;
  a3.ax === "r"
    ? (a6 = 1280 - (a1.right - a0.right) / a2 - a4)
    : a3.ax === "c" &&
      (a6 = 640 + ((a0.left + a0.right) / 2 - (a1.left + a1.right) / 2) / a2 - a4 / 2);
  let a7 = a3.ay === "b" ? 720 - (a1.bottom - a0.bottom) / a2 - a5 : (a0.top - a1.top) / a2,
    a8 = (a9) => Math.round(a9 * 10) / 10;
  return { x: a8(a6), y: a8(a7), w: a8(a4), h: a8(a5) };
}
function Vo(a0, a1) {
  let a2 = u().k || 1;
  for (let [a3, a4] of Object.entries(a1)) {
    let a5 = ao(a0, a3);
    a5 && Gn(a5, a0, a4, a2);
  }
}
function ao(a0, a1) {
  let a2 = null;
  try {
    if (a1.startsWith("dk-"))
      a2 = document.querySelector(".vl-pad .mkh-dk-" + CSS.escape(a1.slice(3)));
    else {
      if (a1.startsWith("su-kien:")) a2 = a0.querySelector(".hud-event." + CSS.escape(a1.slice(8)));
      else {
        let [a3, a4] = a1.split("#");
        a2 = a4
          ? a0.querySelectorAll("." + CSS.escape(a3))[Number(a4) - 1] || null
          : a0.querySelector("." + CSS.escape(a3));
      }
    }
  } catch {
    return null;
  }
  return a2 && mn(a2, a0) && zn(a2, a0) === a1 ? a2 : null;
}
var un = new WeakMap(),
  co = ["translate", "scale", "width", "height", "font-size"];
function Ot(a0, a1, a2) {
  if (
    (un.has(a0) ||
      un.set(
        a0,
        co.map((a4) => [a4, a0.style.getPropertyValue(a4), a0.style.getPropertyPriority(a4)]),
      ),
    a2)
  ) {
    a0.style.setProperty(a1, a2, "important");
    return;
  }
  let a3 = un.get(a0).find(([a4]) => a4 === a1);
  a3 && a3[1] ? a0.style.setProperty(a1, a3[1], a3[2]) : a0.style.removeProperty(a1);
}
function Gn(a0, a1, a2, a3) {
  let a4 = a1.contains(a0),
    a5 = a4 ? 1 : a3,
    a6 = a0.parentElement === a1 ? "var(--mkh-doi, 0px) + " : "";
  if (
    (Ot(
      a0,
      "translate",
      a2.dx || a2.dy ? "calc(" + a6 + (a2.dx || 0) * a5 + "px) " + (a2.dy || 0) * a5 + "px" : "",
    ),
    !a4)
  ) {
    Ot(a0, "scale", a2.s && a2.s !== 1 ? String(a2.s) : "");
    return;
  }
  (Ot(a0, "width", a2.w ? a2.w + "px" : ""),
    Ot(a0, "height", a2.h ? a2.h + "px" : ""),
    Ot(a0, "font-size", a2.co ? a2.co + "px" : ""));
}
function Fo(a0) {
  if (un.has(a0)) {
    for (let a1 of co) Ot(a0, a1, "");
  }
}
function ho(a0, a1) {
  let a2 = {};
  try {
    let ar = Rt && JSON.parse(Rt.getItem($n) || "null");
    ar && typeof ar == "object" && (a2 = ar);
  } catch {}
  let a3 = null,
    a4 = () => Vo(a0, a2);
  if (
    (a4(),
    (Object.keys(a2).length > 0 || so()) && setInterval(() => !a3 && a4(), 1500),
    a1.bus.on("scene:enter", () => setTimeout(a4, 0)),
    !so())
  )
    return null;
  let a5 = document.documentElement;
  a5.classList.add("mkh-chinh");
  let a6 = w("div", "mkh-chinh-phu"),
    a7 = w("div", "mkh-chinh-hop hidden"),
    a8 = w("div", "mkh-chinh-goc");
  a7.append(a8);
  let a9 = w("div", "mkh-chinh-thanh"),
    aa = w("span", "mkh-chinh-nhan", at.chon),
    ab = (as, au) => {
      let av = w("button", "mkh-chinh-nut", as);
      return (
        (av.type = "button"),
        av.addEventListener("click", (aw) => {
          (aw.stopPropagation(), au(av));
        }),
        a9.append(av),
        av
      );
    },
    ac = w("textarea", "mkh-chinh-json hidden");
  ((ac.readOnly = !0), document.body.append(a6, a7, a9, ac));
  let ad = null,
    ae = () => (ad ? zn(ad, a0) : ""),
    af = () => u().k || 1,
    ag = (as) => {
      let au = a0.getBoundingClientRect(),
        av = a0.contains(as) ? null : as.closest(".vl-pad"),
        aw = Go(
          as.getBoundingClientRect(),
          av
            ? {
                left: au.left,
                right: au.right,
                top: au.top,
                bottom: av.getBoundingClientRect().bottom,
              }
            : au,
          af(),
          zo(as, a0),
        ),
        ax = as.closest("[data-mkh-doi]");
      return (ax && (aw.x = Math.round((aw.x - Number(ax.dataset.mkhDoi)) * 10) / 10), aw);
    },
    ah = () => {
      if (!ad || !ad.isConnected) {
        (a7.classList.add("hidden"), (aa.textContent = at.chon));
        return;
      }
      let as = ad.getBoundingClientRect();
      (Object.assign(a7.style, {
        left: as.left + "px",
        top: as.top + "px",
        width: as.width + "px",
        height: as.height + "px",
      }),
        a7.classList.remove("hidden"));
      let au = ag(ad),
        av = a2[ae()],
        aw =
          av && av.co
            ? " cỡ chữ " + av.co
            : io(ad)
              ? " cỡ chữ " + Math.round(parseFloat(getComputedStyle(ad).fontSize))
              : "";
      aa.textContent = ae() + ": x " + au.x + ", y " + au.y + ", w " + au.w + ", h " + au.h + aw;
    },
    aj = (as) => {
      ((ad = as), ah());
    },
    ak = (as, au) => {
      ((a6.style.pointerEvents = "none"), a5.classList.add("mkh-chinh-do"));
      let av = document.elementsFromPoint(as, au);
      return (
        a5.classList.remove("mkh-chinh-do"),
        (a6.style.pointerEvents = ""),
        av.find((aw) => mn(aw, a0)) || null
      );
    };
  (a6.addEventListener("pointerdown", (as) => {
    (as.preventDefault(), ac.classList.add("hidden"));
    let au = a8.getBoundingClientRect(),
      av =
        ad &&
        as.clientX >= au.left - 8 &&
        as.clientX <= au.right + 8 &&
        as.clientY >= au.top - 8 &&
        as.clientY <= au.bottom + 8;
    if ((av || aj(ak(as.clientX, as.clientY)), !ad)) return;
    let aw = { ...(a2[ae()] || {}) },
      ax = ad.getBoundingClientRect();
    ((a3 = {
      co: av,
      x: as.clientX,
      y: as.clientY,
      c: aw,
      r: ax,
      chu: io(ad),
      trong: a0.contains(ad),
      fs: parseFloat(getComputedStyle(ad).fontSize) || 18,
    }),
      a6.setPointerCapture(as.pointerId));
  }),
    a6.addEventListener("pointermove", (as) => {
      if (!a3 || !ad) return;
      let au = af(),
        av = (as.clientX - a3.x) / au,
        aw = (as.clientY - a3.y) / au,
        ax = { ...a3.c };
      (a3.co
        ? a3.trong
          ? a3.chu
            ? (ax.co = Math.max(
                6,
                Math.round((a3.fs * (a3.r.height / au + aw)) / (a3.r.height / au)),
              ))
            : ((ax.w = Math.max(4, Math.round(a3.r.width / au + av))),
              (ax.h = Math.max(4, Math.round(a3.r.height / au + aw))))
          : (ax.s = Math.max(
              0.3,
              Math.round((((a3.c.s || 1) * (a3.r.width / au + av)) / (a3.r.width / au)) * 100) /
                100,
            ))
        : ((ax.dx = Math.round((a3.c.dx || 0) + av)), (ax.dy = Math.round((a3.c.dy || 0) + aw))),
        (a2[ae()] = ax),
        Gn(ad, a0, ax, au),
        ah());
    }));
  let al = () => {
    a3 = null;
  };
  (a6.addEventListener("pointerup", al),
    a6.addEventListener("pointercancel", al),
    ab(at.cha, () => {
      let as = ad && ad.parentElement;
      for (; as && !mn(as, a0);) as = as.parentElement;
      as && aj(as);
    }),
    ab(at.luu, (as) => {
      try {
        (Rt && Rt.setItem($n, JSON.stringify(a2)), (as.textContent = at.daLuu));
      } catch {}
      setTimeout(() => (as.textContent = at.luu), 1200);
    }),
    ab(at.chep, (as) => {
      let au = am();
      ((ac.value = au), ac.classList.remove("hidden"), ac.select());
      let av = () => {
        ((as.textContent = at.daChep), setTimeout(() => (as.textContent = at.chep), 1200));
      };
      navigator.clipboard && window.isSecureContext
        ? navigator.clipboard.writeText(au).then(av, () => document.execCommand("copy") && av())
        : document.execCommand("copy") && av();
    }),
    ab(at.veZeplin, () => {
      for (let as of [...a0.querySelectorAll("*"), ...document.querySelectorAll(".vl-pad .mkh-dk")])
        mn(as, a0) && Fo(as);
      a2 = {};
      try {
        Rt && Rt.removeItem($n);
      } catch {}
      (ac.classList.add("hidden"), ah());
    }),
    ab(at.doiThanh, () => {
      (a9.classList.toggle("o-duoi"),
        ac.classList.toggle("o-duoi", a9.classList.contains("o-duoi")));
    }),
    ab(at.thoat, () => {
      ap();
    }),
    a9.append(aa));
  function am() {
    let as = {};
    for (let [av, aw] of Object.entries(a2)) {
      let ax = an(av);
      if (!ax) continue;
      let ay = ag(ax);
      ((as[av] = [ay.x, ay.y, ay.w, ay.h]),
        aw.co ? as[av].push({ co: aw.co }) : aw.s && as[av].push({ phong: aw.s }));
    }
    let au = Object.entries(as).map(
      ([az, aA]) => "\x20\x20" + JSON.stringify(az) + ":\x20" + JSON.stringify(aA),
    );
    return au.length > 0 ? "{\x0a" + au.join(",\x0a") + "\x0a}" : at.chuaDoi;
  }
  function an(as) {
    return ao(a0, as);
  }
  function ap() {
    (a6.remove(),
      a7.remove(),
      a9.remove(),
      ac.remove(),
      a5.classList.remove("mkh-chinh"),
      (ad = null));
  }
  window.addEventListener("resize", () => requestAnimationFrame(ah));
  let aq = {
    chon: (as) => aj(an(as)),
    doi: (as, au) => {
      let av = an(as);
      return (
        av && ((a2[as] = { ...(a2[as] || {}), ...au }), Gn(av, a0, a2[as], af()), aj(av)),
        !!av
      );
    },
    hop: (as) => {
      let au = an(as);
      return au ? ag(au) : null;
    },
    ten: (as, au) => {
      let av = ak(as, au);
      return av ? zn(av, a0) : "";
    },
    nhan: () => aa.textContent,
    json: am,
    bam: (as) => [...a9.querySelectorAll("button")].find((au) => au.textContent === as)?.click(),
  };
  return ((window.__mkhChinh = aq), aq);
}
function so() {
  try {
    return new URLSearchParams(window.location.search).get("chinh") === "1";
  } catch {
    return !1;
  }
}
var ro = { x: 10, y: 10 };
function lo(a0) {
  return (a0.addStyle("css/m/cai-dat-dk.css"), { suaBoCuc: Xo });
}
var Vn = (a0, a1, a2, a3, a4, a5 = "") => {
  let a6 = x(w("div", "mdk-t mdk-nhan " + a5, a1), { x: a2, y: a3, w: a4 });
  return (a0.append(a6), a6);
};
function Xo(a0) {
  let { TEXT: a1 } = a0,
    a2 = A({ ten: "mdk-sua-bo-cuc", an: !0, z: 66 });
  (f({ x: 290, y: 4, w: 700, h: 178, kieu: "toi", vao: a2 }),
    a2.append(x(w("div", "mdk-t mdk-huong-dan", a1.editTitle), { x: 300, y: 10, w: 680 })),
    Vn(a2, a1.preset, 308, 40, 100));
  let a3 = [];
  for (let ah = 0; ah < a0.PRESETS; ah++)
    a3.push(
      h({
        chu: String(ah + 1),
        x: 412 + ah * 60,
        y: 40,
        khe: ro,
        vao: a2,
        onDoi: () => {
          (a0.setPreset(ah), a4());
        },
      }),
    );
  let a4 = () => a3.forEach((aj, ak) => aj.datBat(a0.preset() === ak)),
    a5 = [
      [!1, a1.dragOne],
      [!0, a1.dragGroup],
    ].map(([aj, ak], al) =>
      h({ chu: ak, x: 622 + al * 150, y: 40, khe: ro, vao: a2, onDoi: () => a0.setDrag(aj) }),
    ),
    a6 = (aj) => a5.forEach((ak, al) => ak.datBat((al === 1) == !!aj));
  a6(!1);
  let a7 = x(w("div", "mdk-t mdk-ten", a1.none), { x: 308, y: 90, w: 220 });
  (a2.append(a7), Vn(a2, a1.size, 532, 90, 52));
  let a8 = i({
    x: 584,
    y: 84,
    w: 56,
    kheY: 8,
    ...a0.size,
    buoc: a0.size.step,
    vao: a2,
    onDoi: (aj) => a0.setSize(aj, !0),
  });
  Vn(a2, a1.alpha, 752, 90, 50);
  let a9 = i({
    x: 802,
    y: 84,
    w: 56,
    kheY: 8,
    ...a0.alpha,
    buoc: a0.alpha.step,
    vao: a2,
    onDoi: (aj) => a0.setAlpha(aj, !0),
  });
  (a8.el.classList.add("mdk-co"), a9.el.classList.add("mdk-ro"));
  let aa = (aj, ak, al, am) => {
      let an = g({
        kieu: "nho",
        chu: aj,
        x: ak,
        y: 132,
        w: 160,
        khe: { x: 10, y: 8 },
        vao: a2,
        onBam: al,
      });
      return (an.classList.add(am), an);
    },
    ab = aa(a1.stow, 308, a0.stow, "mdk-cat");
  (aa(a1.tray, 478, a0.tray, "mdk-luoi"),
    aa(a1.reset, 648, a0.reset, "mdk-mac-dinh"),
    aa(a1.done, 818, a0.done, "mdk-luu"));
  let ac = w("div", "mdk-chieu hidden");
  (a2.append(ac), f({ x: 290, y: 188, w: 550, h: 74, kieu: "toi", vao: ac }));
  let ad = [],
    ae = r({
      x: 304,
      y: 200,
      cot: 7,
      hang: 1,
      co: 50,
      buocX: 58,
      tong: 0,
      vao: ac,
      layDo: (aj) => ({ hinh: ad[aj].icon, chon: ad[aj].on, nhan: ad[aj].name }),
      onBam: (aj) => ad[aj] && ad[aj].pick(),
    }),
    af = null,
    ag = g({
      kieu: "nho",
      chu: a1.empty,
      x: 718,
      y: 205,
      w: 110,
      khe: { x: 10 },
      vao: ac,
      onBam: () => af && af(),
    });
  return (
    ag.classList.add("mdk-bo-trong"),
    {
      root: a2,
      get mo() {
        return !a2.classList.contains("hidden");
      },
      hien: () => a2.classList.remove("hidden"),
      an: () => a2.classList.add("hidden"),
      markDrag: a6,
      sync: () => a4(),
      hienChon(aj) {
        ((a7.textContent = aj.label),
          a8.datGiaTri(aj.size),
          a8.datTat(aj.sizeOff),
          a9.datGiaTri(aj.alpha),
          ab.classList.toggle("hidden", !aj.stow),
          ac.classList.toggle("hidden", aj.slot < 0),
          a4());
      },
      veChieu(aj, ak) {
        ((ad = aj), (af = ak), ag.classList.toggle("hidden", !ak), ae.datTong(aj.length));
      },
    }
  );
}
var Uo =
    ".mkh button, .mkh-nv, .mkh-chat, .mkh-nvu, .mkh-dk, .mkh-chinh, .mkh-luoi > *, .vl-pad > .vl-ctl",
  uo =
    ".hud > .hud-target, .mkh-bo-chon, #ui > :is(.sg-cast, .mount-cast, .ar-cast, .am-bar), #ui > .ico-tips-center > *",
  Yo = Uo + ",\x20" + uo,
  xt = 2,
  jo = 40,
  mo = 5,
  Zo = 2,
  Qo = (a0, a1) =>
    a0.left < a1.right + xt &&
    a1.left < a0.right + xt &&
    a0.top < a1.bottom + xt &&
    a1.top < a0.bottom + xt,
  Ht = (a0) => a0.getClientRects().length > 0 && getComputedStyle(a0).visibility !== "hidden";
function Jo(a0) {
  return [...document.querySelectorAll(Yo)]
    .filter((a1) => !a1.closest(".guide-bar") && Ht(a1))
    .map(ti)
    .filter((a1) => a1.width > 0 && a1.height > 0 && a1.width < a0.width * 0.9);
}
function Fn(a0) {
  let a1 = a0.style.transform;
  if (!a1) return a0.getBoundingClientRect();
  a0.style.transform = "";
  let a2 = a0.getBoundingClientRect();
  return ((a0.style.transform = a1), a2);
}
function ti(a0) {
  let a1 = Fn(a0);
  if (!a0.matches(".ico-tip") || !a0.offsetWidth) return a1;
  let a2 = getComputedStyle(a0, "::after"),
    a3 = a1.width / a0.offsetWidth,
    [a4, a5, a6, a7] = [a2.left, a2.top, a2.width, a2.height].map(parseFloat);
  if (![a4, a5, a6, a7].every(Number.isFinite)) return a1;
  let a8 = Math.min(a1.left, a1.left + a4 * a3),
    a9 = Math.min(a1.top, a1.top + a5 * a3);
  return new DOMRect(
    a8,
    a9,
    Math.max(a1.right, a1.left + (a4 + a6) * a3) - a8,
    Math.max(a1.bottom, a1.top + (a5 + a7) * a3) - a9,
  );
}
function ni(a0, a1) {
  let a2 = a0.parentElement;
  if (!a1 || !a2) return [];
  let a3 = a2.getBoundingClientRect(),
    a4 = a0.getBoundingClientRect(),
    a5 = a4.height / (a0.offsetHeight || a4.height || 1),
    a6 = (window.visualViewport && window.visualViewport.scale) || 1,
    a7 = jo / a6,
    a8 = Math.max(D * a5, a7),
    a9 = Jo(a3),
    aa = document.querySelector(".mkh-nvu"),
    ab = aa && Ht(aa) ? Fn(aa) : null,
    ac = document.querySelector(".mkh-i-kenh"),
    ad = ac && Ht(ac) ? Fn(ac) : null,
    ae = ab
      ? ab.right + xt + 1 - 25 * a5 + a7 / 2
      : Math.max(a3.left + a7 / 2 - 25 * a5, ad ? (ad.left + ad.right) / 2 - 25 * a5 : a4.left),
    af = ab ? ab.top - 25 * a5 + a7 / 2 : ad ? ad.bottom + xt + a7 / 2 - 25 * a5 : a4.top,
    ag = [...document.querySelectorAll(".mkh-chat-the, .mkh-chat")]
      .filter(Ht)
      .map((am) => am.getBoundingClientRect().top),
    ah = Math.min(a3.bottom, ...ag) - xt,
    aj = (am, an) => ({
      left: am + 25 * a5 - a7 / 2,
      top: an + 25 * a5 - a7 / 2,
      right: am + 25 * a5 + a7 / 2,
      bottom: an + 25 * a5 + a7 / 2,
    }),
    ak = [];
  for (let am = 0; am < Zo && ak.length < Math.min(a1, mo); am++) {
    let an = af;
    for (; ak.length < Math.min(a1, mo);) {
      let ap = aj(ae + am * a8, an);
      if (ap.bottom > ah) break;
      let aq = a9.find((ar) => Qo(ap, ar));
      ap.right <= a3.right && !aq
        ? (ak.push({ x: (ae + am * a8 - a4.left) / a5, y: (an - a4.top) / a5 }), (an += a8))
        : (an +=
            aq && aq.top <= ap.top && aq.bottom + xt - ap.top < a8
              ? aq.bottom + xt - ap.top + 0.01
              : a8);
    }
  }
  for (; ak.length < a1;) ak.push({ x: 0, y: 0, an: !0 });
  let al = [...document.querySelectorAll(".tci-box")]
    .filter(Ht)
    .map((ar) => ar.getBoundingClientRect());
  return (
    al.length &&
      ak.forEach((ar, as) => {
        let au = { left: a4.left + ar.x * a5 + 5 * a5, top: a4.top + ar.y * a5 + 5 * a5 },
          av = { left: au.left, top: au.top, right: au.left + 40 * a5, bottom: au.top + 40 * a5 };
        !ar.an &&
          al.some(
            (aw) =>
              av.left < aw.right && aw.left < av.right && av.top < aw.bottom && aw.top < av.bottom,
          ) &&
          (ak[as] = { ...ar, an: !0 });
      }),
    ak
  );
}
function po(a0) {
  E(ni);
  let a1 = () => requestAnimationFrame(() => F());
  (addEventListener("resize", () => setTimeout(a1, 350)), a0(a1));
  let a2 = document.querySelector(".mkh-nvu");
  a2 && typeof ResizeObserver == "function" && new ResizeObserver(a1).observe(a2);
  let a3 = document.getElementById("ui");
  if (
    (a3 &&
      a3.addEventListener(
        "transitionend",
        (a5) => a5.target instanceof Element && a5.target.closest(".ico-tips") && a1(),
        !0,
      ),
    a3 && typeof MutationObserver == "function")
  ) {
    let a5 = (a6) => {
      a6.__daiNhac ||
        ((a6.__daiNhac = !0),
        new MutationObserver(a1).observe(a6, {
          attributes: !0,
          attributeFilter: ["style", "class"],
          subtree: !0,
        }));
    };
    (new MutationObserver((a6) => {
      (a6.forEach((a7) =>
        a7.addedNodes.forEach((a8) => a8.classList && a8.classList.contains("tci-wrap") && a5(a8)),
      ),
        a6.some((a7) =>
          [...a7.addedNodes, ...a7.removedNodes].some(
            (a8) => a8.classList && a8.classList.contains("tci-wrap"),
          ),
        ) && a1());
    }).observe(a3, { childList: !0 }),
      a3.querySelectorAll(":scope > .tci-wrap").forEach(a5));
  }
  let a4 = "";
  return (
    setInterval(() => {
      let a6 = [...document.querySelectorAll(uo)]
        .filter(Ht)
        .map((a7) => {
          let a8 = a7.getBoundingClientRect();
          return [a8.left, a8.top, a8.right, a8.bottom].map(Math.round).join(",");
        })
        .join(";");
      a6 !== a4 && ((a4 = a6), a1());
    }, 500),
    a1(),
    a1
  );
}
var fo = 100,
  ht = {
    tip: "Tin bế quan",
    tipPhu: "Ngồi thiền · cưỡi thú · bế quan — không còn nổi che màn",
    tb: "Thông báo",
    tbPhu: "Lời hệ thống tự phát và lời do mình bấm — giữ 100 dòng gần nhất",
    dangNgoi: (a0) => "Đang ngồi thiền — đã ngồi " + a0 + " phút",
    khongNgoi: "Đang không ngồi thiền",
    congDon: "Cộng dồn phiên này: ",
    rong: "Chưa có thông báo.",
    rongTip: "Chưa có tin bế quan.",
    xoa: "Xoá danh sách",
  },
  go = {
    bq: ["Ngồi thiền", "is-bq"],
    he: ["Hệ thống", "is-he"],
    tt: ["Thành tựu", "is-tt"],
    tr: ["Trạng thái", "is-tr"],
    ban: ["Mình bấm", "is-ban"],
    pk: ["Bị tấn công", "is-pk"],
  },
  ei = /( đang tấn công bạn!$|^Bị .+ đánh bại)/,
  ko = (a0) => (a0 < 10 ? "0" : "") + a0,
  oi = (a0) => {
    let a1 = new Date(a0);
    return ko(a1.getHours()) + ":" + ko(a1.getMinutes());
  },
  yo = (a0) => Math.max(0, Math.round(a0)).toLocaleString("vi-VN");
function ii(a0) {
  if (ei.test(String(a0.text || ""))) return "pk";
  if (a0.noi) return "ban";
  let a1 = String(a0.text || "");
  return /thành tựu/i.test(a1) ? "tt" : a0.type === S || /trạng thái/i.test(a1) ? "tr" : "he";
}
function si(a0, a1) {
  return a0.beQuan || (a1 && a0.tuCo && !a0.noi && (a0.loai === "exp" || a0.loai === "qi"))
    ? "tip"
    : "tb";
}
function bo({ f: a0, dz: a1, nutHinh: a2, bus: a3 }) {
  T.vaoDanhSach = !0;
  let a4 = { ds: [], moi: 0, demNhip: !1, bq: null, ngoi: !1, batDau: 0, kn: 0, ck: 0 },
    a5 = { ds: [], moi: 0 },
    a6 = "",
    a7 = [864, 784, 644, 644],
    a8 = a2(
      "mkh-tin-i mkh-i-thong-bao mkh-tren-sb",
      { x: a7[0], y: a7[2], w: 44, h: 44, ax: "c", ay: "b" },
      () => as(a6 === "tb" ? "" : "tb"),
    ),
    a9 = a2(
      "mkh-tin-i mkh-i-tin-bq mkh-tren-sb",
      { x: a7[1], y: a7[3], w: 44, h: 44, ax: "c", ay: "b" },
      () => as(a6 === "tip" ? "" : "tip"),
    );
  (a8.setAttribute("aria-label", ht.tb), a9.setAttribute("aria-label", ht.tip));
  let aa = w("span", "mkh-tin-so hidden"),
    ab = w("span", "mkh-tin-so hidden");
  (a8.append(aa), a9.append(ab));
  let ac = (av, aw, ax) => {
      let ay = a1(w("div", "mkh-tin mk-hop-meo mk-meo hidden " + av), {
        x: 420,
        y: 106,
        w: 440,
        h: 330,
        ax: "c",
        ay: "b",
      });
      ((ay.style.left = "max(calc(50% - 220px), 433px)"),
        (ay.style.right = "max(calc(50% - 220px), 436px)"),
        (ay.style.width = "auto"),
        ay.append(w("div", "mkh-tin-tieu", aw), w("div", "mkh-tin-phu", ax)));
      let az = g({ kieu: "x", nhan: "Đóng", onBam: () => as("") });
      return (az.classList.add("mkh-tin-x"), ay.append(az), a0.append(ay), ay);
    },
    ad = ac("is-tip", ht.tip, ht.tipPhu),
    ae = w("div", "mkh-tin-the mkh-tin-phien"),
    af = w("div", "mkh-tin-the mkh-tin-bq hidden"),
    ag = w("div", "mkh-tin-bq-chu"),
    ah = g({ kieu: "nho", w: 220, chu: "", onBam: () => a4.bq && a4.bq.nhan && a4.bq.nhan() });
  (ah.classList.add("mkh-tin-bq-nut"), af.append(ag, ah));
  let aj = w("div", "mkh-tin-ds");
  ad.append(ae, af, aj);
  let ak = ac("is-tb", ht.tb, ht.tbPhu),
    al = w("div", "mkh-tin-ds"),
    am = g({
      kieu: "nho",
      w: 170,
      chu: ht.xoa,
      onBam: () => {
        ((a5.ds.length = 0), (a5.moi = 0), ar());
      },
    });
  (am.classList.add("mkh-tin-xoa"), ak.append(al, am));
  let an = (av) => {
      let aw = w("div", "mkh-tin-dong"),
        [ax, ay] = go[av.loai] || go.he,
        az = w("span", "mkh-tin-chu");
      return (
        av.chu.includes("ξ") ? U(az, av.chu) : (az.textContent = av.chu.replace(/<[^>]*>/g, "")),
        aw.append(w("span", "mkh-tin-gio", oi(av.at)), w("span", "mkh-tin-loai " + ay, ax), az),
        av.n > 1 && aw.append(w("span", "mkh-tin-lap", "×" + av.n)),
        aw
      );
    },
    ap = (av, aw, ax) => {
      if (((av.textContent = ""), aw.length === 0)) {
        av.append(w("div", "mkh-tin-dong is-rong", ax));
        return;
      }
      av.append(...aw.map(an));
    },
    aq = (av, aw, ax) => {
      (av.classList.toggle("hidden", aw <= 0 && !ax),
        av.classList.toggle("is-tron", aw <= 0 && ax),
        (av.textContent = aw > 0 ? (aw > 99 ? "99+" : String(aw)) : ""));
    };
  function ar() {
    (aq(ab, a4.moi, !!a4.bq),
      aq(aa, a5.moi, !1),
      a3.emit("mkh:tin-so", a4.moi + a5.moi),
      a6 === "tip"
        ? ((ae.textContent = ""),
          ae.append(
            w(
              "b",
              "",
              a4.ngoi ? ht.dangNgoi(Math.floor((Date.now() - a4.batDau) / 60000)) : ht.khongNgoi,
            ),
          ),
          (a4.ngoi || a4.kn > 0 || a4.ck > 0) &&
            ae.append(
              w("br"),
              ht.congDon + "Kinh nghiệm ",
              w("span", "mkh-tin-so-xanh", "+" + yo(a4.kn)),
              " · Chân khí ",
              w("span", "mkh-tin-so-xanh", "+" + yo(a4.ck)),
            ),
          af.classList.toggle("hidden", !a4.bq),
          a4.bq &&
            ((ag.textContent = ""),
            ag.append(w("b", "", a4.bq.tieuDe || ""), "\x20" + (a4.bq.loi || "")),
            (ah.textContent = a4.bq.nutChu || "")),
          ap(aj, a4.ds, ht.rongTip))
        : a6 === "tb" && ap(al, a5.ds, ht.rong));
  }
  function as(av) {
    ((a6 = av),
      ad.classList.toggle("hidden", av !== "tip"),
      ak.classList.toggle("hidden", av !== "tb"),
      a9.classList.toggle("is-bat", av === "tip"),
      a8.classList.toggle("is-bat", av === "tb"),
      document.documentElement.classList.toggle("mkh-tin-mo", !!av),
      av === "tip" ? ((a4.moi = 0), (a4.demNhip = !1)) : av === "tb" && (a5.moi = 0),
      ar());
  }
  document.addEventListener(
    "pointerdown",
    (av) => {
      let aw = av.target;
      a6 && !ad.contains(aw) && !ak.contains(aw) && !a9.contains(aw) && !a8.contains(aw) && as("");
    },
    !0,
  );
  let au = (av, aw) => {
    let ax = av[0];
    return ax && ax.chu === aw.chu && ax.loai === aw.loai
      ? ((ax.n = (ax.n || 1) + 1), (ax.at = aw.at), !0)
      : (av.unshift(aw), av.length > fo && (av.length = fo), !1);
  };
  return (
    a3.on("notice:phai", (av) => {
      if (!av || typeof av.text != "string" || av.text === "") return;
      let aw = Date.now();
      if (si(av, a4.ngoi) === "tip") {
        let ax = !av.beQuan;
        ax && av.so > 0 && (a4[av.loai === "qi" ? "ck" : "kn"] += av.so);
        let ay = au(a4.ds, { at: aw, chu: av.text, loai: "bq" });
        a6 !== "tip" &&
          (!ay || a4.moi === 0) &&
          (!ax || !a4.demNhip) &&
          (a4.moi++, (a4.demNhip = a4.demNhip || ax));
      } else {
        let az = ii(av),
          aA = au(a5.ds, { at: aw, chu: av.text, loai: az });
        a6 !== "tb" && (!aA || a5.moi === 0) && a5.moi++;
      }
      ar();
    }),
    a3.on("dazuo:self", (av) => {
      let aw = !!av && av.mode !== B;
      (aw && !a4.ngoi && ((a4.batDau = Date.now()), (a4.kn = 0), (a4.ck = 0)),
        (a4.ngoi = aw),
        ar());
    }),
    a3.on("biguan:tip", (av) => {
      (av && av.on
        ? (a4.bq ||
            (au(a4.ds, {
              at: Date.now(),
              chu: (av.tieuDe || "") + "\x20" + (av.loi || ""),
              loai: "bq",
            }),
            a6 !== "tip" && a4.moi++),
          (a4.bq = av))
        : (a4.bq = null),
        ar());
    }),
    setInterval(() => a6 === "tip" && a4.ngoi && ar(), 30000),
    ar(),
    { iTip: a9, iTb: a8, bTip: ad, bTb: ak, moBang: as, tip: a4, tb: a5 }
  );
}
var ai = {
    "is-purple": "#9933fa",
    "is-yellow": "#ffff00",
    "is-dodger": "#1e90ff",
    "is-green": "#00ff00",
  },
  ci = { x: 404, y: 562, w: 472, h: 158 },
  hi = { x: 590.5, y: 612, w: 100, h: 100 },
  ri = { x: 567, y: 568, w: 147, h: 107 };
function xo(a0, a1) {
  return H(Math.max(0, a0 | 0), Math.max(0, a1 | 0)).map((a2) => ({
    chu: a2.text.replace(/\n$/, ""),
    mau: ai[a2.tone],
  }));
}
function vo(a0) {
  let { dz: a1, tao: a2, nutHinh: a3, bus: a4, ctx: a5 } = a0;
  a5.addStyle("css/m/chan-khi.css");
  let a6 = { now: 0, max: 0 };
  a1(a2("mkh-vom-ck mkh-i-chan-khi"), { ...ci, ax: "c", ay: "b" });
  let a7 = () => a4.emit("mkh:day-doi"),
    a8 = a3("mkh-vom-nut", { ...ri, ax: "c", ay: "b" }, a7);
  a8.setAttribute("aria-label", "Ẩn / hiện thanh chức năng");
  let a9 = !1,
    aa = a3("mkh-vom-cau", { ...hi, ax: "c", ay: "b" }, () => {
      if (a9) {
        a9 = !1;
        return;
      }
      (a7(), k((ad) => j({ neo: aa, w: 360, dong: xo(a6.now, a6.max), xuyen: ad })));
    });
  aa.setAttribute("aria-label", "Chân khí");
  let ab = 0,
    ac = () => clearTimeout(ab);
  aa.addEventListener("pointerdown", (ad) => {
    ((a9 = !1),
      ac(),
      (ad.button || 0) === 0 &&
        (ab = setTimeout(() => {
          ((a9 = !0), j({ neo: aa, w: 360, dong: xo(a6.now, a6.max) }));
        }, I)));
  });
  for (let ad of ["pointerup", "pointercancel", "pointerleave"]) aa.addEventListener(ad, ac);
  return (
    aa.addEventListener("contextmenu", (ae) => ae.preventDefault()),
    a4.on("zhenqi", (ae) => {
      ae &&
        ((a6.now = ae.now | 0),
        (a6.max = ae.max | 0),
        aa.style.setProperty(
          "--mkh-qi-cau",
          'url("' + Z(K + "?frame=" + L(a6.now, a6.max)) + "\x22)",
        ));
    }),
    { cau: aa, nut: a8 }
  );
}
var pn = ".sx-name.is-link, .sx-you.is-link, .vc-bubble",
  Lo = ".it-chat-link, .wm-chat-pos",
  li = () => {};
function wo({ ui: a0, bus: a1, dz: a2, tao: a3, nutHinh: a4 }) {
  let a5 = a2(a3("mkh-chat mkh-tren-sb"), { x: 81, y: 574, w: 280, h: 116, ay: "b" }),
    a6 = a3("mkh-chat-chu", null, a5),
    a7 = new WeakMap();
  function a8() {
    let ab = a0.querySelector(".chat-panel .chat-log");
    if (!ab) return;
    let ac = [...ab.children].filter((ad) => ad.dataset.all === "1").slice(-8);
    a6.textContent = "";
    for (let ad of ac) {
      let ae = ad.cloneNode(!0);
      (ae.classList.remove("hidden"), a7.set(ae, ad));
      for (let af of ae.querySelectorAll(Lo)) af.addEventListener("click", li);
      a6.append(ae);
    }
    a6.scrollTop = a6.scrollHeight;
  }
  (a1.on("chat:hud", () => setTimeout(a8, 0)),
    a8(),
    a6.addEventListener("click", (ab) => {
      let ac = ab.target.closest(pn),
        ad = ac && ac.closest(".chat-line"),
        ae = ad && a7.get(ad);
      if (!ae) return;
      let af = [...ad.querySelectorAll(pn)].indexOf(ac),
        ag = ae.querySelectorAll(pn)[af];
      ag &&
        (ab.stopPropagation(),
        ag.dispatchEvent(
          new MouseEvent("click", { bubbles: !0, clientX: ab.clientX, clientY: ab.clientY }),
        ));
    }),
    a5.addEventListener("click", (ab) => {
      ab.target.closest(pn + ",\x20" + Lo) || a1.emit("m:chat", { open: !0 });
    }),
    a4("mkh-i-chat-nut mkh-tren-sb", { x: 30, y: 603, w: 46, h: 39, ay: "b" }, () =>
      a1.emit("m:chat", { open: !0 }),
    ).setAttribute("aria-label", "Mở khung chat"));
  let a9 = a4("mkh-i-chat-mo mkh-tren-sb", { x: 30, y: 648, w: 46, h: 39, ay: "b" }, () =>
    aa(!a5.classList.contains("is-thu")),
  );
  function aa(ab) {
    (a5.classList.toggle("is-thu", ab),
      a9.classList.toggle("is-thu", ab),
      a9.setAttribute("aria-label", ab ? "Mở rộng khung chat" : "Thu gọn khung chat"),
      a9.setAttribute("aria-pressed", String(ab)),
      ab || (a6.scrollTop = a6.scrollHeight));
  }
  return (aa(!1), { theoLuoi: (ab) => aa(!ab) });
}
var Co = 120,
  Xn = 690,
  mi = 372,
  vt = {
    level: "Cấp: ",
    needPlayer: "Hãy chọn một người chơi làm mục tiêu trước",
    tuoi: "Chơi quá 180 phút một ngày sẽ ảnh hưởng xấu đến sức khoẻ",
    qi: (a0, a1) => "Chân khí: " + Math.max(0, a0) + "/" + Math.max(0, a1),
    pkTieu: "Chế độ PK",
    pkGhi: "Chạm chế độ để đổi · chạm người chơi để tấn công",
    pkKhoa: "Bản đồ này cố định chế độ PK, không đổi được",
    qiDong: [
      "Ngồi thiền giúp tích tụ chân khí",
      "Chân khí có thể đả thông huyệt vị, thăng cấp võ công, luyện trang bị...",
    ],
  },
  ui = [
    { ten: "ruong-dong", x: 1003, y: 409, viec: (a0) => a0.bus.emit("depot:open") },
    { ten: "cai-dat", x: 1097, y: 409, viec: (a0) => a0.phim("KeyS", "study") },
    { ten: "chien-luc", x: 1191, y: 409, viec: () => M("zhandouli") },
    {
      ten: "chinh-phuc",
      x: 1003,
      y: 489,
      chu: "Chinh Phục",
      viec: (a0) => a0.bus.emit("arena:open"),
    },
    { ten: "cua-hang", x: 1097, y: 489, viec: (a0) => a0.phim("KeyO", "mall") },
    { ten: "bxh", x: 1191, y: 489, viec: (a0) => a0.phim("KeyK", "rank") },
    { ten: "nhiem-vu", x: 1003, y: 569, viec: (a0) => a0.phim("KeyQ", "task") },
    {
      ten: "hoat-dong",
      x: 1097,
      y: 569,
      viec: (a0) => a0.bus.emit("daily:open", { panel: "active" }),
    },
    {
      ten: "xem-tin",
      x: 1191,
      y: 569,
      viec: (a0) => a0.bus.emit("daily:open", { panel: "benefit" }),
    },
    { ten: "hao-huu", x: 1003, y: 649, viec: (a0) => a0.phim("KeyF", "friend") },
    { ten: "to-doi", x: 1097, y: 649, viec: (a0) => a0.phim("KeyT", "team") },
    { ten: "bang-hoi", x: 1191, y: 649, viec: (a0) => a0.phim("KeyG", "party") },
  ],
  di = [
    { ten: "vo-cong", x: 408, code: "KeyV", name: "skill" },
    { ten: "thu-cuoi", x: 481, code: "KeyN", name: "ride" },
    { ten: "nhan-vat", x: 738, code: "KeyC", name: "char" },
    { ten: "tui-do", x: 811, code: "KeyB", name: "backpack" },
  ];
function pi(a0) {
  let a1 = a0.level >= Co ? 1 : a0.expNeed > 0 ? Math.max(0, Math.min(1, a0.exp / a0.expNeed)) : 0;
  return { r: a1, chu: "EXP " + (Math.floor(a1 * 10000) / 100).toFixed(2).replace(".", ",") + "%" };
}
var Un = null;
function fi(a0) {
  if (!(a0 > 0)) return "";
  let a1 = Math.ceil(a0 / 1000);
  if (a1 >= 86400) return Math.floor(a1 / 86400) + "d";
  if (a1 >= 3600) return Math.floor(a1 / 3600) + "h";
  let a2 = Math.floor(a1 / 60),
    a3 = a1 % 60;
  return a2 + ":" + (a3 < 10 ? "0" : "") + a3;
}
function ji(a0) {
  return (Un || (Un = t(a0).then(() => gi(a0))), Un);
}
function gi(a0) {
  let { bus: a1, game: a2, scene: a3 } = a0,
    a4 = a0.ui || document.getElementById("ui"),
    a5 = document.documentElement,
    a6 = a0.keys;
  (a5.classList.add("mk-hud"), a0.addStyle("css/m/hud.css"));
  let a7 = A({ full: !0, ten: "mkh", an: !0 }),
    a8 = (cs, cu) => {
      let cv = cs.style,
        cw = cu.ax || "l";
      return (
        cu.x != null &&
          (cw === "r"
            ? (cv.right = 1280 - cu.x - cu.w + "px")
            : cw === "c"
              ? (cv.left = "calc(50% - " + (640 - cu.x) + "px)")
              : (cv.left = cu.x + "px")),
        cu.y != null &&
          (cu.ay === "b" ? (cv.bottom = 720 - cu.y - cu.h + "px") : (cv.top = cu.y + "px")),
        cu.w != null && (cv.width = cu.w + "px"),
        cu.h != null && (cv.height = cu.h + "px"),
        cs
      );
    },
    a9 = (cs, cu, cv = a7) => {
      let cw = w("div", cs, cu);
      return (cv.append(cw), cw);
    },
    aa = (cs, cu, cv, cw = a7) => {
      let cx = w("button", "mkh-nut " + cs);
      return (
        (cx.type = "button"),
        a8(cx, cu),
        y(cx),
        cx.addEventListener("click", () => {
          (cx.blur(), cv());
        }),
        cw.append(cx),
        cx
      );
    },
    ab = (cs, cu) => {
      (cu && a1.emit("ui:function", { name: cu, key: cs }), a6.press(cs));
    },
    ac = (cs) => a1.emit("notice", { type: 1, text: cs }),
    ad = null,
    af = () => ad,
    ag = a9("mkh-nv");
  x(ag, { x: 0, y: 0, w: 445, h: 128 });
  let ah = w("img", "mkh-nv-anh");
  ((ah.alt = ""),
    (ah.draggable = !1),
    ag.append(ah),
    a9("mkh-nv-nen", null, ag),
    a9("mkh-nv-hoa", null, ag));
  let aj = a9("mkh-nv-ten", "", ag),
    ak = a9("mkh-nv-cap", "", ag),
    al = w("span", "mkh-so");
  ak.append(vt.level, al);
  let am = (cs) => {
      let cu = a9("mkh-thanh " + cs, null, ag),
        cv = a9("mkh-thanh-day", null, cu),
        cw = a9("mkh-thanh-so", "", cu);
      return (cx, cy) => {
        let cz = cy > 0 ? Math.max(0, Math.min(1, cx / cy)) : 0;
        ((cv.style.width = (cz * 100).toFixed(2) + "%"),
          (cw.textContent = Math.max(0, cx) + "/" + Math.max(0, cy)));
      };
    },
    ap = am("is-hp"),
    aq = am("is-mp"),
    ar = am("is-tl"),
    as = a9("mkh-nv-exp", null, ag),
    au = o({ x: 0, y: 0, w: 100, h: 8, chu: "khong", mau: "vang", vao: a7 });
  au.el.classList.add("mkh-exp");
  let av = w("span", "mkh-exp-chu", ""),
    aw = w("button", "mkh-nut mkh-thanh-cham");
  ((aw.type = "button"), ag.append(aw));
  let ax = aa("mkh-luc", {}, () => M("zhandouli"), ag);
  ax.append(w("span", "mkh-luc-tieu", "Lực chiến"));
  let ay = w("span", "mkh-luc-so", "");
  ax.append(ay);
  let az = aa(
      "mkh-pk-chip mkh-i-pk-hoa",
      { x: 291, y: 38, w: 93, h: 28 },
      () => bU(!bN.classList.contains("is-mo")),
      ag,
    ),
    aA = aa("mkh-i-kenh", { x: 12, y: 84, w: 70, h: 33 }, () => M("line"), ag),
    aB = w("span", "mkh-tin-so mkh-kenh-so hidden"),
    aC = w("span", "mkh-kenh-dt hidden", "ĐT");
  aA.append(aB, aC);
  let aD = (cs) => {
    let cu = cs && cs.id > 0 ? cs.id : 0;
    ((aB.textContent = cu ? String(cu) : ""),
      aB.classList.toggle("hidden", !cu),
      aC.classList.toggle("hidden", !cu || !cs.mobile));
  };
  (a1.on("self:channel", aD),
    aD(a2.channel),
    ah.addEventListener("click", () => {
      let cs = a4.querySelector(".hud-self .frame-avatar");
      cs && cs.click();
    }));
  let aE = () => a1.emit("power:peek"),
    aF = 0,
    aG = 0,
    aH = new Map(),
    aI = (cs) => {
      cs &&
        ((aF = cs.id),
        (aj.textContent = cs.name || ""),
        (ah.src = J(aH.get(cs.id)) || J(cs.sex === 1 ? 30 : 10)));
    },
    aJ = (cs) => {
      if (!cs) return;
      (cs.level !== aG && ((aG = cs.level), (al.textContent = String(cs.level)), aE()),
        ap(cs.hp, cs.maxHp));
      let cu = cs.level >= Co;
      as.style.width = cu
        ? "100%"
        : cs.expNeed > 0
          ? Math.min(100, (cs.exp / cs.expNeed) * 100).toFixed(2) + "%"
          : "0%";
      let cv = pi(cs);
      (au.datGiaTri(cv.r, 1), (av.textContent = cv.chu));
    };
  (a1.on("self:info", aI),
    a1.on("self:name", ({ name: cs }) => {
      aj.textContent = cs;
    }),
    a1.on("player:head", ({ id: cs, head: cu }) => {
      (aH.set(cs, cu), cs === aF && J(cu) && (ah.src = J(cu)));
    }),
    a1.on("attr:head", ({ head: cs }) => {
      (aH.set(aF, cs), J(cs) && (ah.src = J(cs)));
    }),
    a1.on("self:attr", aJ),
    a1.on("skill:mp", ({ mp: cs, mpMax: cu }) => aq(cs, cu)));
  let aK = !1;
  (a1.on("self:pp", ({ pp: cs, ppMax: cu }) => {
    ((aK = !0), ar(cs, cu));
  }),
    a1.on("attr:sheet", (cs) => {
      !aK && cs && cs.maxPp > 0 && ar(cs.maxPp, cs.maxPp);
    }),
    a1.on("power:self", ({ total: cs }) => {
      ay.textContent = String(Math.max(0, Math.floor(cs))).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }),
    a1.on("scene:enter", () => aE()),
    a2.items &&
      typeof a2.items.onChange == "function" &&
      a2.items.onChange((cs) => {
        cs === "body" && aE();
      }),
    aI(a2.self && a2.self.id ? a2.self : null),
    aJ(a2.attr && a2.attr.maxHp ? a2.attr : null));
  let aL = [
      {
        field: "hpCount",
        y: 46.7,
        below: P["血量低于"],
        use: P["自动使用生命恢复药"],
        mau: "#ff7a6a",
        anh: "is-hp",
      },
      {
        field: "mpCount",
        y: 61.15,
        below: P["内力低于"],
        use: P["自动使用内力恢复药"],
        mau: "#6ab4ff",
        anh: "is-mp",
      },
      {
        field: "spCount",
        y: 75.59,
        below: P["体力低于"],
        use: P["自动使用体力恢复药"],
        mau: "#ffe45a",
        anh: "is-tl",
      },
    ],
    aM = a9("mkh-hoi hidden", null, a7),
    aN = a9("mkh-hoi-tieu", "", aM),
    aO = a9("mkh-hoi-ranh", null, aM),
    aP = w("i");
  aO.append(aP);
  let aQ = a9("mkh-hoi-nut", null, aM);
  a9("mkh-hoi-keo", null, aM);
  let aR = null,
    aS = () => {
      if (!aR) return;
      let cs = aL[aR.i],
        cu = aR.v[aR.i];
      aN.textContent = cs.use.trim() + " khi " + cs.below.trim() + "\x20";
      let cv = w("b", "", cu + "%");
      ((cv.style.color = cs.mau),
        aN.append(cv),
        (aP.style.width = cu + "%"),
        (aO.className = "mkh-hoi-ranh " + cs.anh),
        (aQ.style.left = 12 + (cu / 100) * 276 + "px"));
    },
    aT = () => {
      if (!aR) return;
      let { v: cs, goc: cu } = aR;
      ((aR = null),
        aM.classList.add("hidden"),
        cs.some((cv, cw) => cv !== cu[cw]) &&
          a2.auto &&
          typeof a2.auto.setValues == "function" &&
          a2.auto.setValues(cs[0], cs[1], cs[2]));
    };
  (aw.addEventListener("click", (cs) => {
    aw.blur();
    let cu = a2.auto && a2.auto.state && a2.auto.state.cfg;
    if (!cu) return;
    let cv = aw.getBoundingClientRect(),
      cw = cv.height > 0 ? 38 + ((cs.clientY - cv.top) / cv.height) * 46 : aL[0].y,
      cx = 0;
    aL.forEach((cz, cA) => {
      Math.abs(cz.y - cw) < Math.abs(aL[cx].y - cw) && (cx = cA);
    });
    let cy = aR ? aR.v : aL.map((cz) => Math.max(0, Math.min(100, cu[cz.field] | 0)));
    ((aR = { i: cx, v: cy, goc: aR ? aR.goc : cy.slice() }), aM.classList.remove("hidden"), aS());
  }),
    aM.addEventListener("pointerdown", (cs) => {
      let cu = aO.getBoundingClientRect(),
        cv = aM.getBoundingClientRect().top,
        cw = cu.height > 0 ? cu.height / 12 : 1;
      if (!aR || cs.clientY < cv + 20 * cw) return;
      cs.preventDefault();
      let cx = (cz) => {
        aR &&
          cu.width > 0 &&
          ((aR.v[aR.i] = Math.max(
            0,
            Math.min(100, Math.trunc(((cz.clientX - cu.left) / cu.width) * 100)),
          )),
          aS());
      };
      cx(cs);
      let cy = () => {
        (window.removeEventListener("pointermove", cx),
          window.removeEventListener("pointerup", cy),
          window.removeEventListener("pointercancel", cy));
      };
      (window.addEventListener("pointermove", cx),
        window.addEventListener("pointerup", cy),
        window.addEventListener("pointercancel", cy));
    }),
    document.addEventListener(
      "pointerdown",
      (cs) => {
        aR && !aM.contains(cs.target) && cs.target !== aw && aT();
      },
      !0,
    ),
    a1.on("scene:enter", aT));
  let aU = aa("mkh-i-tuoi mkh-tuoi", { x: 433, y: 10, w: 212, h: 62 }, () => {
      j({ neo: aU, w: 300, dong: [{ chu: vt.tuoi }] });
    }),
    aV = a0.mobile && a0.mobile.pad;
  (aV && aV.panels && typeof aV.panels.setView == "function" && aV.panels.setView(lo(a0)),
    a1.on("cai-dat:pad", (cs) => {
      aV &&
        aV.panels &&
        typeof aV.panels.settingsApi == "function" &&
        (cs.api = aV.panels.settingsApi());
    }));
  let aW = (cs) => {
    !(cs && cs.id > 0) ||
      Q() ||
      (R(),
      setTimeout(() => {
        n({
          tieuDe: "Gợi ý",
          chu: "Màn hình nhiều thông báo?\nVào Cài đặt → Tài khoản → Thông báo để tắt từng loại.",
          dongY: "Mở Cài đặt",
          huy: "Đã hiểu",
        }).then((cu) => {
          cu && a1.emit("settings:open", { tab: "account" });
        });
      }, 3000));
  };
  (a1.on("self:info", aW), aW({ id: V() }));
  let aX = a9("mkh-nvu");
  x(aX, { x: 100, y: 87, w: 301, h: 251 });
  let aY = a9("mkh-nvu-than", null, aX),
    aZ = [],
    b0 = [
      a9("mkh-nvu-the is-1", null, aY),
      a9("mkh-nvu-the is-2", null, aY),
      a9("mkh-nvu-the is-3", null, aY),
    ],
    b1 = 0,
    b2 = (cs) => {
      ((b1 = cs),
        aZ.forEach((cu, cv) => cu.classList.toggle("is-chon", cv === cs)),
        b0.forEach((cu, cv) => cu.classList.toggle("hidden", cv !== cs)));
    },
    b3 = [() => ab("KeyQ", "task"), () => ab("KeyT", "team"), () => a1.emit("formation:open")];
  for (let cs = 0; cs < 3; cs++)
    aZ.push(
      aa(
        "mkh-the mkh-i-the-" + (cs + 1),
        { x: 100 * cs, y: 0, w: cs === 2 ? 101 : 100, h: 45 },
        () => {
          (b2(cs), b3[cs]());
        },
        aX,
      ),
    );
  b2(0);
  let b4 = "vlcm.m.nvu-thu.",
    b5 = aa(
      "mkh-nvu-mui",
      { x: 303, y: 3, w: 24, h: 39 },
      () =>
        c1 ? c2(!aX.classList.contains("is-pk-mo")) : b6(!aX.classList.contains("is-thu"), !0),
      aX,
    );
  z(b5, 24, 39);
  function b6(cu, cv) {
    if (
      (aX.classList.toggle("is-thu", cu),
      b5.classList.toggle("is-thu", cu),
      b5.setAttribute(
        "aria-label",
        cu ? "Mở khung theo dõi nhiệm vụ" : "Thu gọn khung theo dõi nhiệm vụ",
      ),
      cv)
    ) {
      let cw = c6();
      cw && c5() && cw.setItem(b4 + c5(), cu ? "1" : "0");
    }
  }
  b6(!1, !1);
  let b7 = w("div", "mkh-tran", "Chưa mở trận pháp");
  (b7.addEventListener("click", () => a1.emit("formation:open")),
    b0[1].append(b7),
    a1.on("formation:state", ({ index: cu, name: cv }) => {
      b7.textContent = cu > 0 && cv ? cv : "Chưa mở trận pháp";
    }));
  let b8 = (cu, cv) => {
      let cw = a4.querySelector(cu);
      return (cw && cw.parentNode !== cv && cv.append(cw), cw);
    },
    b9 = wo({ ui: a4, bus: a1, dz: a8, tao: a9, nutHinh: aa }),
    ba = a8(a9("mkh-info"), { x: 30, y: 699, w: 343, h: 15, ay: "b" });
  (ba.append(w("span", "mkh-ver", Y ? "v" + Y : ""), av),
    a8(a9("mkh-chan-khi mkh-tren-sb"), { x: 405, y: 568, w: 471, h: 152, ax: "c", ay: "b" }),
    vo({ f: a7, dz: a8, tao: a9, nutHinh: aa, bus: a1, ctx: a0 }));
  for (let cu of di)
    aa(
      "mkh-i-" + cu.ten + " mkh-tren-sb mkh-hang-nut",
      { x: cu.x, y: 648, w: 60, h: 60, ax: "c", ay: "b" },
      () => ab(cu.code, cu.name),
    );
  let bb = bo({ f: a7, dz: a8, nutHinh: aa, bus: a1 }),
    bc = null;
  a1.on("mkh:tin-so", (cv) => {
    let cw = document.querySelector(".vl-pad .mkh-dk-act");
    cw &&
      ((bc =
        bc && bc.parentNode === cw
          ? bc
          : cw.appendChild(w("span", "mkh-tin-so mkh-act-so hidden"))),
      bc.classList.toggle("hidden", !(cv > 0)),
      (bc.textContent = cv > 99 ? "99+" : String(cv)));
  });
  let bd = a9("mkh-sub");
  ((bd.style.top = "7px"), (bd.style.right = "265px"));
  let bf = a9("mkh-sub-hang", null, bd),
    bg = aa("mkh-i-cua-hang mkh-sub-ch", { w: 60, h: 60 }, () => ab("KeyO", "mall"), bd),
    bh = aa("mkh-i-sub-mui mkh-sub-mui", { x: 1015, y: 24, w: 24, h: 39, ax: "r" }, () => {
      let cv = !bd.classList.contains("is-thu");
      ((bf.style.maxWidth = (cv ? bf.scrollWidth : 0) + "px"),
        (bf.style.maxHeight = (cv ? bf.scrollHeight : 60) + "px"),
        bf.offsetWidth,
        (bf.style.maxWidth = (cv ? 0 : bf.scrollWidth) + "px"),
        (bf.style.maxHeight = (cv ? 60 : bf.scrollHeight) + "px"),
        bd.classList.toggle("is-thu", cv),
        bh.classList.toggle("is-thu", cv));
    });
  bf.addEventListener("transitionend", (cv) => {
    cv.propertyName === "max-width" &&
      !bd.classList.contains("is-thu") &&
      ((bf.style.maxWidth = ""), (bf.style.maxHeight = ""));
  });
  let bi = () => {
    let cv = bf.querySelectorAll(".hud-event:not(.hidden)").length,
      cw = parseFloat(bd.style.maxWidth),
      cx = Number.isFinite(cw) ? Math.floor((cw - 8 - 66) / 70) : 4,
      cy = String(Math.max(1, Math.min(4, cx, cv || 1)));
    bd.style.getPropertyValue("--cot") !== cy && bd.style.setProperty("--cot", cy);
  };
  new MutationObserver(() => {
    (bi(), bl());
  }).observe(bf, { attributes: !0, attributeFilter: ["class"], childList: !0, subtree: !0 });
  let bj = y(z(w("button", "mkh-bo-chon hidden"), 52, 52));
  ((bj.type = "button"),
    bj.setAttribute("aria-label", "Bỏ chọn mục tiêu"),
    bj.addEventListener("click", () => a2.setTarget(null)),
    a7.append(bj));
  let bk = () => {
      let cv = a4.querySelector(":scope > .hud > .hud-target"),
        cw = !!cv && !!cv.parentElement && !cv.classList.contains("hidden");
      ((bd.style.maxWidth = ""),
        (bd.style.top = "7px"),
        (aU.style.clipPath = ""),
        bj.classList.toggle("hidden", !cw));
      let cx = (cL) => cL.offsetLeft + cL.offsetWidth + (parseFloat(cL.dataset.mkhDoi) || 0),
        cy = aU.offsetWidth > 0 && bd.offsetWidth > 0 ? Math.max(0, cx(bd) - cx(aU) - 8) : 1 / 0,
        cz = () => {
          (cy !== 1 / 0 && (bd.style.maxWidth = cy + "px"), bi());
        };
      if (!cw) {
        cz();
        return;
      }
      let cA = cv.parentElement.getBoundingClientRect(),
        cB = cA.width / (cv.parentElement.offsetWidth || cA.width || 1),
        cC = a7.getBoundingClientRect(),
        cD = cC.width / (a7.offsetWidth || cC.width || 1),
        cE = ag.getBoundingClientRect();
      (cv.style.setProperty("left", (cE.right + 8 * cD - cA.left) / cB + "px", "important"),
        cv.style.setProperty("top", (cC.top - cA.top) / cB + "px", "important"));
      let cF = cv.getBoundingClientRect(),
        cG = aU.getBoundingClientRect();
      (cG.width > 0 &&
        cG.left < cF.left &&
        (aU.style.clipPath =
          "inset(0 0 0 " + (cF.left - cG.left) / (cG.width / (aU.offsetWidth || cG.width)) + "px)"),
        (bj.style.left = (cF.right - cC.left) / cD + 8 + "px"),
        (bj.style.top = (cF.top + cF.height / 2 - cC.top) / cD - 26 + "px"));
      let cH = Math.max(
          26,
          (parseFloat(getComputedStyle(bj).getPropertyValue("--mk-hit")) || 40) * 0.55,
        ),
        cI = cF.right + (34 + cH + 2.5 + 0.5) * cD,
        cJ = bd.getBoundingClientRect(),
        cK = cy;
      (cJ.width > 0 && (cy = Math.min(cy, Math.max(0, (cJ.right - cI) / cD))),
        cz(),
        cy < cK &&
          bd.getBoundingClientRect().bottom + 52 * cD > Math.min(cC.bottom, innerHeight) &&
          ((cy = cK),
          (bd.style.maxWidth = ""),
          cz(),
          (bd.style.top = (cF.bottom - cC.top) / cD + 6 + "px")),
        by());
    },
    bl = () => requestAnimationFrame(bk);
  (a1.on("target", (cv) => {
    (cv || bj.classList.add("hidden"), bl());
  }),
    addEventListener("resize", () => setTimeout(bk, 300)),
    v(bl));
  let bm = a8(a9("mkh-bd"), { x: 1048, y: 10, w: 202, h: 227, ax: "r" }),
    bp = a9("mkh-bd-than", null, bm),
    bq = a9("mkh-bd-toa-do", "", bm),
    br = aa("mkh-bd-dau mkh-i-bd-dau", { x: 0, y: 0, w: 202, h: 51 }, () => a6.press("KeyM"), bm),
    bs = w("span", "mkh-bd-ten", "");
  br.append(bs);
  let bu = aa(
    "mkh-bd-mui mkh-i-bd-mui",
    { x: 163, y: 21, w: 21, h: 11 },
    () => {
      let cv = bm.classList.toggle("is-thu");
      bu.classList.toggle("is-thu", cv);
    },
    bm,
  );
  (bu.setAttribute("aria-label", "Thu/Phóng bản đồ"), z(bu, 21, 11));
  let bv = a8(a9("mkh-buff"), { x: 868, y: 90, w: 170, h: 83, ax: "r" });
  ((bv.dataset.vlTap = "1"), bv.addEventListener("click", () => a1.emit("buff:m-ds")));
  let bw = (cv, cw, cx, cy) => {
      let cz = -cx / cy + "px";
      cv.style.getPropertyValue(cw) !== cz && cv.style.setProperty(cw, cz);
    },
    bx = (cv) => {
      let cw = bz.getBoundingClientRect(),
        cx = getComputedStyle(document.documentElement),
        cy =
          (parseFloat(cx.getPropertyValue("--mk-hit")) || 40) *
          (parseFloat(cx.getPropertyValue("--mk-k")) || 1),
        cz = cw.width / (bz.offsetWidth || 1);
      if (!(cw.width > 0)) {
        (["--mui-el", "--mui-er", "--mui-et", "--mui-eb"].forEach((cL) =>
          bz.style.removeProperty(cL),
        ),
          cv.forEach((cL) =>
            ["--moi-el", "--moi-er", "--moi-eb"].forEach((cM) => cL.style.removeProperty(cM)),
          ));
        return;
      }
      let cA = Math.max(0, (cy - cw.width) / 2),
        cB = Math.max(0, (cy - cw.height) / 2),
        cC = 1 / 0,
        cD = 1 / 0,
        cE = 1 / 0,
        cF = 1 / 0;
      for (let cL of cv) {
        let cM = cL.getBoundingClientRect(),
          cN = cM.width / (cL.offsetWidth || 1),
          cO = 21.4 * cN,
          cP = Math.min(cO, Math.max(0, (cy - cM.width) / 2)),
          cQ = Math.max(0, cy - cM.height),
          cR = cP,
          cS = cP,
          cT = cQ;
        if (
          cw.left - cA < cM.right + cP &&
          cw.right + cA > cM.left - cP &&
          cw.top - cB < cM.bottom + cQ &&
          cw.bottom + cB > cM.top
        ) {
          if (cw.left >= cM.right - 0.5) {
            let cU = Math.max(0, cw.left - cM.right) / 2;
            ((cS = Math.min(cP, cU)), (cR = Math.min(cO, 2 * cP - cS)), (cC = Math.min(cC, cU)));
          } else {
            if (cw.right <= cM.left + 0.5) {
              let cV = Math.max(0, cM.left - cw.right) / 2;
              ((cR = Math.min(cP, cV)), (cS = Math.min(cO, 2 * cP - cR)), (cD = Math.min(cD, cV)));
            }
          }
          if (cw.top >= cM.bottom - 0.5) {
            let cW = Math.max(0, cw.top - cM.bottom);
            ((cT = Math.min(cQ, cW)), (cE = Math.min(cE, cW - cT)));
          } else cw.bottom <= cM.top + 0.5 && (cF = Math.min(cF, Math.max(0, cM.top - cw.bottom)));
        }
        (bw(cL, "--moi-el", cR, cN), bw(cL, "--moi-er", cS, cN), bw(cL, "--moi-eb", cT, cN));
      }
      for (let cX of bv.querySelectorAll(".buff-icons > .buff-face")) {
        let cY = cX.getBoundingClientRect();
        cY.width > 0 &&
          cY.left >= cw.right - 0.5 &&
          cY.top < cw.bottom &&
          cY.bottom > cw.top &&
          (cD = Math.min(cD, Math.max(0, cY.left - cw.right) / 2));
      }
      let cG = Math.min(cA, cC),
        cH = Math.min(cA, cD),
        cI = Math.min(cB, cE),
        cJ = Math.min(cB, cF),
        cK = bz.classList.contains("is-thu");
      (bw(bz, cK ? "--mui-er" : "--mui-el", Math.min(cC, 2 * cA - cH), cz),
        bw(bz, cK ? "--mui-el" : "--mui-er", Math.min(cD, 2 * cA - cG), cz),
        bw(bz, "--mui-et", Math.min(cE, 2 * cB - cJ), cz),
        bw(bz, "--mui-eb", Math.min(cF, 2 * cB - cI), cz));
    },
    by = () => {
      let cv = Math.max(90, bd.offsetTop + bd.offsetHeight + 8);
      document.documentElement.style.setProperty("--mkh-sub-day", String(cv - 4));
      {
        let cK = document.documentElement.style,
          cL = bd.getBoundingClientRect();
        cv - 4 + 200 > 350 && cL.width > 0
          ? cK.setProperty(
              "--mkh-the-r",
              Math.round(
                window.innerWidth - cL.left + 4 * (parseFloat(cK.getPropertyValue("--mk-k")) || 1),
              ) + "px",
            )
          : cK.removeProperty("--mkh-the-r");
      }
      let cw = cv + "px";
      bv.style.top !== cw && (bv.style.top = cw);
      let cx = [...document.querySelectorAll(".ico-tips-center.ico-tips-m > .ico-tip")],
        cy = cx.some((cM) => cM.getBoundingClientRect().right > bd.getBoundingClientRect().left),
        cz = b5.getBoundingClientRect(),
        cA = parseFloat(document.documentElement.style.getPropertyValue("--mkh-moi-dx")) || 0;
      !cy &&
        cz.width > 0 &&
        cx.some((cM) => cM.getBoundingClientRect().left - cA < cz.right + 4) &&
        (cy = !0);
      let cB = cv - 4,
        cC = [...document.querySelectorAll(".guide-bar .guide-btn")]
          .filter(
            (cM) => cM.offsetWidth > 0 && cM.closest(".guide-box").style.visibility !== "hidden",
          )
          .map((cM) => cM.getBoundingClientRect()),
        cD = aX.getBoundingClientRect();
      if (cy && cC.length && cD.width > 0) {
        let cM = Math.min(...cC.map((cO) => cO.left)),
          cN = Math.max(...cC.filter((cO) => cO.left < cM + 5).map((cO) => cO.right));
        if (cx.some((cO) => cO.getBoundingClientRect().left < cN + 4)) {
          let cO = getComputedStyle(document.documentElement),
            cP = Math.max(cD.top, b5.getBoundingClientRect().bottom + 2);
          cB = Math.max(
            cB,
            (cP + 40 + 6 - (parseFloat(cO.getPropertyValue("--mk-y")) || 0)) /
              (parseFloat(cO.getPropertyValue("--mk-k")) || 1),
          );
        }
      }
      let cE = document.documentElement.style,
        cF = bz.getBoundingClientRect(),
        cG = parseFloat(cE.getPropertyValue("--mkh-moi-dx")) || 0,
        cH = 0;
      if (cy && cF.width > 0 && cB < cv + 39 && cB + 36 > cv) {
        let cQ = cx
            .map((cT) => cT.getBoundingClientRect())
            .map((cT) => [cT.left - cG, cT.right - cG]),
          cR = cF.left - 4 - Math.max(...cQ.map((cT) => cT[1])),
          cS = cC.length
            ? Math.max(
                ...cC
                  .filter((cT) => cT.left < Math.min(...cC.map((cU) => cU.left)) + 5)
                  .map((cT) => cT.right),
              ) + 4
            : -1 / 0;
        cR >= 0
          ? (cH = 0)
          : Math.min(...cQ.map((cT) => cT[0])) + cR >= cS
            ? (cH = cR)
            : (cB = cv + 44);
      }
      let cI = cH ? cH + "px" : "0px";
      (cE.getPropertyValue("--mkh-moi-dx") !== cI && cE.setProperty("--mkh-moi-dx", cI),
        document.documentElement.style.setProperty("--mkh-sub-duoi", cy ? String(cB) : "0"));
      let cJ = 242 + (cv + 44 > 238 ? 84 : 0) + "px";
      (bv.style.right !== cJ && (bv.style.right = cJ), bx(cx));
    };
  new ResizeObserver(by).observe(bd);
  let bz = aa(
    "mkh-i-buff-mui",
    { w: 24, h: 39 },
    () => {
      (bv.classList.toggle("is-thu"),
        bz.classList.toggle("is-thu", bv.classList.contains("is-thu")),
        bA(),
        by());
    },
    bv,
  );
  (bz.setAttribute("aria-label", "Ẩn / hiện hiệu ứng"),
    z(bz, 24, 39),
    bz.addEventListener("click", (cv) => cv.stopPropagation()));
  function bA() {
    let cv = [...bv.querySelectorAll(".buff-icons > .buff-face")].filter(
      (cx) => cx.offsetWidth > 0,
    ).length;
    bz.classList.toggle("hidden", cv === 0);
    let cw = 148 - 35 * Math.min(5, cv) + "px";
    bz.style.left !== cw && (bz.style.left = cw);
  }
  (new MutationObserver(bA).observe(bv, { childList: !0, subtree: !0 }), bA());
  let bB = new WeakMap();
  setInterval(() => {
    let cv = a2.buffBar;
    if (!cv || !Array.isArray(cv.faces) || a7.classList.contains("hidden")) return;
    let cw = performance.now();
    for (let cx of cv.faces) {
      let cy = cx.entry;
      if (!cy || cx.node.parentNode !== cv.icons) continue;
      let cz = bB.get(cx.node);
      cz || ((cz = w("div", "mkh-buff-gio")), cx.node.append(cz), bB.set(cx.node, cz));
      let cA = cy.span > 0 && cy.endAt > cw ? fi(cy.endAt - cw) : "";
      cz.textContent !== cA && (cz.textContent = cA);
    }
    by();
  }, 500);
  let bC = a9("mkh-luoi hidden"),
    bD = (cv) => {
      let cw = a4.querySelector(cv);
      cw && cw.click();
    },
    bE = { bus: a1, phim: ab, xemTin: bM, bamPc: bD };
  for (let cv of ui) {
    let cw = { x: cv.x, y: cv.y, w: 60, h: 60, ax: "r", ay: "b" },
      cx = aa("mkh-i-g-" + cv.ten, cw, () => cv.viec(bE));
    (cv.chu && cx.append(w("span", "mkh-g-chu", cv.chu)), bC.append(cx));
  }
  let bF = bC.querySelector(".mkh-i-g-thu"),
    bG = bC.querySelector(".mkh-i-g-nhiem-vu"),
    bH = !1,
    bI = !1,
    bJ = () => {
      let cy = af();
      cy && cy.classList.toggle("mkh-cham-do", bH || bI);
    },
    bK = () => {
      for (let cy of [bG, aZ[0]])
        cy && (cy.classList.add("mkh-cham-nv"), cy.classList.toggle("mkh-cham-do", bI));
      bJ();
    },
    bL = (cy) => {
      ((bH = !!cy && (cy.unread > 0 || cy.gifts > 0)),
        bF && bF.classList.toggle("mkh-cham-do", bH),
        bJ());
    };
  (a1.on("mail:counts", bL),
    bL(a2.mail && a2.mail.counts()),
    a1.on("task:dot", (cy) => {
      ((bI = !!(cy && cy.on)), bK());
    }));
  function bM() {
    let cy = a3.target;
    if (!cy || cy.kind !== N || cy === a3.main) {
      ac(vt.needPlayer);
      return;
    }
    a1.emit("look:open", { id: cy.id });
  }
  let bN = a9("mkh-pk mk-hop-toi hidden");
  x(bN, { x: 284, y: 76, w: 610 });
  let bO = a9("mkh-pk-tieu", null, bN);
  bO.append(w("b", "", vt.pkTieu));
  let bP = w("button", "mk-nut mk-nut--x");
  ((bP.type = "button"),
    bP.setAttribute("aria-label", "Đóng"),
    bP.addEventListener("click", () => bU(!1)),
    bO.append(bP));
  let bQ = !1,
    bR = ["hoa", "to", "bang", "toan"],
    bS = G.map((cy, cz) => {
      let cA = w("button", "mkh-pk-dong is-" + bR[cz]);
      ((cA.type = "button"),
        cA.addEventListener("click", () => {
          if ((cA.blur(), bQ)) {
            (bT.classList.remove("is-nhay"), bT.offsetWidth, bT.classList.add("is-nhay"));
            return;
          }
          bU(!1);
          let cC = a4.querySelectorAll(".pk-menu .pk-check")[cz];
          cC && cC.click();
        }));
      let cB = w("span", "mkh-pk-chu");
      return (
        cB.append(
          w("span", "mkh-pk-l1", cy.line.replace(/^\[[^\]]*\]\s*/, "")),
          w("span", "mkh-pk-l2", cy.tip[1]),
        ),
        cA.append(w("span", "mkh-pk-tt mkh-i-pk-" + bR[cz]), cB, w("span", "mkh-pk-dau")),
        bN.append(cA),
        cA
      );
    }),
    bT = a9("mkh-pk-ghi", vt.pkGhi, bN);
  function bU(cy) {
    (bN.classList.toggle("hidden", !cy),
      bN.classList.toggle("is-mo", cy),
      a5.classList.toggle("mkh-pk-mo", cy));
  }
  document.addEventListener(
    "pointerdown",
    (cy) => {
      let cz = cy.target instanceof Element && cy.target.closest(".lead-tip");
      bN.classList.contains("is-mo") &&
        !bN.contains(cy.target) &&
        !az.contains(cy.target) &&
        !cz &&
        bU(!1);
    },
    !0,
  );
  let bV = (cy) => bS.forEach((cz, cA) => cz.classList.toggle("is-chon", cA === cy));
  bV(0);
  let bW = G[0].mode;
  a1.on("pk:mode", ({ mode: cy, locked: cz }) => {
    bQ = !!cz;
    let cA = Math.max(
      0,
      G.findIndex((cC) => cC.mode === cy),
    );
    ((az.className = az.className.replace(/mkh-i-pk-\w+/, "mkh-i-pk-" + bR[cA])),
      bV(cA),
      bN.classList.toggle("is-khoa", bQ),
      (bT.textContent = bQ ? vt.pkKhoa : vt.pkGhi));
    let cB = G[0].mode;
    (bW === cB && cy !== cB ? ca(0) : bW !== cB && cy === cB && ca(1), (bW = cy));
  });
  let bX = po(v),
    bY = e({
      ctx: a0,
      pad: aV,
      html: a5,
      onLuoi: (cy) => {
        (bC.classList.toggle("hidden", !cy),
          b9.theoLuoi(cy),
          c3(!cy),
          bZ(cy),
          a5.classList.toggle("mkh-man-kn", !cy),
          a1.emit("mkh:man", { luoi: cy }),
          bX());
      },
      menu: cd,
    });
  function bZ(cy) {
    a5.classList.toggle("mkh-day-an", !cy);
  }
  (a1.on("mkh:day-doi", () => bZ(a5.classList.contains("mkh-day-an"))),
    a1.on("jump:mode", (cy) => {
      let cz = !!(cy && cy.on);
      (a5.classList.toggle("mkh-nhay", cz), cz && bY && (bZ(!1), b9.theoLuoi(!1), c3(!0)));
    }));
  let c0 = 0,
    c1 = !1;
  function c2(cy) {
    (clearTimeout(c0),
      aX.classList.toggle("is-pk-mo", cy),
      cy
        ? aX.classList.remove("is-pk", "is-pk-di")
        : (aX.classList.add("is-pk-di"), (c0 = setTimeout(() => aX.classList.add("is-pk"), 250))));
  }
  function c3(cy) {
    (clearTimeout(c0),
      (c1 = cy),
      aX.classList.remove("is-pk-mo"),
      cy
        ? (aX.classList.add("is-pk-di"), (c0 = setTimeout(() => aX.classList.add("is-pk"), 250)))
        : (aX.classList.remove("is-pk"), aX.offsetWidth, aX.classList.remove("is-pk-di")));
  }
  let c4 = "vlcm.m.man.",
    c5 = () => (a2 && a2.self ? a2.self.id | 0 : 0),
    c6 = () => {
      try {
        return window.localStorage;
      } catch {
        return null;
      }
    },
    c7 = 0,
    c8 = () => {
      let cy = c5();
      if (!bY || !cy || cy === c7) return;
      c7 = cy;
      let cz = c6();
      b6(!!cz && cz.getItem(b4 + cy) === "1", !1);
      let cA = (cz ? cz.getItem(c4 + cy) : null) !== "pk";
      (cA !== bY.luoi && bY.datLuoi(cA), c9());
    };
  (bY && aX.classList.add("is-pk-di", "is-pk"),
    aa("mkh-i-nguoi mkh-i-npc", { x: 990, y: 242, w: 50, h: 50, ax: "r" }, () => {
      let cy = a3.main;
      if (!cy) return;
      let cz = null,
        cA = 1 / 0;
      for (let cB of a3.chars.values()) {
        if (cB.kind !== O || !a2.inView(cB)) continue;
        let cC = Math.hypot(cB.px - cy.px, cB.py - cy.py);
        cC < cA && ((cA = cC), (cz = cB));
      }
      cz && a2.interact(cz);
    }));
  function c9() {
    ad.classList.toggle("is-bat", !!(bY && bY.luoi));
  }
  let ca = (cy) => {
    if (bY) {
      (bY.luoi !== cy > 0 && bY.datLuoi(cy > 0), c9());
      let cz = c6();
      cz && c5() && cz.setItem(c4 + c5(), cy > 0 ? "hd" : "pk");
    }
  };
  ((ad = aa("mkh-i-luoi", { ...d, ax: "r" }, () => bY && ca(bY.luoi ? 0 : 1))),
    c9(),
    aX.addEventListener("m-man-hd", () => bY && !bY.luoi && !cb && ca(1)));
  let cb = !1,
    cc = !1;
  (a1.on("pad:editing", (cy) => {
    ((cb = !!(cy && cy.on)),
      bY &&
        (cb && (cc = bY.luoi), cc && bY.luoi === cb && (bY.datLuoi(!cb), c9()), cb || (cc = !1)));
  }),
    c8(),
    a1.on("scene:enter", c8),
    bY && bY.dung());
  function cd(cy, cz, cA) {
    if (cy === "action") cf(cz);
    else {
      if (cy === "potion") {
        let cB = cA | 0,
          cC = a2.items && a2.items.store,
          [cD, cE] = C[cB] || C[0],
          cF = "padPot" + cB,
          cG = new Map();
        if (cC && cC.slots) {
          for (let cJ of cC.slots.values())
            cJ && cJ.id >= cD && cJ.id <= cE && cG.set(cJ.id, (cG.get(cJ.id) || 0) + cJ.count);
        }
        let cH = aV.opt(cF),
          cI = [];
        for (let [cK, cL] of cG) {
          let cM = cC.def(cK);
          cI.push({ chu: (cM ? cM.name : cK) + "\x20x" + cL, onBam: () => aV.setOpt(cF, cK) });
        }
        (cI.push({ chu: "Tự chọn", onBam: () => aV.setOpt(cF, 0) }),
          m({
            neo: cz,
            w: 260,
            ds: cI,
            chon: cH === 0 ? cI.length - 1 : [...cG.keys()].indexOf(cH),
          }));
      }
    }
  }
  function cf(cy) {
    let cz = () => !!a3.target && a3.target.kind === N && a3.target !== a3.main,
      cA = [
        [0, "Tự Đánh", "tu-danh", () => a6.press("KeyZ"), "tt"],
        [0, "Chỉnh Tự Đánh", "chinh-tu-danh", () => M("afk-panel")],
        [0, "Trợ Chiến", "tro-chien", () => M("trochien")],
        [1, "Song Tu", "song-tu", () => cl(1), "cho"],
        [1, "Trị Thương", "tri-thuong", () => cl(2), "cho"],
        [1, "Tìm Song Tu", "tim-song-tu", () => cm(1)],
        [1, "Tìm Trị Thương", "tim-tri-thuong", () => cm(2)],
        [1, "Tâm Pháp", "tam-phap", () => a1.emit("dazuo:xinfa", { handled: !1 })],
        [2, "Tin bế quan", "gd-tin-bq", () => bb.moBang("tip"), "so-tip"],
        [2, "Thông báo", "gd-thong-bao", () => bb.moBang("tb"), "so-tb"],
        [2, "Thư", "gd-thu", () => ab("KeyH", "mail")],
        [2, "Tự Buff", "gd-buff", () => aV && aV.ctl.buff && aV.ctl.buff.tap && aV.ctl.buff.tap()],
        [2, "Ẩn Người Chơi", "gd-an-nguoi", () => bD(".minimap-players")],
        [2, "Chinh Phục", "gd-lien-server", () => bD(".ar-zhengfu")],
        [2, "Thông Tin BOSS", "gd-boss", () => bD(".minimap-zhengfu")],
        [2, "Thành Tựu", "gd-thanh-tuu", () => a1.emit("achieve:open")],
        [2, "Cá Nhân", "gd-danh-hieu", () => a1.emit("title:open")],
        [2, "Xem Mục Tiêu", "gd-xem-muc-tieu", bM],
        [2, "Bản Đồ", "gd-ban-do", () => ab("KeyM")],
        [2, "Chuyển Kênh", "gd-doi-kenh", () => M("line")],
        [2, "Âm Thanh", "gd-am-thanh", () => bD(".audio-btn")],
      ],
      cB = A({ ten: "mhd", z: 72 });
    ((cB.dataset.stack = "none"), document.documentElement.classList.add("mhd-mo"));
    let cC = (cU) => {
        (cU.key === "Escape" || cU.code === "Escape") &&
          (cU.preventDefault(), cU.stopImmediatePropagation(), cD());
      },
      cD = () => {
        (removeEventListener("keydown", cC, !0),
          cF(),
          cB.remove(),
          document.documentElement.classList.remove("mhd-mo"),
          cy.classList.remove("is-mo"),
          (cg = null));
      };
    (addEventListener("keydown", cC, !0), (ch = { dong: cD, co: new Set(X()) }));
    let cE = X().filter((cU) => cU.classList.contains("mhh-hop-moi"));
    cE.forEach((cU) => cU.classList.add("mhd-tren"));
    let cF = () => {
        ((ch = null), cE.forEach((cU) => cU.classList.remove("mhd-tren")));
      },
      cG = w("div", "mk-che");
    cG.addEventListener("pointerdown", (cU) => {
      (cU.preventDefault(),
        cH.remove(),
        cy.classList.remove("is-mo"),
        (cg = null),
        cF(),
        removeEventListener("keydown", cC, !0),
        setTimeout(cD, 400));
    });
    let cH = w("div", "mhd-bang"),
      cI = w("div", "mhd-muoi");
    cH.append(w("div", "mk-hop-toi mhd-nen"), cI, w("div", "mhd-tde", "Hành động"));
    let cJ = g({ kieu: "x", w: 38, h: 34, nhan: "Đóng", onBam: cD });
    (cJ.classList.add("mhd-close"), cH.append(cJ));
    let cK = [w("div", "mhd-nhom", "Chiến đấu"), w("div", "mhd-nhom", "Đả toạ")];
    cK[1].append(w("small", "", "· Song Tu / Trị Thương cần chọn một người chơi"));
    let cL = [w("div", "mhd-luoi"), w("div", "mhd-luoi")];
    (cK.push(w("div", "mhd-nhom", "Giao diện")),
      cL.push(w("div", "mhd-luoi is-cuon")),
      cK.forEach((cU, cV) => x(cU, { y: [64, 218, 372][cV] })),
      cL.forEach((cU, cV) => x(cU, { y: [98, 252, 406][cV] })),
      cH.append(cK[0], cL[0], cK[1], cL[1], cK[2], cL[2]));
    let cM = cz();
    for (let [cU, cV, cW, cX, cY] of cA) {
      let cZ = cY === "cho" && !cM,
        d0 = w("button", "mhd-o mhd-o--" + cW + (cZ ? " is-cho" : ""));
      if (
        ((d0.type = "button"),
        d0.append(w("span", "mhd-vong"), w("span", "mhd-ten", cV)),
        cY === "tt")
      )
        ((cg = w("span", "mhd-tt")), d0.append(cg), ck());
      else {
        if (cZ) d0.append(w("span", "mhd-goi-y", "Chọn người chơi"));
        else {
          if (cY === "so-tip" || cY === "so-tb") {
            let d1 = cY === "so-tip" ? bb.tip.moi : bb.tb.moi;
            d1 > 0 && d0.append(w("span", "mkh-tin-so", d1 > 99 ? "99+" : String(d1)));
          }
        }
      }
      (y(d0),
        d0.addEventListener("click", () => {
          if (cZ) {
            ac(vt.needPlayer);
            return;
          }
          (cY !== "tt" && cD(), cX());
        }),
        cL[cU].append(d0));
    }
    (cB.append(cG, cH), cy.classList.add("is-mo"));
    let cN = u(),
      cO = cy.getBoundingClientRect(),
      cP = s(cN, cO.left, cO.top),
      cQ = cP.x + cO.width / cN.k / 2,
      cR = mi + 154,
      cS = Math.max(8 - cN.ex, Math.min(1280 + cN.ex - Xn - 8, Math.round(cQ - 162))),
      cT = Math.max(8 - cN.ey, Math.min(720 + cN.ey - cR - 8, Math.round(cP.y - cR - 10)));
    (x(cH, { x: cS, y: cT, w: Xn, h: cR }),
      x(cI, { x: Math.max(20, Math.min(Xn - 48, Math.round(cQ - cS - 14))) }),
      cI.classList.toggle("hidden", cT + cR > cP.y));
  }
  let cg = null,
    ch = null;
  (W((cy) => ch && cy.some((cz) => !ch.co.has(cz)) && ch.dong()),
    a1.on("auto:state", () => cg && ck()));
  let cj = w("button", "mkh-nut mkh-tu-danh hidden");
  ((cj.type = "button"),
    cj.append(
      w("span", "mkh-tu-danh-hinh"),
      w("span", "mkh-tu-danh-chu", P["挂机中"].replace(/[.…]+$/, "")),
      w("span", "mhd-tt is-bat", "Bật"),
    ),
    a8(cj, { x: 635, y: 514, w: 170, h: 52, ax: "r" }),
    y(cj),
    z(cj, 170, 52, { x: 20 }),
    cj.addEventListener("click", () => {
      (cj.blur(), a2.auto && a2.auto.state.isStart && a2.auto.stop());
    }),
    a7.append(cj),
    a1.on("auto:state", (cy) => cj.classList.toggle("hidden", !(cy && cy.on))));
  function ck() {
    let cy = !!(a2.auto && a2.auto.state && a2.auto.state.isStart);
    ((cg.textContent = cy ? "Bật" : "Tắt"), cg.classList.toggle("is-bat", cy));
  }
  function cl(cy) {
    let cz = a3.target,
      cA = a2.dazuo;
    if (!cz || cz.kind !== N || cz === a3.main) {
      ac(vt.needPlayer);
      return;
    }
    cA && typeof cA.requestPair == "function" && cA.requestPair(cy, cz.id);
  }
  function cm(cy) {
    let cz = a2.dazuo && a2.dazuo.panels;
    cz && cz.search[cy].toggle();
  }
  let cp = () => {
    (b8(".task-tracker", b0[0]), b8(".tm-hud", b0[1]));
    let cy = b8(".minimap-panel", bp);
    if (cy) {
      let cB = cy.querySelector(".minimap-maintip");
      cB &&
        (cB.classList.add("mkh-bd-maintip"),
        a7.append(a8(cB, { x: 680, y: 296, w: 180, h: 22, ax: "r" })));
      let cC = cy.querySelector(".minimap-count");
      cC && (cC.classList.add("mkh-bd-dem"), bm.append(cC));
      let cD = cy.querySelector(".minimap-pos"),
        cE = cy.querySelector(".minimap-scene-name");
      if (cD && !cD.dataset.mkh) {
        cD.dataset.mkh = "1";
        let cH = () => {
          let cI = cD.textContent.split(":");
          bq.textContent =
            cI.length === 2 ? "(" + cI[0].trim() + ",\x20" + cI[1].trim() + ")" : cD.textContent;
        };
        (new MutationObserver(cH).observe(cD, { childList: !0, characterData: !0, subtree: !0 }),
          cH());
      }
      if (cE && !cE.dataset.mkh) {
        cE.dataset.mkh = "1";
        let cI = () => {
          bs.textContent = cE.textContent.replace(/^\[|\]$/g, "");
        };
        (new MutationObserver(cI).observe(cE, { childList: !0, characterData: !0, subtree: !0 }),
          cI());
      }
      let cF = cy.querySelector(".net-stat");
      cF && ba.append(cF);
      let cG = cy.querySelector(".buff-root");
      cG && bv.append(cG);
    }
    let cz = a4.querySelector(".hud-events");
    (cz && cz.parentNode !== bf && bf.append(cz),
      ag.append(
        ...a4.querySelectorAll(
          ".hud-self > :is(.pve-dots, .pve-dots-fire, .af-regulate, .tm-self-leader)",
        ),
      ),
      b0[0].prepend(...a4.querySelectorAll(":scope > :is(.ar-hud, .pb-hud)")));
    let cA = b8(".ar-jing", bm);
    cA && !cA.classList.contains("mk-cham") && z(cA, 60, 47);
  };
  cp();
  let cq = a4.querySelector("#ui > .hud") || a4.querySelector(".hud"),
    cr = () => {
      let cy = !!cq && !cq.classList.contains("hidden");
      (a7.classList.toggle("hidden", !cy),
        a5.classList.toggle("mk-hud-on", cy),
        cy && (cp(), bl()));
    };
  return (
    cq && new MutationObserver(cr).observe(cq, { attributes: !0, attributeFilter: ["class"] }),
    a1.on("scene:enter", () => setTimeout(cr, 0)),
    cr(),
    ho(a7, a0),
    { el: a7, luoi: bC, pkHop: bN, tin: bb }
  );
}
export { pi as a, fi as b, ji as c };
