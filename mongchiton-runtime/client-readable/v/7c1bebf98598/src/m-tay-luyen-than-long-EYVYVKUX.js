import { a as d, b as e, c as j, d as l, e as m, g, h as n, j as p } from "./chunk-R25KS5LL.js";
import { A as r, F as s } from "./chunk-L26IDQ3S.js";
import { k as t } from "./chunk-XO7GRDPU.js";
import { c as u } from "./chunk-HFCGIUM3.js";
import "./chunk-JDZN5XQZ.js";
import "./chunk-QG56HPWB.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-465FAI4E.js";
import "./chunk-KBIIUWAQ.js";
import "./chunk-6R4OMS7L.js";
import "./chunk-5WUPSKXB.js";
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
function P(v) {
  (v.addStyle("css/m/da-quy.css"), v.addStyle("css/m/xa-loi.css"));
  let w = !1,
    y = (z) => {
      w || !z || !z.amuletWash || ((w = !0), p(z.amuletWash, () => D(z.amuletWash)));
    };
  (y(v.game.equip), v.bus.on("equip:ready", y));
}
function D(v) {
  let w = {},
    y = () => {
      let C = v.panel === t ? "tt" : "thuong";
      return (w[C] || (w[C] = C === "tt" ? E(v) : S(v)), w[C]);
    },
    z = () => Object.values(w).forEach((C) => C.win.an()),
    A = v.setPanelText.bind(v);
  return (
    (v.setPanelText = (...C) => {
      let F = A(...C);
      if (v.visible) {
        let G = y();
        (Object.values(w).forEach((H) => H !== G && H.win.an()), G.win.mo || G.win.hien(), G.ve());
      }
      return F;
    }),
    {
      win: {
        hien: () => {
          (z(), y().win.hien());
        },
        an: z,
      },
      ve: () => y().ve(),
    }
  );
}
function E(y) {
  let z = r({
    tieuDe: u("#神龙护身符传说洗炼"),
    x: 64,
    y: 127,
    w: 550,
    h: 465,
    tieuDeW: 461,
    ten: "mxl-cs mxl-tay-tt",
    onDong: () => y.close(),
  });
  e("mxl-bg mxl-i-tt-nen", { x: 84, y: 169, w: 510, h: 318 }, "", z.el);
  let A = l(z.el, 237, 189, 341, 100);
  m(
    A,
    "<font color='" +
      d.cam +
      "\x27>" +
      u("#洗炼规则") +
      "：</font><br><font color='" +
      d.vang +
      "\x27>" +
      [
        u("#1.将神龙护身符放入洗炼框"),
        u("#2.请将洗练道具放入包裹"),
        u("#3.点“开始洗炼”按钮即可开始洗炼操作"),
      ].join("<br>") +
      "</font>",
  );
  let C = e("mdq-dong", { x: 237, y: 330, w: 170, h: 27 }, u("#所有武功层数"), z.el),
    F = e("mdq-so", { x: 410, y: 328, w: 160, h: 30 }, "", z.el),
    G = l(z.el, 237, 380, 341, 50);
  G.style.color = d.xanh;
  let H = s({
      kieu: "nho",
      chu: "",
      x: 104,
      y: 189,
      w: 110,
      h: 40,
      vao: z.el,
      onBam: () => y.putBtn.click(),
    }),
    I = g({
      x: 131,
      y: 240,
      vao: z.el,
      lay: () => n(y.equipFace),
      onBam: () => (y.slot === 0 ? y.putBtn.click() : void 0),
    });
  j(z.el, u("#洗练道具"), 127, 382, 64);
  let J = g({ x: 131, y: 411, vao: z.el, lay: () => n(y.matFace) }),
    K = s({
      kieu: "to",
      chu: u("#开始洗炼"),
      x: 239,
      y: 507,
      w: 200,
      vao: z.el,
      onBam: () => y.startBtn.click(),
    }),
    M = () => {
      (H.datChu(y.putBtn.textContent), I.ve(), J.ve(), K.datTat(y.startBtn.disabled));
      let N = /\+\s*(\d+)/.exec(y.level.textContent || "");
      (C.classList.toggle("hidden", !N),
        F.classList.toggle("hidden", !N),
        (F.textContent = N ? "+" + N[1] + "\x20" + u("#层") : ""));
      let O = !y.done.classList.contains("hidden");
      (G.classList.toggle("hidden", !O), (G.textContent = O ? y.done.textContent : ""));
    };
  return (L(y, z, M), { win: z, ve: M });
}
function L(v, w, y) {
  for (let z of ["renderEquip", "renderMaterial", "setDone", "onInfo"]) {
    let A = v[z].bind(v);
    v[z] = (...C) => {
      let F = A(...C);
      return (w.mo && y(), F);
    };
  }
}
function S(z) {
  let A = r({
    tieuDe: u("#神龙护身符洗炼"),
    x: 64,
    y: 35,
    w: 544,
    h: 677,
    tieuDeW: 300,
    ten: "mxl-cs mxl-tay-luyen",
    onDong: () => z.close(),
  });
  (e("mxl-bg mxl-i-tay-nen", { x: 91, y: 83, w: 508, h: 546 }, "", A.el),
    e("mxl-bg mxl-i-tay-info", { x: 103, y: 485, w: 484, h: 127 }, "", A.el));
  let C = l(A.el, 238, 110, 341, 100);
  m(
    C,
    "<font color='" +
      d.cam +
      "\x27>" +
      u("#洗炼规则") +
      "：</font><br><font color='" +
      d.vang +
      "\x27>" +
      [
        u("#1.将神龙护身符放入洗炼框"),
        u("#2.请将“辟邪剑谱”放入包裹"),
        u("#3.点“开始洗炼”按钮即可开始洗炼操作"),
      ].join("<br>") +
      "</font>",
  );
  let F = l(A.el, 238, 338, 341, 135);
  m(
    F,
    "<font color='" +
      d.cam +
      "\x27>" +
      u("#注意") +
      "：</font><br><font color='" +
      d.vang +
      "\x27>" +
      [
        u("#只有神龙护身符才可以洗炼，洗炼后的护身") +
          u("#符的武功加成会随机发生变化，增加一层或") +
          u("#减少一层") +
          "！",
        u("#最低武功层数不低于10层，最高武功层数不") + u("#高于20层"),
      ].join("<br>") +
      "</font>",
  );
  let G = l(A.el, 238, 205, 341, 25);
  G.style.color = d.xanh;
  let H = s({
      kieu: "nho",
      chu: "",
      x: 111,
      y: 109,
      w: 102,
      h: 35,
      vao: A.el,
      onBam: () => z.putBtn.click(),
    }),
    I = g({
      x: 133,
      y: 161,
      vao: A.el,
      lay: () => n(z.equipFace),
      onBam: () => (z.slot === 0 ? z.putBtn.click() : void 0),
    });
  j(A.el, u("#辟邪剑谱"), 111, 499, 126);
  let J = g({ x: 135, y: 526, vao: A.el, lay: () => n(z.matFace) });
  e("mdq-dong", { x: 238, y: 517.5, w: 160, h: 27 }, u("#当前武功加成"), A.el);
  let K = e("mdq-dong", { x: 238, y: 552.5, w: 160, h: 27 }, u("#所有武功层数"), A.el),
    M = e("mdq-so", { x: 400, y: 551, w: 163, h: 30 }, "", A.el),
    N = s({
      kieu: "to",
      chu: u("#开始洗炼"),
      x: 103,
      y: 637,
      w: 200,
      vao: A.el,
      onBam: () => z.startBtn.click(),
    }),
    O = s({
      kieu: "to",
      chu: u("#武功还原"),
      x: 385,
      y: 637,
      w: 200,
      vao: A.el,
      onBam: () => z.restoreBtn.click(),
    }),
    Q = () => {
      (H.datChu(z.putBtn.textContent),
        I.ve(),
        J.ve(),
        N.datTat(z.startBtn.disabled),
        O.datTat(z.restoreBtn.disabled));
      let R = /\+\s*(\d+)/.exec(z.level.textContent || "");
      (K.classList.toggle("hidden", !R),
        M.classList.toggle("hidden", !R),
        (M.textContent = R ? "+" + R[1] + "\x20" + u("#层") : ""));
      let U = !z.done.classList.contains("hidden");
      (G.classList.toggle("hidden", !U), (G.textContent = U ? z.done.textContent : ""));
    };
  return (L(z, A, Q), { win: A, ve: Q });
}
export { P as dung };
