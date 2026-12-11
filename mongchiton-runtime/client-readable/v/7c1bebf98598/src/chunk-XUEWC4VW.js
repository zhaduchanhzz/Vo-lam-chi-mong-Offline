import { e as d } from "./chunk-6FNWBOG3.js";
import { d as e } from "./chunk-6R4OMS7L.js";
import { a as g } from "./chunk-PZ4QCT6Y.js";
import { x as i } from "./chunk-MBGQJ7I7.js";
import { A as n, B as o, C as r, s as t, t as u, x as w } from "./chunk-ZJQM76WU.js";
import { x } from "./chunk-DUIZS5LM.js";
function j(E) {
  return [...(E.children || [])].flatMap((L) => [...(L.children || [])]);
}
function _(E, L) {
  let M = [];
  return (
    d(E, L).lines.forEach((Q, T) => {
      T > 0 && M.push({ text: "\x0a" });
      for (let U of Q) M.push({ text: U.t, color: U.c, u: U.u });
    }),
    M
  );
}
function s(E, L = "", M = "") {
  let Q = document.createElement(E);
  return (L && (Q.className = L), M !== "" && (Q.textContent = M), Q);
}
function l(E, L, M, Q, T) {
  let U = E.style;
  return (
    (U.position = "absolute"),
    (U.left = L + "px"),
    (U.top = M + "px"),
    Q !== void 0 && (U.width = Q + "px"),
    T !== void 0 && (U.height = T + "px"),
    E
  );
}
function D(E, L, M, Q = "", T) {
  let U = s("div", "mr-text t-label " + M, Q);
  return (
    l(U, E + 2, L + 2),
    T !== void 0 ? (U.style.width = T - 4 + "px") : (U.style.whiteSpace = "nowrap"),
    U
  );
}
function H(E, L) {
  E.replaceChildren();
  for (let [M, Q] of L)
    String(M)
      .split("\x0a")
      .forEach((T, U) => {
        (U > 0 && E.appendChild(document.createElement("br")),
          T !== "" && E.appendChild(s("span", Q || "", T)));
      });
}
function N(E, L, M, Q) {
  let T = s("img", "mr-img");
  return (
    (T.alt = ""),
    (T.draggable = !1),
    (T.src = u((Q && Q.file) || t.UI, E, Q)),
    l(T, L, M),
    T
  );
}
function O(E, L, M) {
  let Q = s("img", "mr-img");
  return ((Q.alt = ""), (Q.draggable = !1), (Q.src = E), l(Q, L, M), Q);
}
function P(E, L, M, Q, T) {
  let U = l(s("div", "mr-frame"), L, M, Q, T);
  return (r(U, E), U);
}
function R(E, L, M) {
  let Q = l(s("div", "mr-line"), E, L, M, 2);
  return (w(Q, t.UI, "ui.line", { mode: "background", fit: !1 }), Q);
}
function q(E, L, M) {
  let Q = s("button", "mr-btn t-btn mr-btn-" + E, L);
  return (
    (Q.type = "button"),
    Q.addEventListener("click", () => {
      (i(Q), M());
    }),
    o(Q, E),
    Q
  );
}
function z(E, L, M) {
  let Q = s("button", "mr-ibtn");
  return (
    (Q.type = "button"),
    L && (E.skin !== "closeButton" && g(Q, L), Q.setAttribute("aria-label", L)),
    Q.addEventListener("click", () => {
      (i(Q), M());
    }),
    E.skin ? o(Q, E.skin) : n(Q, t.UI, E),
    Q
  );
}
function F(E, L, M, Q, T) {
  let U = s("div", "mr-bar");
  U.style.width = L + "px";
  let V = s("div", "mr-bar-bg");
  w(V, t.UI, E, { mode: "background", fit: !1 });
  let W = s("div", "mr-bar-fill");
  ((W.style.left = Q + "px"), (W.style.top = T + "px"));
  let X = s("div", "mr-bar-num t-bar-num");
  return (
    U.append(V, W, X),
    {
      root: U,
      set(Y, Z, a0) {
        let a1 = Z > 0 ? Math.max(0, Math.min(1, Y / Z)) : 0;
        ((W.style.width = Math.round(M * a1) + "px"),
          (X.textContent = a0 !== void 0 ? a0 : Y + "/" + Z));
      },
    }
  );
}
function G(E, L) {
  let M = s("button", "mr-check");
  ((M.type = "button"), M.setAttribute("role", "checkbox"));
  let Q = () => {
    (M.classList.toggle("is-on", M.dataset.on === "1"),
      M.setAttribute("aria-checked", M.dataset.on === "1" ? "true" : "false"));
  };
  return (
    (M.dataset.on = E ? "1" : "0"),
    Q(),
    M.addEventListener("click", () => {
      (M.blur(), (M.dataset.on = M.dataset.on === "1" ? "0" : "1"), Q(), L(M.dataset.on === "1"));
    }),
    M
  );
}
function J(E) {
  let L = Math.round(Number(E) || 0),
    M = String(Math.abs(L)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return L < 0 ? "-" + M : M;
}
function I(E, L) {
  E.classList.toggle("hidden", L);
}
function A(E) {
  return E > 0 ? x("/res/data/ico_jpg/icon_" + E + ".jpg") : "";
}
function K() {
  let E = s("div", "mr-slot"),
    L = s("img", "mr-slot-icon hidden");
  ((L.alt = ""), (L.draggable = !1), E.appendChild(L));
  let M, Q;
  return (
    e(E, () => (M && M.id ? { id: M.id } : null)),
    {
      root: E,
      set(T, U) {
        (U || Q) &&
          (Q || ((Q = s("div", "mr-slot-count")), E.appendChild(Q)),
          (Q.textContent = U ? String(U) : ""));
        let V = T ? A(T.icon) : "";
        (I(L, !V), V && L.getAttribute("src") !== V && (L.src = V), (M = T));
      },
    }
  );
}
export {
  j as a,
  _ as b,
  s as c,
  l as d,
  D as e,
  H as f,
  N as g,
  O as h,
  P as i,
  R as j,
  q as k,
  z as l,
  F as m,
  G as n,
  J as o,
  I as p,
  A as q,
  K as r,
};
