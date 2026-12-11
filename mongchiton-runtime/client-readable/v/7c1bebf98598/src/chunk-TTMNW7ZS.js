import { e } from "./chunk-AW75MBJ3.js";
import { B as j, C as n, s as o, x as q } from "./chunk-ZJQM76WU.js";
var k = Object.freeze({
    hudTitle: "ui.main.team.title",
    leader: "ui.main.team.leader.ico",
    aloof: "ui.team.text.aloof",
    tip: "ui.scene.team.tip",
  }),
  d = Object.freeze({
    1: "ui.login.select.char.ico.shaolin",
    2: "ui.login.select.char.ico.quanzhen",
    3: "ui.login.select.char.ico.gumu",
    4: "ui.login.select.char.ico.taohua",
  }),
  h = Object.freeze({ 1: "Thiếu Lâm", 2: "Toàn Chân", 3: "Cổ Mộ", 4: "Đào Hoa" });
function f(r) {
  return h[r] || "";
}
function g(r, v = !1) {
  return "ui.login.head.head_" + String(r).split("").join("_") + (v ? "_40" : "");
}
function c(r, v) {
  return (
    v.then((w) => {
      w && r.classList.add("has-art");
    }),
    r
  );
}
function u(v, w, x, z, B) {
  let C = document.createElement("span");
  return ((C.className = "tm-art " + v), (C.textContent = z), c(C, q(C, w, x, B)));
}
function A(r, v, w) {
  return u(r, o.UI, v, w);
}
function O(v, w, x = !1) {
  let z = e(w);
  if (z) {
    let B = document.createElement("span");
    return (
      (B.className = "tm-art has-art " + v),
      Object.assign(B.style, {
        backgroundImage: 'url("' + z + "\x22)",
        backgroundSize: "100% 100%",
        backgroundRepeat: "no-repeat",
      }),
      B
    );
  }
  return u(v, o.LOGIN, g(w, x), "", { fit: !1 });
}
function N(r, v) {
  let w = d[v];
  if (!w) {
    let x = document.createElement("span");
    return ((x.className = "tm-art " + r), (x.textContent = f(v)), x);
  }
  return u(r, o.LOGIN, w, f(v));
}
function y(r, v) {
  return c(r, j(r, v));
}
function L(r, v) {
  return c(r, n(r, v));
}
export { k as a, f as b, A as c, O as d, N as e, y as f, L as g };
