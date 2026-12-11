import { a as e, b as f } from "./chunk-M2HFZX25.js";
function a(i, j = "", k = "") {
  let l = document.createElement(i);
  return (j && (l.className = j), k && (l.textContent = k), l);
}
function m(i, j, k) {
  let l = a("button", i, j);
  return (
    (l.type = "button"),
    l.addEventListener("click", () => {
      (l.blur(), k());
    }),
    l
  );
}
function h(i, j) {
  ((i.disabled = !j), i.classList.toggle("is-off", !j));
}
function L(i, j, k) {
  return ((i.style.left = j + "px"), (i.style.top = k + "px"), i);
}
function y(i) {
  let j = String(i || "");
  return j.charAt(0) === "[" && j.indexOf("]") !== -1 ? j.split("]")[1] : j;
}
function b(i, j) {
  let k = null;
  (j.addEventListener("pointerdown", (l) => {
    if (l.button !== 0 || (l.target && l.target.tagName === "BUTTON")) return;
    let o = i.getBoundingClientRect();
    k = { dx: l.clientX - o.left, dy: l.clientY - o.top };
  }),
    window.addEventListener("pointermove", (l) => {
      k &&
        ((i.style.transform = f(e(i))),
        (i.style.left = Math.max(0, Math.min(l.clientX - k.dx, window.innerWidth - 60)) + "px"),
        (i.style.top = Math.max(0, Math.min(l.clientY - k.dy, window.innerHeight - 30)) + "px"));
    }),
    window.addEventListener("pointerup", () => {
      k = null;
    }));
}
function w(j, k, o, q, s = {}) {
  let u = a("div", "ar-win ar-win-" + j + " hidden " + k),
    v = a("div", "ar-titlebar");
  if ((v.append(a("span", "ar-title", o)), q)) {
    let B = m("ar-close", "", q);
    (B.setAttribute("aria-label", "Đóng"), v.append(B));
  }
  let z = a("div", "ar-body");
  return (u.append(v, z), s.drag !== !1 && b(u, v), { win: u, body: z });
}
function N(i) {
  return (j) => (i && typeof i[j] == "string" ? i[j] : "");
}
function R(j, k, q = []) {
  j.replaceChildren();
  let v = (F) =>
      F.replace(/\$(\d+)/g, (G, H) => (q[Number(H)] !== void 0 ? String(q[Number(H)]) : G)),
    z = [],
    B = /<\s*(\/?)\s*([a-zA-Z]+)([^>]*)>/g,
    C = String(k || ""),
    D = 0,
    E = (F) => {
      if (F === "") return;
      let G = a("span", "", v(F)),
        H = z[z.length - 1];
      (H && (G.style.color = H), j.append(G));
    };
  for (let F = B.exec(C); F; F = B.exec(C)) {
    (E(C.slice(D, F.index)), (D = F.index + F[0].length));
    let G = F[2].toLowerCase();
    if (G === "br") j.append(a("br"));
    else {
      if (G === "font" && F[1] === "/") z.pop();
      else {
        if (G === "font") {
          let H = /color\s*=\s*['"]?\s*([^'"\s>]+)/i.exec(F[3]),
            I = H ? v(H[1]) : "";
          z.push(/^#[0-9a-fA-F]{6}$/.test(I) ? I : z[z.length - 1] || "");
        }
      }
    }
  }
  return (E(C.slice(D)), j);
}
var A = Object.freeze({
  WHITE: "#ffffff",
  GREEN: "#00ff00",
  RED: "#ff0000",
  YELLOW: "#ffff00",
  ORANGE: "#ff9912",
  BLUE: "#1e90ff",
  BLUE50: "#87ceeb",
  SKY_BLUE: "#00ffff",
  PURPLE: "#9933fa",
  PURPLE50: "#da70d6",
  GRAY: "#5c5c5c",
});
export { a, m as b, h as c, L as d, y as e, w as f, N as g, R as h, A as i };
