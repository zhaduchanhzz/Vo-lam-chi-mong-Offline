import { a as e, b as i, f as j } from "./chunk-QNC2KIPX.js";
function a(k, q, r) {
  let s = document.createElement(k);
  return ((s.className = q), r && r.appendChild(s), s);
}
function b(k, q, r, s, u) {
  return (
    (k.style.left = q + "px"),
    (k.style.top = r + "px"),
    s !== void 0 && (k.style.width = s + "px"),
    u !== void 0 && (k.style.height = u + "px"),
    k
  );
}
function f(k, q, r, s = "") {
  let u = a("img", q, r);
  return ((u.alt = s), (u.draggable = !1), (u.src = k), u);
}
function m(k, l, q) {
  return (
    (k.style.borderStyle = "solid"),
    (k.style.borderColor = "transparent"),
    (k.style.borderWidth = q.map((r) => r + "px").join("\x20")),
    (k.style.borderImage = 'url("' + l + '") ' + q.join("\x20") + " fill"),
    k
  );
}
function v(k, q, w, y) {
  let z = a("button", "lg-btn " + q, w);
  ((z.type = "button"), z.setAttribute("aria-label", k.alt || ""));
  let A = f(k.up, "lg-btn-img", z, k.alt || ""),
    B = k,
    C = !1,
    D = (F) => {
      let G = B[F] || B.up;
      A.src !== G && (A.src = G);
    };
  return (
    (z.setArt = (F) => {
      ((B = F), D(C ? "over" : "up"));
    }),
    z.addEventListener("mouseenter", () => {
      ((C = !0), D("over"));
    }),
    z.addEventListener("mouseleave", () => {
      ((C = !1), D("up"));
    }),
    z.addEventListener("mousedown", () => D("down")),
    z.addEventListener("mouseup", () => D(C ? "over" : "up")),
    z.addEventListener("click", () => y()),
    k.x !== void 0 && b(z, k.x, k.y, k.w, k.h),
    z.classList.toggle("lg-btn-sized", k.w !== void 0),
    z
  );
}
function h(k, q, w, y) {
  let z = a("button", "lg-text-btn", w);
  ((z.type = "button"), m(z, q.up, q.slice));
  let A = a("span", "lg-text-btn-label", z);
  A.textContent = k;
  let [B, C, D, F] = q.slice,
    G = B + D + 1;
  return (
    (z.style.height = G + "px"),
    (A.style.margin = -B + "px " + (8 - C) + "px " + -D + "px " + (8 - F) + "px"),
    (A.style.lineHeight = G + "px"),
    z.addEventListener("mouseenter", () => {
      z.style.borderImageSource = 'url("' + q.over + "\x22)";
    }),
    z.addEventListener("mouseleave", () => {
      z.style.borderImageSource = 'url("' + q.up + "\x22)";
    }),
    z.addEventListener("mousedown", () => {
      z.style.borderImageSource = 'url("' + q.down + "\x22)";
    }),
    z.addEventListener("mouseup", () => {
      z.style.borderImageSource = 'url("' + q.over + "\x22)";
    }),
    z.addEventListener("click", () => y()),
    z
  );
}
function E(k, q) {
  let r = [{ label: e, cls: "lg-alert-ok" }];
  q.confirm && r.push({ label: i, cls: "lg-alert-cancel" });
  let s = j({
    root: k,
    cls: "lg-alert",
    text: q.lines,
    buttons: r,
    onClose: (u) => {
      q.onClose && q.onClose(u === 0);
    },
  });
  if (q.color && !s.kit) {
    let u = s.node.querySelector(".lg-alert-text");
    u.style.color = q.color;
  }
  return { close: (w) => (w ? s.answer(0) : s.close()), node: s.layer };
}
export { a, b, f as c, m as d, v as e, h as f, E as g };
