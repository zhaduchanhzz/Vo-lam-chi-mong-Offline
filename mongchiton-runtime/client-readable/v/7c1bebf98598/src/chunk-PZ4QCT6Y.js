import { a as c } from "./chunk-PYORAQIA.js";
var d = new WeakMap();
function y(j, k) {
  let l = Array.isArray(k) ? k.filter((q) => q && q.text) : null,
    m = l ? l.map((q) => q.text).join("") : k ? String(k) : "";
  (l && l.some((q) => q.tone) ? d.set(j, l) : d.delete(j),
    j.dataset ? (m ? (j.dataset.vlTitle = m) : delete j.dataset.vlTitle) : (j.vlTitle = m));
}
var f = null;
function E(e) {
  f = e;
}
function C(e) {
  e.addEventListener("click", (i) => {
    let j = g(e);
    f && j && i.pointerType !== "mouse" && f(j, i.clientX, i.clientY, h(e));
  });
}
function h(e) {
  return (e && d.get(e)) || null;
}
function T(j, k, l) {
  let m = j.ownerDocument || (typeof document < "u" ? document : null);
  if (!l || !m || typeof j.replaceChildren != "function") {
    j.textContent = k;
    return;
  }
  j.replaceChildren(
    ...l.map((q) => {
      let r = m.createElement("span");
      return ((r.textContent = q.text), q.tone && (r.className = q.tone), r);
    }),
  );
}
function g(e) {
  return (e && (e.dataset ? e.dataset.vlTitle : e.vlTitle)) || "";
}
function x(i, j) {
  for (let k = i; k && k !== j.parentNode; k = k.parentElement)
    k.hasAttribute && k.hasAttribute("title") && k.removeAttribute("title");
}
function L(j) {
  let k = j.ownerDocument || (typeof document < "u" ? document : null);
  if (!k || typeof k.addEventListener != "function" || typeof k.createElement != "function") return;
  let m = k.createElement("div");
  ((m.className = "hud-tip vl-title-tip hidden"), j.appendChild(m));
  let q = null,
    r = () => {
      ((q = null), m.classList.add("hidden"));
    },
    s = (v) => {
      let w = j.getBoundingClientRect(),
        z = j.offsetWidth > 0 ? w.width / j.offsetWidth : 1,
        A = v.getBoundingClientRect(),
        B = {
          left: (A.left - w.left) / z,
          top: (A.top - w.top) / z,
          right: (A.right - w.left) / z,
          bottom: (A.bottom - w.top) / z,
        },
        D = c(B, m.offsetWidth, m.offsetHeight, j.offsetWidth, j.offsetHeight);
      ((m.style.left = Math.max(0, Math.round(D.x)) + "px"),
        (m.style.top = Math.max(0, Math.round(D.y)) + "px"));
    };
  (k.addEventListener(
    "pointerover",
    (u) => {
      if (
        !(u.target instanceof Element) ||
        !j.contains(u.target) ||
        u.target.closest("#debug-overlay") ||
        (x(u.target, j), u.pointerType === "touch")
      )
        return;
      let v = u.target.closest("[data-vl-title]"),
        w = (v && j.contains(v) && v.dataset.vlTitle) || "";
      if (!v || !w) {
        r();
        return;
      }
      q !== v && ((q = v), T(m, w, h(v)), m.classList.remove("hidden"), s(v));
    },
    !0,
  ),
    k.addEventListener(
      "pointermove",
      () => {
        q && (!q.isConnected || !q.dataset.vlTitle) && r();
      },
      !0,
    ),
    k.addEventListener(
      "pointerout",
      (u) => {
        q && (!(u.relatedTarget instanceof Node) || !q.contains(u.relatedTarget)) && r();
      },
      !0,
    ),
    k.addEventListener("pointerdown", r, !0));
}
export { y as a, E as b, C as c, h as d, T as e, L as f };
