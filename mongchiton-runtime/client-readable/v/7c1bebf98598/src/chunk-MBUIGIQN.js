import { F as d, T as e, ba as f, p, q as i, r as j, u as m } from "./chunk-L26IDQ3S.js";
import { c as n } from "./chunk-P3CRZCGB.js";
import { d as o } from "./chunk-6R4OMS7L.js";
var I = "css/m/thanh-tuu.css";
function T(q, r, s, u, x, z) {
  let A = i(p("div", "mtt-i mtt-i-" + r), { x: s, y: u, w: x, h: z });
  return (q.append(A), A);
}
function h(q, r, s, u, x, z, A) {
  let B = /mtt-nhan-vang/.test(s || ""),
    C = i(p("div", "mtt-t " + (s || ""), B ? "" : r), { x: u, y: x, w: z, h: A });
  return (B && C.append(j(r, "mtt-nhan")), q.append(C), C);
}
function l(q, r, s, u, x, z) {
  let A = i(p("div", r), { x: s, y: u, w: x, h: z });
  return (q.append(A), A);
}
function E(q) {
  let r = q.kieu === "tim" ? "tim-" : "trang-",
    s = (A, B, C, F) => {
      let G = m(
        i(p("button", "mtt-trang-nut mtt-i-" + r + A), { x: B, y: q.y, w: 17.5, h: 35 }),
        17.5,
        35,
        { x: 15 },
      );
      return (
        (G.type = "button"),
        G.setAttribute("aria-label", C),
        G.addEventListener("click", F),
        q.vao.append(G),
        G
      );
    },
    u = s("trai", q.x, "Trước", q.onTruoc);
  q.kieu === "tim"
    ? T(q.vao, "tim-o", q.x + 32.5, q.y + 2.5, 80, 30)
    : l(q.vao, "mtt-o-dien is-vien", q.x + 32.5, q.y + 2.5, 80, 30);
  let x = h(q.vao, "1/1", "mtt-so mtt-ngoc mtt-giua", q.x + 32.5, q.y + 7, 80, 22),
    z = s("phai", q.x + 127.5, "Sau", q.onSau);
  return {
    truoc: u,
    sau: z,
    datSo(A, B) {
      x.textContent = B == null ? String(A) : A + "/" + B;
    },
  };
}
function S(q, r, s, u, x) {
  return e({ x: r, y: s, w: 108, h: 8, giaTri: u, toiDa: x, vao: q });
}
function N(q, z, A, B) {
  let { def: C, xong: F } = B,
    G = B.chu,
    H = l(q, "mtt-the-dong" + (F ? "" : " is-xam"), z, A, 570, 208);
  H.dataset.id = String(C.id);
  let J = F ? "" : "mtt-xam";
  (h(H, C.name, J + " mtt-cat", 10, 5, 437, 27),
    S(H, 452, 14.5, B.tienDo, C.count),
    l(H, "mtt-ke" + (F ? "" : " is-xam"), 10, 36.5, 550, 1),
    T(H, F ? "o-80" : "o-80-xam", 10, 42, 80, 80));
  let K = i(p("img", "mtt-i"), { x: 18, y: 50, w: 64, h: 64 });
  ((K.alt = ""),
    (K.draggable = !1),
    (K.src = n(C.ico)),
    F || (K.style.filter = "grayscale(1)"),
    H.append(K),
    F && T(H, "dat", 18, 123, 68, 78));
  let L = (O, P) => {
    (l(H, "mtt-pill" + (F ? "" : " is-xam"), 100, P, 100, 27),
      h(H, O, "mtt-giua " + (F ? "mtt-ngoc" : "mtt-xam2"), 100, P, 100, 27));
  };
  (L(G.reward, 42),
    h(H, C.title || "", (F ? "mtt-xanh" : "mtt-xam") + " mtt-cat", 210, 42, 350, 27),
    L(G.goal, 79),
    (h(H, C.desc || "", J + " mtt-xuong mtt-cat", 210, 79, 350, 54).style.maxHeight = "54px"),
    L(G.special, 143));
  let M = 210;
  if (C.goodId > 0) {
    let O = f({ x: M, y: 143, co: 60, hinh: B.itemIcon(C.goodId), nhan: C.goodName, vao: H });
    (o(O.el, () => ({ id: C.goodId, count: 1 })),
      B.ghiO && h(O.el, B.ghiO, "mtt-cam mtt-giua mtt-giu-lai", 0, 33, 60, 27),
      (M += 70));
  }
  if (C.point > 0) {
    let P = (B.onNhan ? 430 : 560) - M;
    (h(H, "Tpoint khóa: " + C.point, J + " mtt-cat mtt-tpoint", M, 143, P, 27).prepend(
      p("span", "mtt-tien-khoa"),
    ),
      h(H, "Sinh lực: " + C.point, J + " mtt-cat", M, 172, P, 27));
  }
  return (
    B.onNhan &&
      d({ chu: G.claim, kieu: "nho", x: 440, y: 155, w: 120, h: 40, onBam: B.onNhan, vao: H }),
    H
  );
}
export { I as a, T as b, h as c, l as d, E as e, N as f };
