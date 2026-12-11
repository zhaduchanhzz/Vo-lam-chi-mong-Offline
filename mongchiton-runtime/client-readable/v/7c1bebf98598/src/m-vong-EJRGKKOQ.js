import { a as c, b as d } from "./chunk-TGBCKXVX.js";
import { A as f, C as h, F as i, ba as k, p as l, q as m } from "./chunk-L26IDQ3S.js";
import { a as n, b as o } from "./chunk-22Y75BTK.js";
import "./chunk-7TBP35M4.js";
import "./chunk-CFPO2GHV.js";
import "./chunk-XMENDNK5.js";
import { d as p } from "./chunk-6R4OMS7L.js";
import "./chunk-5WUPSKXB.js";
import "./chunk-4R5XLBLK.js";
import "./chunk-7POM45SP.js";
import "./chunk-PZ4QCT6Y.js";
import "./chunk-PYORAQIA.js";
import "./chunk-MBGQJ7I7.js";
import "./chunk-QNC2KIPX.js";
import "./chunk-M2HFZX25.js";
import "./chunk-ZJQM76WU.js";
import "./chunk-NN7TV2QZ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-XLVHUKE3.js";
import "./chunk-WOT6VMZA.js";
var e = (q) => (q ? q.textContent : "");
function H(q) {
  let r = q.querySelector("img"),
    u = q.querySelector(".lt-prize-icon");
  return (r && r.src) || (u && u.dataset.src) || "";
}
function A(q, r, u, v, y) {
  let B = k({
    x: u,
    y: v,
    hinh: H(r),
    so:
      Number(e(r.querySelector(".lt-prize-count"))) > 1
        ? e(r.querySelector(".lt-prize-count"))
        : "",
    onBam: y,
  });
  return (
    r.vlItemTip && p(B.el, r.vlItemTip.get, r.vlItemTip.api),
    B.el.classList.toggle("is-chon", r.classList.contains("is-select")),
    q.append(B.el),
    B
  );
}
async function U(q) {
  let r = q.game && q.game.loopTask;
  !r || !r.cyc || !r.popups || (await c(), _(q, r.cyc), j(q, r.popups));
}
function _(q, r) {
  r.box.style.display = "none";
  let v = f({
    tieuDe: e(r.box.querySelector(".lt-title-text")) || "Nhiệm vụ tuần hoàn",
    x: 339,
    y: 26,
    w: 598,
    h: 688,
    tieuDeW: 385,
    ten: "nvm nvm-vong",
    onDong: () => r.close(),
  });
  h({ x: 359, y: 65, w: 558, h: 564, vao: v.el });
  let J = m(l("div", "nvm-vong-nen"), { x: 369, y: 75, w: 540, h: 544 });
  v.el.append(J);
  let K = (af, ag, ah, ai, aj = "") => {
      let ak = m(l("div", "nvm-v " + af, aj), { x: ag, y: ah, w: ai });
      return (v.el.append(ak), ak);
    },
    M = K("nvm-v--ngoc", 374, 80, 520),
    Q = [
      [".lt-c-target-head", 220],
      [".lt-c-prize-head", 354],
      [".lt-c-append-head", 545],
    ].map(([af, ag]) => ({ sel: af, e: K("nvm-v--dai", 548, ag, 180) })),
    X = K("nvm-v--nhan", 369, 123, 110),
    Y = K("nvm-v--so", 482, 125.5, 90),
    Z = K("nvm-v--nhan", 369, 156, 110),
    a0 = K("nvm-v--so", 482, 160, 90),
    a1 = K("nvm-v--ngoc", 599, 123, 305),
    a2 = K("nvm-v--ngoc", 599, 156, 305),
    a3 = K("nvm-v--ngoc", 599, 183, 305);
  K(
    "nvm-v--ngoc",
    379,
    268.5,
    90,
    e(r.box.querySelector(".lt-c-diff-head")).replace(/[:：]\s*$/, ""),
  );
  let a4 = K("nvm-v--so", 474, 262, 260);
  K("nvm-v--ngoc", 379, 312, 90, "Mục tiêu");
  let a5 = K("nvm-v--muc", 474, 312, 270);
  K("nvm-v--ngoc", 379, 396, 90, e(r.box.querySelector(".lt-c-lv-head")).replace(/[:：]\s*$/, ""));
  let a6 = K("nvm-v--so", 474, 396, 260),
    a7 = [0, 1, 2].map((af) => ({
      ten: K("nvm-v--ngoc", 379 + 179.4 * af, 433, 90),
      tri: K("nvm-v--cam", 474 + 179.4 * af, 433, 90),
    })),
    a8 = m(l("div", "nvm-v-luoi"), { x: 369, y: 475, w: 360, h: 60 });
  v.el.append(a8);
  let a9 = K("nvm-v--them", 369, 585, 520),
    aa = i({
      kieu: "nho",
      chu: e(r.easierBtn),
      x: 742,
      y: 262,
      w: 160,
      onBam: () => r.easierBtn.click(),
      vao: v.el,
    }),
    ab = i({
      kieu: "nho",
      chu: e(r.richerBtn),
      x: 742,
      y: 485,
      w: 160,
      onBam: () => r.richerBtn.click(),
      vao: v.el,
    }),
    ac = i({
      kieu: "vang",
      chu: e(r.box.querySelector(".lt-c-ok")),
      x: 542,
      y: 639,
      w: 200,
      onBam: () => r.box.querySelector(".lt-c-ok").click(),
      vao: v.el,
    });
  function ad() {
    if (!r.isOpen) {
      v.an();
      return;
    }
    M.textContent = e(r.box.querySelector(".lt-c-head")).replace(/[:：]\s*$/, "");
    for (let ag of Q) {
      ((ag.e.textContent = e(r.box.querySelector(ag.sel))
        .replace(/[:：]\s*$/, "")
        .trim()),
        (ag.e.style.fontSize = "18px"));
      let ah = 18;
      for (; ag.e.scrollWidth > ag.e.clientWidth + 1 && ah > 12;)
        ((ah -= 0.5), (ag.e.style.fontSize = ah + "px"));
    }
    ((X.textContent = e(r.lb1).replace(/[:：]\s*$/, "")),
      (Z.textContent = e(r.lb3).replace(/[:：]\s*$/, "")),
      (a1.textContent = e(r.lb2)),
      (a2.textContent = e(r.lb4)),
      (a3.textContent = e(r.lb5)),
      (Y.textContent = e(r.acceptEl)),
      (a0.textContent = e(r.completeEl)),
      (a4.textContent = e(r.diffEl) + "\x20" + e(r.box.querySelector(".lt-c-diff-note"))),
      (a6.textContent = e(r.prizeLvEl) + "\x20" + e(r.box.querySelector(".lt-c-lv-note"))),
      (a5.textContent = ""));
    for (let ai of r.targetEl.children) {
      let aj = l("div", "nvm-v-dong");
      ([...ai.children].forEach((ak) => {
        let al = l("span", ak.className, ak.textContent);
        (al.addEventListener("click", () => ak.click()), aj.append(al));
      }),
        a5.append(aj));
    }
    let af = e(r.prizeTextEl)
      .split(",")
      .map((ak) => /^\s*(.*?)\s+(\d+)\s*$/.exec(ak))
      .filter(Boolean);
    (a7.forEach((ak, al) => {
      ((ak.ten.textContent = af[al] ? af[al][1] : ""),
        (ak.tri.textContent = af[al] ? af[al][2] : ""));
    }),
      (a8.textContent = ""),
      [...r.prizeEl.children].slice(0, 5).forEach((ak, al) => A(a8, ak, al * 70, 0)),
      (a9.textContent = e(r.appendEl)),
      aa.datTat(r.easierBtn.disabled),
      ab.datTat(r.richerBtn.disabled),
      v.mo || v.hien());
  }
  let ae = !1;
  (new MutationObserver(() => {
    ae ||
      ((ae = !0),
      queueMicrotask(() => {
        ((ae = !1), ad());
      }));
  }).observe(r.box, {
    childList: !0,
    subtree: !0,
    characterData: !0,
    attributes: !0,
    attributeFilter: ["class", "disabled"],
  }),
    ad());
}
function j(q, r) {
  let u = 0,
    v = r.tip.bind(r);
  r.tip = (Q, ...X) => {
    ((u = Q), v(Q, ...X));
  };
  let F = null,
    G = () => {
      F && (F.huy(), (F = null));
    },
    I = r.mount.bind(r);
  r.mount = (Q) => {
    (G(),
      I(Q),
      (Q.style.display = "none"),
      Q.classList.contains("lt-pop-mask")
        ? (F = K(Q, u))
        : Q.classList.contains("lt-submit-item") && (F = M(Q)));
  };
  let J = r.close.bind(r);
  r.close = () => {
    (G(), J());
  };
  function K(Q, X) {
    let Y = [{ text: e(Q.querySelector(".lt-tip-text")) }],
      Z = e(Q.querySelector(".lt-tip-warn"));
    Z && Y.push({ text: Z, do: !0 });
    let a0 = Q.querySelector(".lt-tip-ok") || Q.querySelector(".lt-tip-shop"),
      a1 = Q.querySelector(".lt-tip-cancel");
    return d({
      tieu: X === n ? "Điều chỉnh phần thưởng" : "Điều chỉnh độ khó",
      lines: Y,
      nuts: [
        { chu: e(a0), onBam: () => a0.click() },
        { chu: e(a1), onBam: () => a1.click() },
      ],
      onDong: () => a1.click(),
    });
  }
  function L(Q, X) {
    let Y = f({
      tieuDe: e(Q.querySelector(".lt-submit-title")),
      x: 385,
      y: 203,
      w: 510,
      h: 340,
      tieuDeW: 385,
      hoaVan: !1,
      ten: "nvm nvm-nop",
      onDong: () => Q.querySelector(".lt-submit-cancel").click(),
    });
    (h({ x: 405, y: 252, w: 470, h: 186, vao: Y.el }),
      Y.them(
        m(l("div", "nvm-nop-ghi", e(Q.querySelector(".lt-submit-note"))), {
          x: 405,
          y: 262,
          w: 470,
        }),
      ),
      X(Y));
    let Z = [".lt-submit-ok", ".lt-submit-info", ".lt-submit-cancel"]
        .map((a2) => Q.querySelector(a2))
        .filter(Boolean),
      a0 = (Z.length === 3, 160),
      a1 = 385 + (510 - (Z.length * 150 + (Z.length - 1) * 10)) / 2;
    return (
      Z.forEach((a2, a3) => {
        let a4 = i({
          kieu: "to",
          chu: e(a2),
          x: a1 + a3 * a0,
          y: 458,
          w: 150,
          onBam: () => a2.click(),
          vao: Y.el,
        });
        (a4.datTat(a2.disabled),
          new MutationObserver(() => a4.datTat(a2.disabled)).observe(a2, {
            attributes: !0,
            attributeFilter: ["disabled"],
          }));
      }),
      Y.hien(),
      Y
    );
  }
  function M(Q) {
    let X = [...Q.querySelectorAll(".lt-submit-face")];
    return L(Q, (Y) => {
      let Z = m(l("div", "nvm-nop-luoi"), { x: 470, y: 297, w: 340, h: 130 });
      (X.forEach((a0, a1) => {
        let a2 = A(Z, a0, (a1 % 5) * 70, Math.floor(a1 / 5) * 70, () => {
          (a0.click(),
            X.forEach((a3, a4) => Z.children[a4].classList.toggle("is-chon", a3 === a0)));
        });
      }),
        Y.them(Z));
    });
  }
}
export { U as dung };
