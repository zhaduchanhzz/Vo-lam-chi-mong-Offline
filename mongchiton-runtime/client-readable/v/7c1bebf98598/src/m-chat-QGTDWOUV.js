import {
  F as c,
  e,
  l as f,
  n as g,
  p as h,
  q as i,
  r as j,
  s as l,
  t as m,
  u as n,
  z as o,
} from "./chunk-L26IDQ3S.js";
import { g as p } from "./chunk-QZICKGDA.js";
import "./chunk-IBJSLRJ3.js";
import "./chunk-CUU4BHRS.js";
import "./chunk-GWQED2RM.js";
import "./chunk-NS4DOI7Q.js";
import { d as r } from "./chunk-4IE4G5P7.js";
import "./chunk-PLARAXIY.js";
import "./chunk-4R5XLBLK.js";
import "./chunk-RT7KKQA7.js";
import "./chunk-53P25WNB.js";
import "./chunk-HROAJWRT.js";
import "./chunk-IHQ6HGSG.js";
import "./chunk-PYORAQIA.js";
import { A as s } from "./chunk-MBGQJ7I7.js";
import "./chunk-DIDV7LM4.js";
import "./chunk-AW75MBJ3.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QNC2KIPX.js";
import { i as t } from "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var O = "Trò chuyện",
  x = null,
  k = null,
  S = !1;
function F(u, v) {
  let y = x && x.ui.querySelector(".chat-panel .sx-chat-field");
  y && (v && u ? (y.dataset.toi = "Mật › " + u) : delete y.dataset.toi);
}
function W(v, y) {
  let G = x && x.ui.querySelector(".chat-panel"),
    L = String(y || "")
      .replace(/<[^>]*>/g, "")
      .replace(/ξ[^;]*;?/g, "")
      .trim();
  if (!G || !L || s("loa")) return;
  let U = G.querySelector(":scope > .mkc-loa-chay");
  U || ((U = h("div", "mkc-loa-chay")), U.append(h("span")), G.append(U));
  let V = U.firstChild;
  ((V.textContent = L),
    V.getAnimations().forEach((a2) => a2.cancel()),
    U.classList.remove("is-tat"),
    G.classList.add("mkc-co-loa"));
  let Z = 575,
    a0 = -(V.offsetWidth + 32),
    a1 = V.animate(
      [{ transform: "translateX(" + Z + "px)" }, { transform: "translateX(" + a0 + "px)" }],
      { duration: Math.max(450, (((Z - a0) * 0.01) / 0.55) * 1000), easing: "linear" },
    );
  a1.onfinish = () => {
    (U.classList.add("is-tat"),
      setTimeout(() => {
        U.classList.contains("is-tat") && G.classList.remove("mkc-co-loa");
      }, 200));
  };
}
function J() {
  return S;
}
function _(u = !0, v = {}) {
  if (x) {
    if (u) {
      let y = $();
      if (!y) return;
      if ((S || ((S = !0), y.vao()), y.f.classList.remove("hidden"), t(y.f), y.capNhat(), v.nhap)) {
        let G = y.panel.querySelector(".chat-input");
        G && G.focus();
      }
    } else k && S && ((S = !1), k.ra(), k.f.classList.add("hidden"));
  }
}
function Q(u) {
  ((x = u),
    u.addStyle("css/m/chat.css"),
    u.bus.on("m:chat", (y) => _(!y || y.open !== !1, y || {})));
  let v = u.ui.querySelector(".chat-panel > .chat-horn");
  (v && v.remove(),
    (r.open = R),
    (r.close = N),
    (p.anTienTo = !0),
    (p.doiMat = F),
    (p.chayLoa = W));
}
function $() {
  if (k) return k;
  let G = x.ui.querySelector(".chat-panel");
  if (!G || !G.querySelector(".chat-tabs .sx-tab")) return null;
  let L = o({ ten: "mkc", an: !0 }),
    U = i(h("div", "mkc-nen"), { x: 127, y: 115, w: 704, h: 553.5 }),
    V = j(O, "chat-tieu"),
    Z = i(h("div", "mkc-tieu"), { x: 158, y: 128, w: 300 });
  Z.append(V);
  let a0 = m(n(h("button", "mkc-close"), 56, 56, { y: 2 }));
  ((a0.type = "button"),
    a0.setAttribute("aria-label", "Thu nhỏ"),
    i(a0, { x: 765, y: 116, w: 56, h: 56 }));
  let a1 = z(G.querySelector(".chat-log")),
    a2 = [Z, a0, a1.el],
    a3 = { parent: G.parentNode, next: G.nextSibling },
    a4 = !1,
    a5 = G.querySelector(".chat-log"),
    a6 = G.querySelector(".chat-tabs"),
    a7 = G.querySelector(".sx-channel-menu"),
    a8 = G.querySelector(".sx-channel"),
    a9 = () => {
      let ab = a6.querySelector(".sx-tab.is-active .sx-tab-pc");
      l(V, ab ? ab.textContent : O);
    };
  new MutationObserver(a9).observe(a6, { attributes: !0, attributeFilter: ["class"], subtree: !0 });
  let aa = () => {
    let ab = !!a7 && !a7.classList.contains("hidden");
    a8 && a8.classList.toggle("is-mo", ab);
    let ac = a8 && a8.querySelector(".sx-channel-label.is-on");
    if (a7 && ac) {
      for (let ad of a7.children) ad.classList.toggle("is-chon", ad.textContent === ac.textContent);
    }
  };
  return (
    a7 && new MutationObserver(aa).observe(a7, { attributes: !0, attributeFilter: ["class"] }),
    L.addEventListener("pointerdown", () => t(L)),
    a0.addEventListener("click", () => {
      (_(!1), x.bus.emit("m:chat:dong"));
    }),
    (k = {
      f: L,
      panel: G,
      vao() {
        ((a4 = G.classList.contains("hidden")),
          G.classList.remove("is-tall", "hidden"),
          G.classList.add("mkc-panel"),
          L.append(G),
          G.prepend(U),
          G.append(...a2));
      },
      ra() {
        (U.remove(),
          a2.forEach((ac) => ac.remove()),
          G.classList.remove("mkc-panel"),
          G.classList.toggle("hidden", a4),
          a3.parent &&
            a3.parent.insertBefore(G, a3.next && a3.next.parentNode === a3.parent ? a3.next : null),
          N());
        let ab = document.activeElement;
        ab && G.contains(ab) && typeof ab.blur == "function" && ab.blur();
      },
      capNhat() {
        (a9(), aa(), (a5.scrollTop = a5.scrollHeight), a1.dong());
      },
    }),
    k
  );
}
function z(G) {
  let L = i(h("div", "mk-ds mkc-sb"), { x: 800, y: 174, w: 25, h: 423 }),
    U = 367,
    V = h("div", "vsb"),
    Z = h("button", "vsb-up"),
    a0 = h("button", "vsb-down");
  ((Z.type = "button"),
    (a0.type = "button"),
    Z.setAttribute("aria-label", "Cuộn lên"),
    a0.setAttribute("aria-label", "Cuộn xuống"));
  let a1 = h("div", "vsb-slip");
  (V.append(h("div", "vsb-track"), Z, a0, a1), L.append(V));
  let a2 = () => {
    let a6 = G.scrollHeight - G.clientHeight;
    V.classList.toggle("hidden", !(a6 > 1));
    let a7 = 387,
      a8 = a6 > 1 ? Math.min(a7, Math.max(36, (G.clientHeight / G.scrollHeight) * a7)) : 20;
    ((a1.style.height = a8 + "px"), (U = a7 - a8));
    let a9 = a6 > 0 ? Math.max(0, Math.min(1, G.scrollTop / a6)) : 0;
    a1.style.top = 18 + Math.round(U * a9) + "px";
  };
  (G.addEventListener("scroll", a2),
    new MutationObserver(() => a2()).observe(G, { childList: !0 }));
  let a3 = 0,
    a4 = () => {
      (clearInterval(a3), (a3 = 0));
    };
  for (let [a6, a7] of [
    [Z, -1],
    [a0, 1],
  ]) {
    a6.addEventListener("pointerdown", (a8) => {
      if ((a8.button || 0) !== 0) return;
      let a9 = () => G.scrollBy(0, a7 * 25);
      (a9(), a4(), (a3 = setInterval(a9, 100)));
    });
    for (let a8 of ["pointerup", "pointerleave", "pointercancel"]) a6.addEventListener(a8, a4);
  }
  let a5 = null;
  (a1.addEventListener("pointerdown", (a9) => {
    ((a5 = { y: a9.clientY, top: G.scrollTop }),
      a1.classList.add("is-down"),
      typeof a1.setPointerCapture == "function" && a1.setPointerCapture(a9.pointerId));
  }),
    a1.addEventListener("pointermove", (a9) => {
      if (a5) {
        let aa = g().k || 1;
        G.scrollTop =
          a5.top + ((a9.clientY - a5.y) / aa / Math.max(1, U)) * (G.scrollHeight - G.clientHeight);
      }
    }));
  for (let a9 of ["pointerup", "pointercancel"])
    a1.addEventListener(a9, () => {
      ((a5 = null), a1.classList.remove("is-down"));
    });
  return { el: L, dong: a2 };
}
var T = null;
function N() {
  T && (T.remove(), (T = null));
}
function R(y, G, L, U) {
  if (!x || !f()) return !1;
  let V = o({ ten: "mkc-menu-khung", z: 58 });
  V.dataset.stack = "none";
  let Z = h("div", "sx-menu mkc-menu");
  V.append(Z);
  let a0 = 150,
    a1 = 10 + y.length * 50,
    a2 = e(g(), G, L),
    a3 = U ? U.y + U.h + 4 : 0,
    a4 = U
      ? a3 + a1 <= 712
        ? a3
        : Math.max(8, U.y - 4 - a1)
      : Math.round(Math.max(8, Math.min(a2.y - 20, 712 - a1))),
    a5 = Math.round(U ? Math.min(U.x, 1272 - a0) : Math.max(8, Math.min(a2.x + 10, 1272 - a0))),
    a6 = i(h("div", "mkc-m"), { x: a5, y: a4, w: a0, h: a1 });
  return (
    y.forEach((a7, a8) =>
      c({
        chu: a7.label,
        kieu: "nho",
        x: 10,
        y: 10 + a8 * 50,
        w: 130,
        h: 40,
        khe: { y: 10 },
        onBam: () => {
          (N(), a7.run());
        },
        vao: a6,
      }),
    ),
    Z.append(a6),
    (T = V),
    !0
  );
}
export { J as chatDangMo, Q as dung, _ as moChat };
