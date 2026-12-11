import { a as c, b as d } from "./chunk-HNINCK4H.js";
import { F as e, p as f, q as g, u as i, z as j } from "./chunk-L26IDQ3S.js";
import { b as k, c as m } from "./chunk-TSEFZ7XH.js";
import "./chunk-TKLMSBFT.js";
import "./chunk-66XOTRMY.js";
import "./chunk-RISS3N4M.js";
import "./chunk-5MABBOYB.js";
import "./chunk-SJH4PNTV.js";
import "./chunk-WMJD3VX7.js";
import "./chunk-TTMNW7ZS.js";
import "./chunk-SSHGDYFI.js";
import "./chunk-D2HUG73V.js";
import "./chunk-TP7LR553.js";
import "./chunk-RMEIXAO2.js";
import "./chunk-MJOOGOQ6.js";
import "./chunk-E7IVD3HZ.js";
import "./chunk-ZSJPWQZ5.js";
import "./chunk-Y6JUPMT3.js";
import "./chunk-QNHFWYD3.js";
import "./chunk-5KNA3AGO.js";
import "./chunk-6FNWBOG3.js";
import "./chunk-ZGMMHQJC.js";
import "./chunk-LTSCT4IL.js";
import "./chunk-JDZN5XQZ.js";
import "./chunk-QG56HPWB.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-465FAI4E.js";
import "./chunk-KBIIUWAQ.js";
import "./chunk-NS4DOI7Q.js";
import "./chunk-PZ4QCT6Y.js";
import "./chunk-HROAJWRT.js";
import "./chunk-IHQ6HGSG.js";
import "./chunk-PYORAQIA.js";
import "./chunk-MBGQJ7I7.js";
import "./chunk-AW75MBJ3.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-5LYL4IQS.js";
import "./chunk-WOT6VMZA.js";
var A = [
  ["Xem tin", ".lk-target-btn"],
  ["Giao dịch", ".tr-target-btn"],
  ["Mời kết bạn", ".tg-friend"],
  ["Mời tổ đội", ".tm-target-btn"],
  ["Chat mật", ".tg-chat"],
];
function Y(n) {
  c(n);
  let t = () => n.ui.querySelector(".hud-target"),
    v = j({ ten: "mhh mhh-tuong-tac", an: !0 });
  ((v.dataset.stack = "none"), (v.style.zIndex = "31"));
  let z = g(f("div", "mhh-sub"), { x: 475, y: 85, w: 150, h: 295 });
  v.append(z);
  let B = g(f("button", "mhh-khac-the", "Khác"), { x: 475, y: 85, w: 150, h: 35 });
  ((B.type = "button"), i(B, 150, 35, { y: 10 }), v.append(B));
  let D = g(f("div", "mk-abs hidden"), { x: 0, y: 0 }),
    F = d(D, "cot-khac", 630, 119, 150, 361);
  v.append(D);
  let G = (R) => {
    (D.classList.toggle("hidden", !R), B.classList.toggle("is-mo", R), R && K());
  };
  B.addEventListener("click", () => G(D.classList.contains("hidden")));
  let H = (R) => {
      R && !R.disabled && R.click();
    },
    I = A.map(([R, U], V) => ({
      b: e({
        chu: R,
        kieu: "nho",
        x: 485,
        y: 130 + V * 50,
        w: 130,
        h: 40,
        khe: { y: 10 },
        vao: v,
        onBam: () => {
          let W = t();
          H(W && W.querySelector(U));
        },
      }),
      sel: U,
    })),
    J = [];
  function K() {
    J.forEach((V) => V.remove());
    let R = t(),
      U = R ? [...R.querySelectorAll(".tg-menu .tg-menu-item")] : [];
    (g(F, { h: U.length * 50 + 11 }),
      (J = U.map((V, W) =>
        e({
          chu: V.textContent === k["帮邀"] ? "Mời bang" : V.textContent,
          kieu: "nho",
          x: 640,
          y: 130 + W * 50,
          w: 130,
          h: 40,
          khe: { y: 10 },
          vao: D,
          onBam: () => {
            (G(!1), V.click());
          },
        }),
      )));
  }
  let N = !1;
  function O() {
    let R = N && m(n.scene && n.scene.target);
    if ((v.classList.toggle("hidden", !R), G(!1), !R)) return;
    let U = t();
    for (let V of I) {
      let W = U && U.querySelector(V.sel);
      V.b.datTat(!W || W.disabled);
    }
  }
  let P = () => {
      N && ((N = !1), O());
    },
    Q = 0;
  (n.bus.on("target", (R) => {
    let U = R ? n.scene && n.scene.target : null,
      V = U && U.id === R.id ? U.id : 0;
    if (V !== Q) ((Q = V), (N = !1), O());
    else {
      if (N) {
        let W = t();
        for (let Z of I) {
          let a0 = W && W.querySelector(Z.sel);
          Z.b.datTat(!a0 || a0.disabled);
        }
      }
    }
  }),
    document.addEventListener(
      "pointerdown",
      (R) => {
        let U = R.target,
          V = t();
        V && V.contains(U) ? ((N = !N && Q !== 0), O()) : N && !v.contains(U) && P();
      },
      !0,
    ),
    setInterval(() => {
      let R = n.scene,
        U = R && R.target;
      !N ||
        !U ||
        !R.r ||
        ((U.px < R.camX ||
          U.px > R.camX + R.r.width ||
          U.py < R.camY ||
          U.py > R.camY + R.r.height) &&
          P());
    }, 250));
}
export { Y as dung };
