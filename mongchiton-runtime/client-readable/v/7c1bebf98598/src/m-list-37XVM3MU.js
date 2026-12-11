import {
  A as c,
  C as d,
  E as e,
  F as f,
  G as h,
  ea as i,
  p as k,
  q as l,
  r as m,
} from "./chunk-L26IDQ3S.js";
import "./chunk-MBGQJ7I7.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import { A as n } from "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var M = { x: 229, y: 170, w: 500, h: 402, row: 43, gap: 5 },
  A = { x: 749, y: 212, w: 280, h: 259 },
  g = { x: 883, y: 497, w: 146, h: 31, row: 36 },
  Q = 5;
function Z(o) {
  return new Promise((p) => {
    let q = document.createElement("link");
    ((q.rel = "stylesheet"),
      (q.href = n(o)),
      (q.onload = () => p(!0)),
      (q.onerror = () => p(!1)),
      document.head.appendChild(q));
  });
}
function F(p, q, r, v) {
  let w = m(p, "nhan");
  return (l(w, { x: q, y: r, w: v }), (w.style.position = "absolute"), w);
}
function $(p, q, r, v) {
  let w = k("span", "pbm-cot " + q, p);
  return ((w.style.left = r + "px"), (w.style.width = v + "px"), w);
}
function R(p) {
  let q = p.querySelector(".pb-col-name"),
    r = q.querySelector("span");
  return {
    pc: p,
    chon: p.classList.contains("is-selected"),
    ten: q.firstChild ? q.firstChild.textContent : "",
    tag: r ? r.textContent : "",
    mauTag: r ? r.style.color : "",
    cap: p.querySelector(".pb-col-level").textContent.replace(/cấp$/, ""),
    nhom: p.querySelector(".pb-col-team").textContent,
    lan: p.querySelector(".pb-col-count").textContent.replace(/lần$/, ""),
  };
}
function O(p, q, r) {
  let v = !1;
  new MutationObserver(() => {
    v ||
      ((v = !0),
      queueMicrotask(() => {
        ((v = !1), r());
      }));
  }).observe(p, q);
}
function tt(q, y) {
  let B = (af) => y.querySelector(af),
    C = c({
      tieuDe: "Truyền tống phó bản",
      x: 199,
      y: 77,
      w: 870,
      h: 575,
      tieuDeW: 385,
      ten: "pbm",
      onDong: () => B(".pb-close").click(),
    }),
    S = C.el;
  (d({ x: 219, y: 122, w: 830, h: 510, vao: S }), S.append(k("div", "pbm-nen")));
  for (let [af, ag, ah] of [
    ["Tên", 239, 180],
    ["Cấp", 439, 80],
    ["Nhóm", 558.5, 41],
    ["Số lần", 658.5, 41],
  ]) {
    let ai = k("div", "pbm-dau", af);
    (l(ai, { x: ag, y: 136.5, w: ah }), S.append(ai));
  }
  let U = i({
    x: M.x,
    y: M.y,
    w: M.w,
    h: M.h,
    dongCao: M.row,
    khe: M.gap,
    kieu: "tron",
    vao: S,
    veDong(aj, ak, al) {
      (al.classList.add("pbm-dong"), al.classList.toggle("is-chon", aj.chon));
      let am = $(aj.ten, "pbm-ten", 10, 90),
        an = $(aj.tag, "pbm-tag", 100, 100);
      (aj.mauTag && !aj.chon && (an.style.color = aj.mauTag),
        al.append(
          am,
          an,
          $(aj.cap, "pbm-so", 200, 100),
          $(aj.nhom, "pbm-nhom", 300, 100),
          $(aj.lan, "pbm-so", 400, 100),
        ),
        al.addEventListener("click", () => aj.pc.click()));
    },
  });
  U.el.classList.add("pbm-ds");
  let Y = h({
      chu: "",
      x: 229,
      y: 590,
      khe: { x: 40 },
      bat: !1,
      onDoi: () => B(".pb-check").click(),
      vao: S,
    }),
    a0 = F(B(".pb-check-label").textContent, 264, 592.5, 300);
  (a0.addEventListener("click", () => Y.el.click()), S.append(a0));
  let a1 = f({
    chu: B(".pb-rank-btn").textContent,
    kieu: "nho",
    x: 599,
    y: 582,
    w: 130,
    h: 40,
    vao: S,
    khe: { x: 20 },
    onBam: () => B(".pb-rank-btn").click(),
  });
  S.append(l(k("div", "pbm-do-kho", "Độ khó phó bản"), { x: 838, y: 137, w: 103 }));
  let a2 = [];
  for (let aj = 0; aj < Q; aj++) {
    let ak = k("span", "pbm-sao");
    ((ak.style.left = 821 + aj * 29 + "px"), a2.push(ak), S.append(ak));
  }
  let a3 = i({
    x: A.x,
    y: A.y,
    w: A.w,
    h: A.h,
    dongCao: 1,
    kieu: "tron",
    ds: [],
    vao: S,
    veDong() {},
  });
  a3.el.classList.add("pbm-info");
  let a4 = a3.el.querySelector(".mk-ds-noi"),
    a5 = () => {
      let al = (B(".pb-stars").textContent.match(/★/g) || []).length;
      (a2.forEach((ap, aq) => ap.classList.toggle("is-tat", aq >= al)), (a4.textContent = ""));
      let am = [...y.querySelectorAll(".pb-info-reward")],
        an = B(".pb-info-des"),
        ao = k("div", "pbm-noi");
      if (am.length || an) {
        let ap = e({ chu: "Thưởng qua ải", x: 0, y: 0, w: 245 });
        ((ap.el.style.position = "relative"), ao.append(ap.el));
        for (let ar of am) {
          let as = ar.querySelector(".pb-link"),
            at = k("div", "pbm-thuong"),
            au = k("button", "pbm-link", as.textContent);
          ((au.type = "button"),
            (au.dataset.vlTap = "1"),
            au.addEventListener("click", (av) =>
              as.dispatchEvent(
                new MouseEvent("click", { bubbles: !0, clientX: av.clientX, clientY: av.clientY }),
              ),
            ),
            at.append(
              au,
              k(
                "span",
                "pbm-so-luong",
                ar.textContent.slice(as.textContent.length).replace("×", "x"),
              ),
            ),
            ao.append(at));
        }
        let aq = e({ chu: "Hướng dẫn", x: 0, y: 0, w: 245 });
        ((aq.el.style.position = "relative"),
          (aq.el.style.marginTop = "6px"),
          ao.append(aq.el, k("div", "pbm-des", an ? an.textContent : "")));
      }
      (a4.append(ao), a3.vs.update(ao.offsetHeight));
    };
  S.append(F("Trạng thái", 747, 547, 146));
  let a6 = k("button", "pbm-o");
  ((a6.type = "button"), l(a6, { x: 747, y: 579, w: 146, h: 31 }));
  let a7 = k("span", "pbm-o-chu", "");
  (a6.append(a7, k("i", "pbm-o-mui")), S.append(a6));
  let a8 = k("div", "pbm-menu hidden");
  (l(a8, { x: 747, y: 612, w: 146, h: 76 }),
    [...y.querySelectorAll(".pb-mode-item")].map((al, am) => {
      let an = k("button", "pbm-menu-dong", al.textContent);
      return (
        (an.type = "button"),
        (an.style.top = am * 36 + 3 + "px"),
        an.addEventListener("click", () => {
          (al.click(), a8.classList.add("hidden"));
        }),
        a8.append(an),
        an
      );
    }),
    S.append(a8),
    a6.addEventListener("click", () => {
      (ad(), a8.classList.toggle("hidden"));
    }));
  let a9 = f({
    chu: B(".pb-enter-btn").textContent,
    kieu: "vang",
    x: 898,
    y: 547,
    w: 131,
    h: 65,
    vao: S,
    onBam: () => B(".pb-enter-btn").click(),
  });
  S.append(F("Độ khó", 749, g.y + 4, 120));
  let aa = k("button", "pbm-o pbm-muc-o");
  ((aa.type = "button"), l(aa, { x: g.x, y: g.y, w: g.w, h: g.h }));
  let ab = k("span", "pbm-o-chu", "");
  (aa.append(ab, k("i", "pbm-o-mui")), S.append(aa));
  let ac = k("div", "pbm-menu pbm-muc-menu hidden");
  S.append(ac);
  let ad = () => {
    ac.classList.add("hidden");
    let al = B(".pb-muc-menu");
    al && !al.classList.contains("hidden") && B(".pb-muc-btn").click();
  };
  aa.addEventListener("click", () => {
    if (!ac.classList.contains("hidden")) {
      ad();
      return;
    }
    (a8.classList.add("hidden"),
      B(".pb-muc-menu").classList.contains("hidden") && B(".pb-muc-btn").click());
    let al = [...y.querySelectorAll(".pb-muc-item")],
      am =
        parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--mk-hit")) || 40,
      an = Math.max(g.row, Math.ceil(am * 0.85));
    (ac.style.setProperty("--pbm-buoc", an + "px"),
      ac.replaceChildren(
        ...al.map((ap, aq) => {
          let ar = ap.classList.contains("is-locked"),
            as = k(
              "button",
              "pbm-menu-dong pbm-muc-dong" + (ar ? " is-khoa" : ""),
              ar ? ap.textContent + " · cấp " + ap.dataset.minLevel : ap.textContent,
            );
          return (
            (as.type = "button"),
            (as.style.top = aq * an + 3 + (an - g.row) / 2 + "px"),
            as.addEventListener("click", () => {
              (ap.click(), ar || ac.classList.add("hidden"));
            }),
            as
          );
        }),
      ));
    let ao = al.length * an + 4;
    (l(ac, { x: g.x, y: g.y - ao - 2, w: g.w, h: ao }), ac.classList.remove("hidden"));
  });
  function ae() {
    if (!!y.classList.contains("hidden")) {
      (C.an(), a8.classList.add("hidden"), ac.classList.add("hidden"));
      return;
    }
    let al = [...B(".pb-list").children].map(R);
    (U.datDs(al, !0),
      U.datChon(al.findIndex((am) => am.chon)),
      Y.datBat(B(".pb-check").classList.contains("is-on")),
      a1.datTat(B(".pb-rank-btn").disabled || B(".pb-rank-btn").classList.contains("is-disabled")),
      (a7.textContent = B(".pb-mode-value").textContent),
      (ab.textContent = B(".pb-muc-value").textContent),
      B(".pb-muc-menu").classList.contains("hidden") && ac.classList.add("hidden"),
      a9.datTat(B(".pb-enter-btn").disabled),
      a5(),
      C.mo || (a8.classList.add("hidden"), C.hien()));
  }
  (O(
    y,
    {
      childList: !0,
      subtree: !0,
      characterData: !0,
      attributes: !0,
      attributeFilter: ["class", "disabled"],
    },
    ae,
  ),
    ae());
}
function et(p, q) {
  let v = (E) => q.querySelector(E),
    w = c({
      tieuDe: "Phó bản lệnh",
      x: 386,
      y: 212,
      w: 530,
      h: 364,
      tieuDeW: 309,
      ten: "plm",
      onDong: () => v(".pb-close").click(),
    }),
    x = w.el;
  x.append(k("div", "plm-nen"));
  let y = k("div", "plm-do");
  l(y, { x: 440, y: 276, w: 422 });
  let B = k("div", "plm-vang");
  (l(B, { x: 456, y: 343, w: 390 }),
    x.append(y, B),
    f({
      chu: v(".pb-lenh-ok").textContent,
      kieu: "vang",
      x: 551,
      y: 491,
      w: 200,
      h: 65,
      vao: x,
      onBam: () => v(".pb-lenh-ok").click(),
    }));
  function C() {
    if (!!q.classList.contains("hidden")) {
      w.an();
      return;
    }
    let E = v(".pb-lenh-head").textContent,
      J = E.indexOf("Lần này");
    ((y.textContent = J > 0 ? E.slice(0, J).trim() : E),
      (B.textContent = [
        J > 0 ? E.slice(J).trim() : "",
        v(".pb-lenh-note").textContent,
        v(".pb-lenh-ask").textContent,
      ]
        .filter(Boolean)
        .join("\x20")),
      w.mo || w.hien());
  }
  (O(
    q,
    { childList: !0, subtree: !0, characterData: !0, attributes: !0, attributeFilter: ["class"] },
    C,
  ),
    C());
}
var nt = {
    text: ".pb-revive-text > div",
    tip: ".pb-revive-tip",
    item: ".pb-revive-item",
    here: ".pb-revive-here",
    town: ".pb-revive-town",
  },
  ot = {
    text: ".pk-rv-text > div",
    tip: ".pk-rv-tip",
    item: ".pk-rv-item",
    here: ".pk-rv-here",
    town: ".pk-rv-town",
    close: ".pk-rv-close",
  };
function z(p, q, v) {
  let w = (U) => q.querySelector(U),
    y = c({
      tieuDe: "Hồi sinh",
      x: 450,
      y: 190,
      w: 380,
      h: 340,
      tieuDeW: 202,
      dong: !!v.close,
      ten: v.close ? "hsm hsm-pk" : "hsm hsm-pb",
      onDong: v.close ? () => w(v.close).click() : void 0,
    }),
    B = y.el;
  B.prepend(k("div", "mk-che"));
  let C = k("div", "hsm-item");
  l(C, { x: 590, y: 245, w: 100, h: 60 });
  let J = k("div", "hsm-loi");
  l(J, { x: 480, y: 318, w: 320 });
  let L = k("div", "hsm-tip");
  (l(L, { x: 480, y: 425, w: 320 }), B.append(C, J, L));
  let N = f({
      chu: w(v.here).textContent,
      kieu: "nho-vang",
      x: 470,
      y: 462,
      w: 160,
      h: 40,
      vao: B,
      khe: { x: 10 },
      onBam: () => w(v.here).click(),
    }),
    S = f({
      chu: w(v.town).textContent,
      kieu: "nho",
      x: 650,
      y: 462,
      w: 160,
      h: 40,
      vao: B,
      khe: { x: 10 },
      onBam: () => w(v.town).click(),
    });
  function T() {
    if (q.classList.contains("hidden")) {
      y.an();
      return;
    }
    (J.replaceChildren(...[...q.querySelectorAll(v.text)].map((W) => k("div", "", W.textContent))),
      (L.textContent = w(v.tip).textContent));
    let U = w(v.item);
    ((C.style.backgroundImage =
      U.tagName === "IMG" ? 'url("' + U.src + "\x22)" : getComputedStyle(U).backgroundImage),
      C.classList.toggle("is-off", U.classList.contains("is-off")),
      C.classList.toggle("hidden", U.classList.contains("hidden")),
      N.classList.toggle("hidden", w(v.here).classList.contains("hidden")),
      N.datTat(w(v.here).disabled),
      S.datChu(w(v.town).textContent),
      y.mo || y.hien());
  }
  (O(
    q,
    {
      childList: !0,
      subtree: !0,
      characterData: !0,
      attributes: !0,
      attributeFilter: ["class", "disabled", "src"],
    },
    T,
  ),
    T());
}
async function it(p) {
  await Z("css/m/bando.css");
  let q = (v, w) => {
      let x = p.ui.querySelector(v);
      if (x) {
        w(x);
        return;
      }
      let y = new MutationObserver(() => {
        let B = p.ui.querySelector(v);
        B && (y.disconnect(), w(B));
      });
      y.observe(p.ui, { childList: !0 });
    },
    r = (v) => (
      (v.style.display = "none"),
      v.parentElement &&
        v.parentElement.classList.contains("vl-pop-veil") &&
        (v.parentElement.style.display = "none"),
      v
    );
  (q(".pb-list-win", (v) => tt(p, r(v))),
    q(".pb-lenh", (v) => et(p, r(v))),
    q(".pb-revive", (v) => z(p, r(v), nt)),
    q(".pk-revive", (v) => z(p, r(v), ot)));
}
export { it as dung };
