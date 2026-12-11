import { e as d } from "./chunk-MBGQJ7I7.js";
import { a as e, b as f, c as g } from "./chunk-JFBACHMP.js";
import {
  a as i,
  b as l,
  i as n,
  j as o,
  k as p,
  l as r,
  m as t,
  n as u,
  o as x,
} from "./chunk-DIDV7LM4.js";
import { a as J } from "./chunk-R5MHLD4X.js";
import { a as S } from "./chunk-22EERFU2.js";
var z = "Đang tải tập tin thiết lập bản đồ",
  F = "Chuẩn bị vào cảnh",
  I = { delayMs: 2000, fadeMs: 700, holdMs: 4000 },
  E = { text: "Đang liên kết kênh server", per: 70 },
  P = { text: "Đang yêu cầu vào map", per: 80 },
  W = 8000;
function X(V, Y, Z) {
  return Y >= 1
    ? V + " 100%   Toàn  100%"
    : V + "\x20" + Math.floor(Y * 100) + "%   Toàn  " + Math.floor(Z * 100) + "%";
}
function B(V) {
  return new Promise((Y) => {
    if (typeof Image != "function" || d(V)) {
      Y();
      return;
    }
    let Z = new Image(),
      a0 = setTimeout(Y, W),
      a1 = () => {
        (clearTimeout(a0), Y());
      };
    ((Z.onload = a1), (Z.onerror = a1), (Z.src = V));
  });
}
var H = p.bar.y,
  G = p.text.y + p.text.h,
  U = t.w;
function N(V) {
  let Y = typeof window < "u" ? window.innerWidth : 1000,
    Z = typeof window < "u" ? window.innerHeight : 580,
    a0 = Math.min(1, (Y - 24) / U, (Z * 0.3) / (G - H));
  return (
    (V.style.left = "50%"),
    (V.style.top = Math.round(Z - Math.max(14, Z * 0.07) - G * a0) + "px"),
    (V.style.transform = a0 < 1 ? "scale(" + a0 + ")" : ""),
    a0
  );
}
async function te(V, Y, Z = {}) {
  let a0 = Date.now(),
    a1 = J() ? Q(V) : K(V, !!Z.overlay),
    a2 = -1,
    a3 = (a5) => {
      ((a5 = Math.max(0, Math.min(1, a5))), a1.update(a5, X(r, a5, Math.min(a2 / Y.length, 1))));
    };
  for (let a5 of Y) {
    (a2++, a3(0));
    try {
      await a5(a3);
    } catch {
      S.emit("notice", { type: 1, text: "Tải giao diện gặp lỗi, vẫn tiếp tục vào game" });
    }
    a3(1);
  }
  let a4 = (Z.holdMs || 0) - (Date.now() - a0);
  (a4 > 0 && (await new Promise((a6) => setTimeout(a6, a4))), a1.remove());
}
function R(V, Y, Z, a0 = "") {
  let a1 = f(e("div", "lg-abs lg-loading-bar", V), Y, Z, t.w, t.h),
    [a2, a3, a4, a5] = t.win,
    a6 = f(e("div", "lg-abs lg-loading-track", a1), a2, a3, a4, a5),
    a7 = e("div", ("lg-loading-fill " + a0).trim(), a6),
    a8 = f(e("div", "lg-abs lg-loading-fill-img", a7), 0, 0, a4, a5);
  e("i", "lg-loading-glow", a7);
  let a9 = e("div", "lg-abs lg-loading-frame", a1);
  a9.style.inset = "0";
  function aa(ab) {
    let ac = u(ab);
    ((a9.style.backgroundImage = 'url("' + t.khung[ac] + "\x22)"),
      (a8.style.backgroundImage = 'url("' + t.day[ac] + "\x22)"));
  }
  return (
    aa(1),
    {
      skin: aa,
      set: (ab) => {
        a7.style.width = Math.max(0, Math.min(100, ab)) + "%";
      },
    }
  );
}
function K(V, Y) {
  let Z = 1,
    a0 = e("div", Y ? "lg-boot lg-boot-overlay" : "lg-boot", V),
    a1 = e("div", "lg-boot-center", a0),
    a2 = null;
  Y
    ? ((Z = N(a1)),
      (a2 = () => {
        ((Z = N(a1)), a3.skin(Z));
      }),
      typeof window < "u" && window.addEventListener("resize", a2))
    : (a0.classList.add("lg-boot-nen"),
      (a0.style.backgroundImage = 'url("' + n + "\x22)"),
      g(o, "lg-loading-logo", a0));
  let a3 = R(a1, p.bar.x, p.bar.y, "lg-boot-fill"),
    a4 = f(e("div", "lg-abs lg-boot-text", a1), p.text.x, p.text.y, p.text.w, p.text.h);
  return {
    update(a5, a6) {
      (a3.set(a5 * 100), (a4.textContent = a6));
    },
    remove() {
      (a2 && typeof window < "u" && window.removeEventListener("resize", a2), a0.remove());
    },
  };
}
var c = {
  view: null,
  cover: null,
  coverFill: null,
  coverText: null,
  st: { hien: !1, chu: "", ti: 0 },
};
function ne(V) {
  ((c.view = V), c.cover && (c.cover.remove(), (c.cover = null)), V.ve(c.st));
}
function L(V, Y) {
  if (((c.st = Y), c.view)) {
    c.view.ve(Y);
    return;
  }
  if (!c.cover) {
    let Z = e("div", "lg-boot lg-loading-black hidden", V),
      a0 = e("div", "", Z);
    ((a0.style.cssText =
      "position:absolute;left:12%;right:12%;bottom:22%;height:12px;border:2px solid #c9b36a;border-radius:8px;background:rgba(10,33,29,.9);overflow:hidden"),
      (c.coverFill = e("div", "", a0)),
      (c.coverFill.style.cssText =
        "height:100%;width:0;background:linear-gradient(#8df08d,#2f9b2f)"),
      (c.coverText = e("div", "", Z)),
      (c.coverText.style.cssText =
        "position:absolute;left:0;right:0;bottom:11%;text-align:center;white-space:pre;font-family:var(--font-sans);font-size:18px;line-height:26px;color:#f4ed8a;text-shadow:0 0 3px #000,0 1px 2px #000"),
      (c.cover = Z));
  }
  ((c.coverFill.style.width = Math.round(Math.max(0, Math.min(1, Number(Y.ti) || 0)) * 100) + "%"),
    (c.coverText.textContent = Y.chu),
    c.cover.classList.toggle("hidden", !Y.hien));
}
function Q(V) {
  return {
    update: (Y, Z) => L(V, { hien: !0, chu: Z, ti: Y }),
    remove: () => L(V, { hien: !1, chu: "", ti: 0 }),
  };
}
function oe(V) {
  return async (Y) => {
    let Z = 0;
    await Promise.all(V.map((a0) => B(a0).then(() => Y(++Z / V.length))));
  };
}
function ie(V) {
  let Y = J() ? j(V) : q(V),
    Z = !1;
  function a0() {
    ((Z = !1), Y.hide());
  }
  function a1(a7, a8) {
    (Z || ((Z = !0), Y.show()), Y.set(a7, a8));
  }
  let a2 = !1;
  (S.on("ui:enter", () => {
    ((a2 = !0), a1(E.text, E.per));
  }),
    S.on("xserver:target", () => {
      ((a2 = !0), a1(E.text, E.per));
    }),
    S.on("net:state", ({ state: a7 }) => {
      a2 && a7 === "open" && a1(P.text, P.per);
    }));
  let a3 = e("div", "t-tip-scene scene-tip hidden", V),
    a4 = 0,
    a5 = 0;
  function a6() {
    (clearTimeout(a4),
      clearTimeout(a5),
      (a4 = a5 = 0),
      a3.classList.add("hidden"),
      a3.classList.remove("scene-tip-run"));
  }
  (S.on("scene:loading", ({ progress: a7, stage: a8, per: a9, text: aa }) => {
    ((a2 = !1),
      a6(),
      a1(
        aa || (a8 === "config" ? z : F),
        Math.round(Math.max(0, Math.min(1, a9 === void 0 ? a7 : a9)) * 100),
      ));
  }),
    S.on("scene:reveal", () => {
      Z && a0();
    }),
    S.on("scene:load-failed", () => {
      (Z && a0(), a6());
    }),
    S.on("scene:enter", (a7) => {
      (Z && a0(), a6());
      let a8 = a7 && a7.name;
      a8 &&
        (a4 = setTimeout(() => {
          ((a3.textContent = "【\x20" + a8 + "\x20】"),
            a3.classList.remove("hidden"),
            a3.classList.add("scene-tip-run"),
            (a5 = setTimeout(a6, I.fadeMs * 2 + I.holdMs)));
        }, I.delayMs));
    }));
}
function j(V) {
  return {
    show() {},
    hide: () => L(V, { hien: !1, chu: "", ti: 0 }),
    set: (Y, Z) => L(V, { hien: !0, chu: Y + "\x20\x20" + Z + "%", ti: Z / 100 }),
  };
}
function q(V) {
  let Y = e("div", "lg-loading hidden", V);
  ((Y.style.backgroundImage = 'url("' + n + "\x22)"), B(n), B(o), g(o, "lg-loading-logo", Y));
  let Z = e("div", "lg-stage", Y),
    a0 = R(Z, t.x, t.y),
    a1 = f(e("div", "lg-abs lg-loading-text", Z), x.x, x.y, x.w);
  function a2() {
    let a6 = typeof window < "u" ? window.innerWidth : i,
      a7 = typeof window < "u" ? window.innerHeight : l,
      a8 = Math.min(1, a6 / i, a7 / l);
    ((Z.style.transform = a8 < 1 ? "scale(" + a8 + ")" : ""), a0.skin(a8));
  }
  (typeof window < "u" && window.addEventListener("resize", a2), a2());
  function a3() {
    (a0.set(0), Y.classList.remove("hidden"));
  }
  function a4() {
    Y.classList.add("hidden");
  }
  function a5(a6, a7) {
    (a0.set(a7), (a1.textContent = a6 + "\x20\x20" + a7 + "%"));
  }
  return { show: a3, hide: a4, set: a5 };
}
export { te as a, ne as b, oe as c, ie as d };
