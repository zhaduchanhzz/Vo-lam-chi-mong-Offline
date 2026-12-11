import { e as f, f as g, t as h } from "./chunk-M2HFZX25.js";
var r = new WeakMap();
function d(i, j) {
  if (!i || typeof i.querySelector != "function") return;
  let k = h();
  i.classList.toggle("vl-tip-x", k);
  let m = r.get(i);
  (m && m(), r.set(i, k ? g(f(), j) : () => {}));
  let p =
    [...(i.children || [])].find((q) => q.classList && q.classList.contains("it-tip-x")) || null;
  if (!k) {
    p && p.remove();
    return;
  }
  (p ||
    ((p = document.createElement("div")),
    (p.className = "it-tip-x"),
    p.setAttribute("role", "button"),
    p.setAttribute("aria-label", "Đóng"),
    p.addEventListener("click", (q) => {
      (q.stopPropagation(), j());
    })),
    i.appendChild(p));
}
export { d as a };
