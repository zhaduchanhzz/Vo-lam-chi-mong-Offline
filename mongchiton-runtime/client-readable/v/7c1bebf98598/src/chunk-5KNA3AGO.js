import { a as e } from "./chunk-PZ4QCT6Y.js";
import { x as g } from "./chunk-MBGQJ7I7.js";
function u(h, j = "", k = "") {
  let l = document.createElement(h);
  return (j && (l.className = j), k !== "" && (l.textContent = k), l);
}
function a(h, j, k, l) {
  let p = u("button", h, j);
  return (
    (p.type = "button"),
    k && e(p, k),
    p.addEventListener("click", () => {
      (g(p), l());
    }),
    p
  );
}
function f(h) {
  let j = Math.round(Number(h) || 0),
    k = String(Math.abs(j)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return j < 0 ? "-" + k : k;
}
function m(h, j) {
  h.classList.toggle("hidden", j);
}
export { u as a, a as b, f as c, m as d };
