import { W as e } from "./chunk-MBGQJ7I7.js";
import { f as i } from "./chunk-QNC2KIPX.js";
import { i as j, u as n } from "./chunk-M2HFZX25.js";
import { B as o, C as p, s as r, t as s, x as t } from "./chunk-ZJQM76WU.js";
import { x as u } from "./chunk-DUIZS5LM.js";
var E = Object.freeze({
    lockBg: [r.UI, "ui.kongminglock.ui"],
    lockPrize: [r.UI, "ui.jiemiJiangpin.txt"],
    lockTreasure: [r.UI, "ui.mizangZhenpin.txt"],
    lockRare: [r.UI, "ui.huoyueZhenpin.txt"],
    squirrelBg: [r.UI, "ui.squirrel.ui"],
    squirrel: [r.UI, "ui.squirrel"],
    pineBlue: [r.UI, "ui.squirrel.pinecone.blue.up"],
    pineGreen: [r.UI, "ui.squirrel.pinecone.green.up"],
    pinePurple: [r.UI, "ui.squirrel.pinecone.purple.up"],
    pineGold: [r.UI, "ui.squirrel.pinecone.gold"],
    barBg: [r.UI, "ui.kungfu.exp.bg"],
    barGreen: [r.UI, "ui.main.color.green"],
    barRed: [r.UI, "ui.main.color.red"],
    slot: [r.UI, "ui.tiem.slot"],
    hot: [r.UI, "ui.squirrel.nonsuch"],
    giftMask: [r.UI, "ui.item.gift.mask"],
    packBg: [r.UI, "ui.aojianyouli.ui"],
    copper: [r.UI, "ui.ico.money.copper"],
    locked: [r.UI, "ui.ico.money.silver"],
    hammerBg: [r.UI, "ui.qianchuibailian.ui"],
  }),
  x = Object.freeze({
    title: "title",
    canvas: "canvas",
    canvasBtn: "canvas_btn",
    close: "closeButton",
    second: "secondButton",
    check: "checkBox",
    tip: "backGroud",
    box: "box",
    list: "list",
    drop: "bottomButton",
    pineBlue: "pinecone_blue",
    pineGreen: "pinecone_green",
    pinePurple: "pinecone_purple",
    forge: "qianchuibailian_xuliBtn",
    lead: "menuBg",
    alert: "alert",
    button: "button",
  }),
  F = Object.freeze({
    dig: { file: "res/data/mc/wabao.swf", frames: 30, w: 224, h: 189 },
    hammer: { file: "res/data/mc/qianchuibailian/qichui.swf", frames: 29, w: 175, h: 185 },
  }),
  v = 30,
  y = u("/res/data/ico_jpg/icon_"),
  G = /^#[0-9a-f]{6}$/i,
  C = 34;
function l(z, J = "", Q = "") {
  let V = document.createElement(z);
  return (J && (V.className = J), Q !== "" && (V.textContent = Q), V);
}
function et(z, J, Q, V, Y) {
  return (
    (z.style.left = J + "px"),
    (z.style.top = Q + "px"),
    V !== void 0 && (z.style.width = V + "px"),
    Y !== void 0 && (z.style.height = Y + "px"),
    z
  );
}
var ot = 2500;
function h(z, J) {
  z.classList.toggle("hidden", !!J);
}
function nt(z, J) {
  z.disabled = !J;
}
function it(z, J = []) {
  let Q = String(z || "");
  return (
    J.forEach((V, Y) => {
      Q = Q.replace("$" + Y, () => String(V));
    }),
    Q
  );
}
function q(z) {
  let J = [],
    Q = [],
    V = /<\s*(\/?)\s*([a-zA-Z]+)([^>]*)>/g,
    Y = 0,
    Z = (a1) => {
      if (a1 !== "") {
        let a2 = a1
          .replace(/&nbsp;/g, "\x20")
          .replace(/&lt;/g, "<")
          .replace(/&gt;/g, ">")
          .replace(/&amp;/g, "&");
        J.push({ text: a2, color: Q.length > 0 ? Q[Q.length - 1] : null });
      }
    },
    a0 = String(z || "");
  for (let a1 = V.exec(a0); a1 !== null; a1 = V.exec(a0)) {
    (Z(a0.slice(Y, a1.index)), (Y = a1.index + a1[0].length));
    let a2 = a1[2].toLowerCase();
    if (a2 === "br") Z("\x0a");
    else {
      if (a2 === "font") {
        if (a1[1] === "/") Q.pop();
        else {
          let a3 = /color\s*=\s*["']?\s*([^"'\s>]+)/i.exec(a1[3]),
            a4 = Q.length > 0 ? Q[Q.length - 1] : null,
            a5 = a3 ? (a3[1].startsWith("#") ? a3[1] : "#" + a3[1]) : "";
          Q.push(G.test(a5) ? a5.toLowerCase() : a4);
        }
      }
    }
  }
  return (Z(a0.slice(Y)), J);
}
function w(z, J) {
  z.textContent = "";
  for (let Q of q(J)) {
    let V = document.createElement("span");
    ((V.textContent = Q.text), Q.color && (V.style.color = Q.color), z.appendChild(V));
  }
  return z;
}
function I(z, J) {
  return (J.then((Q) => z.classList.toggle("has-art", Q)), z);
}
function X(z, J, Q, V) {
  let Y = l("button", "tg-btn " + z, J);
  return (
    (Y.type = "button"),
    Y.addEventListener("click", () => {
      (Y.blur(), Y.disabled || V());
    }),
    I(Y, o(Y, Q))
  );
}
function st(z, J, Q, V) {
  let Y = X("tg-icon-btn " + z, Q, J, V);
  return (Y.setAttribute("aria-label", Q), Y);
}
function k(z, J, Q) {
  let [V, Y] = E[J];
  return I(z, t(z, V, Y, Q));
}
function O(z, J, Q) {
  return I(z, p(z, J, Q));
}
var f = null;
function R(z) {
  return (f || ((f = O(l("div", "tg-tip hidden"), x.tip, { mode: "slice" })), z.appendChild(f)), f);
}
function D() {
  f && h(f, !0);
}
function rt(z, J, Q, V = {}) {
  let Y = V.dx === void 0 ? 4 : V.dx,
    Z = V.dy === void 0 ? 4 : V.dy,
    a0 = (a1) => {
      let a2 = R(z);
      ((a2.style.left = a1.clientX + Y + "px"), (a2.style.top = a1.clientY + Z + "px"), n(a2));
    };
  (J.addEventListener("pointerenter", (a1) => {
    let a2 = R(z);
    (w(a2, typeof Q == "function" ? Q() : Q), h(a2, !1), a0(a1));
  }),
    J.addEventListener("pointermove", a0),
    J.addEventListener("pointerleave", D));
}
var m = new Map();
function K(z, J) {
  let Q = (a1) => {
      a1 && ((z.style.backgroundImage = 'url("' + J + "\x22)"), z.classList.add("has-icon"));
    },
    V = m.get(J);
  if (V === !0 || V === !1) {
    Q(V);
    return;
  }
  if (Array.isArray(V)) {
    V.push(Q);
    return;
  }
  if (typeof Image > "u") {
    Q(!0);
    return;
  }
  let Y = [Q];
  m.set(J, Y);
  let Z = new Image(),
    a0 = (a1) => {
      m.set(J, a1);
      for (let a2 of Y) a2(a1);
    };
  ((Z.onload = () => a0(!0)), (Z.onerror = () => a0(!1)), (Z.src = J));
}
function ct(z, J = {}) {
  let Q = l("div", "tg-abs tg-face");
  if (
    (Q.append(l("span", "tg-face-name", z ? z.name : "")),
    z && z.icon > 0 && K(Q, "" + y + z.icon + ".jpg"),
    J.quality >= 2 && J.quality <= 6)
  ) {
    let Y = l("div", "tg-face-light tg-q" + J.quality);
    (Q.append(Y), e(Y, J.quality));
  }
  (J.count && Q.append(l("span", "tg-face-count", String(J.count))),
    J.hot && Q.append(k(l("div", "tg-face-hot"), "hot")));
  let V = null;
  return (
    (Q.select = (Z) => {
      (Z && !V && (V = k(l("div", "tg-face-mask"), "giftMask")),
        V && (Z ? Q.append(V) : V.remove()),
        Q.classList.toggle("is-selected", !!Z));
    }),
    Q
  );
}
function at(z, J, Q, V) {
  (z.addEventListener("pointerenter", (Y) => {
    let Z = J();
    Z && Z.tooltip && Z.tooltip.show(Q, V, Y.clientX, Y.clientY, { anchor: z });
  }),
    z.addEventListener("pointermove", (Y) => {
      let Z = J();
      Z && Z.tooltip && Z.tooltip.move(Y.clientX, Y.clientY);
    }),
    z.addEventListener("pointerleave", () => {
      let Y = J();
      Y && Y.tooltip && Y.tooltip.hide();
    }));
}
function pt(z) {
  let J = l("button", "tg-abs tg-check");
  ((J.type = "button"), J.setAttribute("role", "checkbox"));
  let Q = {
    node: J,
    checked: !1,
    set(V) {
      ((Q.checked = !!V),
        J.classList.toggle("is-checked", Q.checked),
        J.setAttribute("aria-checked", Q.checked ? "true" : "false"));
    },
  };
  return (
    J.addEventListener("click", () => {
      (J.blur(), Q.set(!Q.checked), z(Q.checked));
    }),
    Q.set(!1),
    Q
  );
}
function lt(z, J, Q, V = {}) {
  let Y = l("div", "tg-abs tg-bar");
  ((Y.style.width = J + "px"), (Y.style.height = Q + "px"));
  let Z = l("div", "tg-bar-fill"),
    [a0, a1] = E[z];
  Z.style.backgroundImage = 'url("' + s(a0, a1) + "\x22)";
  let a2 = l("div", "t-bar-num tg-bar-num");
  return (
    h(a2, !V.number),
    Y.append(Z, a2),
    {
      node: Y,
      set(a3, a4) {
        let a5 = a4 > 0 ? Math.max(0, Math.min(a3, a4)) : 0;
        ((Z.style.width = (a4 > 0 ? (a5 / a4) * J : 0) + "px"),
          (a2.textContent = V.percent
            ? (a4 > 0 ? Math.trunc((a3 / a4) * 100) : 0) + "%"
            : a3 + "/" + a4));
      },
    }
  );
}
var W = 60000,
  A = class {
    constructor(z, J) {
      ((this.movie = J),
        (this.node = l("img", "tg-abs tg-movie " + z)),
        (this.node.alt = ""),
        (this.node.draggable = !1),
        (this.node.width = J.w),
        (this.node.height = J.h),
        (this.brokenUntil = 0),
        this.node.addEventListener("error", () => {
          ((this.brokenUntil = Date.now() + W), this.stop(), h(this.node, !0));
        }),
        (this.timer = 0),
        (this.frame = 1));
    }
    ["isBroken"]() {
      return Date.now() < this.brokenUntil;
    }
    ["url"](z) {
      return s(this.movie.file, 0, { frame: z });
    }
    ["show"](z = 1) {
      if ((this.stop(), this.isBroken())) {
        h(this.node, !0);
        return;
      }
      ((this.frame = z), h(this.node, !1), (this.node.src = this.url(z)));
    }
    ["play"](z) {
      if ((this.stop(), this.isBroken())) {
        (h(this.node, !0), z && z());
        return;
      }
      ((this.frame = 1),
        h(this.node, !1),
        (this.node.src = this.url(1)),
        (this.timer = setInterval(
          () => {
            if ((this.frame++, this.frame > this.movie.frames)) {
              (this.stop(), z && z());
              return;
            }
            this.node.src = this.url(this.frame);
          },
          Math.round(1000 / v),
        )));
    }
    ["stop"]() {
      this.timer && (clearInterval(this.timer), (this.timer = 0));
    }
    ["hide"]() {
      (this.stop(), h(this.node, !0));
    }
  };
function ut(z, J) {
  return {
    close: i({
      root: z,
      cls: "tg-alert",
      text: w(l("div", "tg-alert-rich"), J.text),
      buttons: J.buttons,
    }).close,
  };
}
var M = class {
    constructor(z, J) {
      ((this.opts = J),
        (this.visible = !1),
        (this.root = l("div", "tg-window hidden " + (J.className || ""))));
      let Q = this.root.style;
      ((Q.width = J.width + "px"),
        (Q.height = J.height + "px"),
        (this.bar = O(l("div", "tg-title"), x.title, { mode: "slice" })),
        (this.titleText = l("span", "t-title tg-title-text", J.title)),
        this.bar.append(this.titleText),
        this.bar.append(X("tg-close", "Đóng", x.close, () => this.close())),
        (this.canvas = O(l("div", "tg-canvas"), J.canvas || x.canvas, { mode: "slice" })),
        (this.canvas.style.top = C - 1 + "px"),
        (this.canvas.style.height = J.height - C + 1 + "px"),
        this.root.append(this.canvas, this.bar),
        z.append(this.root),
        this.root.addEventListener("pointerdown", () => j(this.root)),
        J.drag !== !1 && this.enableDrag());
    }
    ["setTitle"](z) {
      this.titleText.textContent = z;
    }
    ["open"]() {
      (this.visible ||
        ((this.visible = !0),
        this.root.classList.remove("hidden"),
        this.opts.onOpen && this.opts.onOpen()),
        j(this.root));
    }
    ["close"]() {
      this.visible &&
        ((this.visible = !1),
        this.root.classList.add("hidden"),
        D(),
        this.opts.onClose && this.opts.onClose());
    }
    ["enableDrag"]() {
      let z = !1,
        J = 0,
        Q = 0;
      (this.bar.classList.add("is-drag"),
        this.bar.addEventListener("pointerdown", (Y) => {
          if (
            Y.button !== 0 ||
            (Y.target && Y.target.tagName === "BUTTON") ||
            (this.opts.canDrag && !this.opts.canDrag())
          )
            return;
          this.opts.onDragStart && this.opts.onDragStart();
          let Z = this.root.getBoundingClientRect();
          ((z = !0),
            (J = Y.clientX - Z.left),
            (Q = Y.clientY - Z.top),
            this.bar.setPointerCapture(Y.pointerId));
        }),
        this.bar.addEventListener("pointermove", (Y) => {
          if (!z) return;
          let Z = this.root.style;
          ((Z.left = Math.max(0, Y.clientX - J) + "px"),
            (Z.top = Math.max(0, Y.clientY - Q) + "px"));
        }));
      let V = (Y) => {
        z && ((z = !1), this.bar.releasePointerCapture(Y.pointerId));
      };
      (this.bar.addEventListener("pointerup", V), this.bar.addEventListener("pointercancel", V));
    }
  },
  ht = Object.freeze([3100, 3200, 3300]),
  ft = Object.freeze([3011, 3012, 3013, 3014, 3015]),
  xt = Object.freeze([7004, 9180, 9221, 9222]),
  _t = 18,
  gt = 2;
function H(z) {
  let J = {
    id: z.i32(),
    pos: z.i32(),
    quality: z.u8(),
    count: z.i16(),
    hot: z.u8() === 1,
    stars: z.u8(),
    opts: [],
  };
  for (let Q = z.u8(); Q > 0 && !z.bad; Q--) J.opts.push({ type: z.u8(), val: z.i32() });
  return ((J.bind = z.u8() === 1), J);
}
function bt(z) {
  let J = z.u8(),
    Q = z.u8(),
    V = Q === 1,
    Y = Q === 2,
    Z = [];
  for (let a3 = z.u8(); a3 > 0 && !z.bad; a3--) Z.push(H(z));
  let a0 = H(z),
    a1 = z.i32(),
    a2 = a0.pos > 0 ? Z.findIndex((a4) => a4.pos === a0.pos) + 1 : 0;
  return { panel: J, unclaimed: V, resume: Y, awards: Z, hit: a0, result: a2, box: a1 };
}
function Et(z) {
  return { effect: z.u8() === 1, box: z.i32(), pos: z.i32() };
}
function mt(z) {
  let J = { points: z.i32(), awards: [] };
  for (let Q = z.u8(); Q > 0 && !z.bad; Q--) J.awards.push(z.i16());
  return J;
}
function Ot(z) {
  let J = {
    box: z.i32(),
    slot: z.i16(),
    level: z.i16(),
    copper: z.i32(),
    locked: z.i32(),
    items: [],
  };
  for (let Q = z.u8(); Q > 0 && !z.bad; Q--)
    J.items.push({ id: z.i32(), count: z.i32(), quality: z.u8(), bind: z.u8() === 1 });
  return J;
}
function It(z) {
  let J = { box: z.i32(), slot: z.i16(), items: [] };
  for (let Q = z.u8(); Q > 0 && !z.bad; Q--)
    J.items.push({ id: z.i32(), count: z.i32(), bind: z.u8() === 1 });
  return J;
}
function Lt(z) {
  return { rate: z.i16(), text: z.str() };
}
function Ut(z) {
  let J = z.u8() === 1,
    Q = J && z.u8() === 1,
    V = Q ? z.i16() : 0;
  return { accepted: J, win: Q, slot: V };
}
function St(z, J) {
  let Q = J && J.durability > 0 ? J.durability : 0;
  return {
    slot: z.pos,
    id: z.id,
    count: z.count,
    quality: z.quality,
    bind: z.bind,
    dur: Q,
    innate: 0,
    stars: new Array(z.stars).fill(1),
    opts: z.opts.map((V) => ({ type: V.type, val: V.val })),
    durMax: Q,
    gems: [],
    cvType: 0,
    cvVal: 0,
    ascend: 0,
  };
}
export {
  x as a,
  F as b,
  l as c,
  et as d,
  ot as e,
  h as f,
  nt as g,
  it as h,
  w as i,
  X as j,
  st as k,
  k as l,
  O as m,
  rt as n,
  ct as o,
  at as p,
  pt as q,
  lt as r,
  A as s,
  ut as t,
  M as u,
  ht as v,
  ft as w,
  _t as x,
  gt as y,
  bt as z,
  Et as A,
  mt as B,
  Ot as C,
  It as D,
  Lt as E,
  Ut as F,
  St as G,
};
