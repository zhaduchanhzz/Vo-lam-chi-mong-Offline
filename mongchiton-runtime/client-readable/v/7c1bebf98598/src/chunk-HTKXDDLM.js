import { a as i, b as j } from "./chunk-WMJD3VX7.js";
import { a as k } from "./chunk-R3SUXC4Y.js";
import { a as m, b as n, i as o, s as q } from "./chunk-M2HFZX25.js";
function _(r, s, x) {
  return ((r.style.left = s + "px"), (r.style.top = x + "px"), r);
}
function h(r) {
  return String(r || "")
    .split(/<br\s*\/?>|\\n|\r?\n/i)
    .map((s) => s.replace(/<[^>]*>/g, ""));
}
function w(r, ...s) {
  let x = String(r || "");
  return (
    s.forEach((z, A) => {
      x = x.split("$" + A).join(String(z));
    }),
    x
  );
}
function b(r, s) {
  let x = i("div", "fe-text " + r);
  for (let z of s) {
    let A = i("div", "fe-line");
    ((A.textContent = z), x.append(A));
  }
  return x;
}
function O(r, s, x, z) {
  return _(i("div", "fe-text " + r, s), x, z);
}
function E(r, s) {
  let x = null;
  (s.addEventListener("pointerdown", (z) => {
    if (z.button !== 0 || z.target.tagName === "BUTTON") return;
    let A = r.getBoundingClientRect();
    x = { dx: z.clientX - A.left, dy: z.clientY - A.top };
  }),
    window.addEventListener("pointermove", (z) => {
      x &&
        ((r.style.transform = n(m(r))),
        (r.style.left = Math.max(0, Math.min(z.clientX - x.dx, window.innerWidth - 60)) + "px"),
        (r.style.top = Math.max(0, Math.min(z.clientY - x.dy, window.innerHeight - 30)) + "px"));
    }),
    window.addEventListener("pointerup", () => {
      x = null;
    }));
}
function F(z, A, B, D) {
  let G = i("div", "fe-win fe-win-" + A + " hidden " + B),
    H = i("div", "fe-titlebar"),
    I = {
      win: G,
      body: i("div", "fe-body"),
      onOpen: null,
      isOpen: () => !G.classList.contains("hidden"),
      open() {
        (I.isOpen() || (G.classList.remove("hidden"), I.onOpen && I.onOpen()), o(G));
      },
      close() {
        G.classList.add("hidden");
      },
      toggle() {
        I.isOpen() && !q(G) ? I.close() : I.open();
      },
    },
    J = j("fe-close", "", () => I.close());
  return (
    H.append(i("span", "fe-title", D), J),
    G.append(H, I.body),
    E(G, H),
    z.append(G),
    k(G),
    I
  );
}
function C(r) {
  let s = new Date(r),
    x = s.getMinutes() < 10 ? "0" + s.getMinutes() : String(s.getMinutes());
  return s.getDate() + "-" + (s.getMonth() + 1) + "\x20\x20" + s.getHours() + ":" + x;
}
function y(r) {
  let s = {
    name: r.str(),
    count: r.i32(),
    sum: r.f64(),
    mine: r.f64(),
    page: r.u8(),
    pages: r.u8(),
    rows: [],
  };
  for (let x = r.u8(); x > 0 && !r.bad; x--)
    s.rows.push({
      id: r.i32(),
      name: r.str(),
      level: r.u16(),
      online: r.u8() === 1,
      copper: r.f64(),
    });
  return s;
}
function v(r) {
  return {
    feastId: r.i32(),
    type: r.u8(),
    tableId: r.i32(),
    name: r.str(),
    gave: r.u8() === 1,
    sceneId: r.i32(),
    x: r.i16(),
    y: r.i16(),
    dis: r.i16(),
    left: r.i32(),
    exp: r.f64(),
    zhenqi: r.i32(),
    gifts: r.i32(),
    minCopper: r.i32(),
  };
}
function N(r) {
  let s = { page: r.u8(), pages: r.u8(), rows: [] };
  for (let x = r.u8(); x > 0 && !r.bad; x--)
    s.rows.push({
      id: r.i32(),
      type: r.u8(),
      start: r.f64(),
      state: r.u8(),
      groom: r.str(),
      bride: r.str(),
      channel: r.u8(),
    });
  return s;
}
export { _ as a, h as b, w as c, b as d, O as e, F as f, C as g, y as h, v as i, N as j };
