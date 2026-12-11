import { a as c } from "./chunk-53P25WNB.js";
import { a as d, e, i as f } from "./chunk-HROAJWRT.js";
import { t as i, u as j, v as l, x as m } from "./chunk-IHQ6HGSG.js";
import { b as n, c as o } from "./chunk-PYORAQIA.js";
import { N as p } from "./chunk-DIDV7LM4.js";
import { e as s } from "./chunk-AW75MBJ3.js";
import { a as t } from "./chunk-R5MHLD4X.js";
import { a as u } from "./chunk-22EERFU2.js";
import { x as v } from "./chunk-DUIZS5LM.js";
function kt(w, x, y) {
  if (!w.querySelector(":scope > .lg-vien")) {
    w.replaceChildren();
    let P = (W) => {
      let X = document.createElement("div");
      return ((X.className = W), X);
    };
    w.append(P("lg-hao"), P("lg-vien"));
    let U = document.documentElement.classList.contains("cpu-soft");
    for (let W = 0; W < (U ? 0 : 4); W++) w.append(P("lg-sao"));
    delete w.dataset.lgk;
  }
  let z = Math.round(x) + "x" + Math.round(y);
  if (w.dataset.lgk === z) return;
  w.dataset.lgk = z;
  let A = w.querySelector(":scope > .lg-vien"),
    B =
      ((typeof getComputedStyle == "function" && parseFloat(getComputedStyle(A).paddingTop)) || 3) /
      2,
    C = [
      [B, B],
      [x - B, B],
      [x - B, y - B],
      [B, y - B],
      [B, B],
    ],
    D = [0];
  for (let X = 1; X < C.length; X++)
    D.push(D[X - 1] + Math.hypot(C[X][0] - C[X - 1][0], C[X][1] - C[X - 1][1]));
  let H = D[D.length - 1] || 1,
    I = C.map(([a0, a1], a2) => ({
      transform: "translate(" + a0 + "px, " + a1 + "px)",
      offset: D[a2] / H,
    }));
  w.querySelectorAll(":scope > .lg-sao").forEach((a0, a1) => {
    typeof a0.animate == "function" &&
      (a0.getAnimations().forEach((a2) => a2.cancel()),
      a0.animate(I, {
        duration: 3200,
        iterations: 1 / 0,
        delay: -(a1 / 4) * 3200 - (a1 % 2) * 300,
      }));
  });
}
function ne(w) {
  (w.firstChild && w.replaceChildren && w.replaceChildren(), w.dataset && delete w.dataset.lgk);
}
var $t = v("/art/program526/skin/ui.tse/"),
  et = v("/art/program526/skin/loginui.tse/"),
  Dt = et + "ui.login.head.head_1_0.png",
  Pt = et + "ui.login.head.head_3_0.png",
  vt = $t + "ui.item.0.png",
  Ut = 7211,
  Vt = 7213,
  qt = "/data/target.json";
function q(w) {
  let x = s(w);
  if (x) return x;
  let y = String(w | 0);
  return /^[1-9]\d$/.test(y) ? et + "ui.login.head.head_" + y[0] + "_" + y[1] + ".png" : "";
}
function J(w) {
  return w > 0 ? v("/res/data/ico_jpg/icon_" + (w | 0) + ".jpg") : "";
}
var Rt = "/art/program526/skin/ui.tse/ui.main.function.circle.purple.png";
function Ft(w, x) {
  return x > 0 ? Math.max(1, Math.min(100, Math.floor((Math.max(0, w) / x) * 100))) : 50;
}
var bt = 120,
  Gt = [
    { name: "char", x: 40, tip: "Nhân vật", key: "KeyC" },
    { name: "backpack", x: 80, tip: "Túi đồ", key: "KeyB" },
    { name: "skill", x: 120, tip: "Võ công", key: "KeyV" },
    { name: "ride", x: 160, tip: "Thú cưỡi", key: "KeyN" },
    { name: "task", x: 203, tip: "Nhiệm vụ", key: "KeyQ" },
    { name: "team", x: 755, tip: "Tổ đội", key: "KeyT" },
    { name: "friend", x: 795, tip: "Hảo hữu", key: "KeyF" },
    { name: "party", x: 835, tip: "Bang hội", key: "KeyG" },
    { name: "mall", x: 875, tip: "Cửa Hàng", key: "KeyO" },
    { name: "mail", x: 915, tip: "Phi Cáp Truyền Thư", ext: !0 },
  ],
  zt = { name: "study", key: "KeyS" },
  Mt = 50,
  Nt = 45,
  F = 10,
  G = 6,
  jt = "Hệ thống chưa hỗ trợ tính năng này!",
  Wt = 3000,
  Xt = 800,
  St = -1000000000,
  tt = 0,
  Et = !1,
  Ct = () =>
    typeof performance < "u" && typeof performance.now == "function"
      ? performance.now()
      : Date.now(),
  Tt = () => Ct() - St < Xt;
function Yt() {
  let w = globalThis.window;
  if (Et || !w || typeof w.addEventListener != "function") return;
  Et = !0;
  let x = (y) => {
    (y.pointerType !== "touch" && !String(y.type).startsWith("touch")) ||
      ((St = Ct()), (y.type === "pointerdown" || y.type === "touchstart") && N());
  };
  for (let y of ["pointerdown", "pointerup", "touchstart", "touchend"])
    w.addEventListener(y, x, { capture: !0, passive: !0 });
}
var T,
  k = null,
  O = [],
  g,
  L;
function r(w, x, y) {
  let z = document.createElement(w);
  return ((z.className = x), y !== void 0 && (z.textContent = y), z);
}
function E(w, x, y) {
  let z = r("div", "hud-bar " + w),
    A = r("div", "hud-bar-fill"),
    B = r("span", "hud-bar-num", "");
  z.append(A, B);
  let C = {
    root: z,
    fill: A,
    num: B,
    cur: -1,
    max: -1,
    set(D, H) {
      if (((D = Math.floor(D)), (H = Math.floor(H)), D === C.cur && H === C.max)) return;
      ((C.cur = D), (C.max = H));
      let I = H > 0 && D <= H ? Math.max(0, (D / H) * 100) : 100;
      ((A.style.width = I + "%"), (B.textContent = D === -100 && H === -100 ? "" : D + "/" + H));
    },
    clear() {
      ((C.cur = -1), (C.max = -1), (A.style.width = "0%"), (B.textContent = ""));
    },
  };
  return (
    C.clear(),
    x && S(z, () => (C.max >= 0 ? x + ":" + C.cur + "    " + y + ":" + C.max : ""), "is-white"),
    C
  );
}
function S(w, x, y = "") {
  let z = (A) => {
    if (!g) return;
    let B = x();
    if (!B || B.length === 0) {
      N();
      return;
    }
    (typeof B == "string"
      ? (g.textContent = B)
      : g.replaceChildren(
          ...B.map((U) => {
            let W = document.createElement("span");
            return (
              (W.textContent = U.text),
              U.tone && (W.className = U.tone),
              U.color && (W.style.color = U.color),
              U.u && (W.style.textDecoration = "underline"),
              W
            );
          }),
        ),
      (g.className = "hud-tip " + y));
    let C = g.offsetWidth,
      D = g.offsetHeight,
      { sw: H, sh: I } = o(),
      P = n(A.clientX, A.clientY, C, D, H, I);
    ((g.style.left = Math.max(0, P.x) + "px"),
      (g.style.top = Math.max(0, P.y) + "px"),
      clearTimeout(tt),
      Tt() && (tt = setTimeout(N, Wt)));
  };
  (Yt(),
    w.addEventListener("mouseenter", z),
    w.addEventListener("mousemove", z),
    w.addEventListener("mouseleave", N),
    w.addEventListener("click", () => {
      Tt() && String(w.tagName).toUpperCase() === "BUTTON" && N();
    }));
}
var Zt = new Set(["afk-panel", "afk-toggle", "zhandouli"]);
function R(w) {
  if ((!Zt.has(w) && f()) || (d.includes(w) && e())) return;
  let x = { name: w, handled: !1 };
  (u.emit("hud:button", x), x.handled || u.emit("notice", { type: 1, text: jt }));
}
function Qt(w) {
  let x = [];
  for (let y = 0; y < w; y++) x.push({ x: (y % G) * (Mt + F), y: Math.floor(y / G) * (Nt + F) });
  return x;
}
function Jt(w) {
  let x = Math.min(w, G),
    y = Math.ceil(w / G);
  return { w: Math.max(270, x * (Mt + F)), h: Math.max(70, 70 + (y - 1) * (Nt + F)) };
}
function At() {
  let w = O.filter((z) => z.visible).sort((z, A) => z.order - A.order),
    x = Qt(w.length),
    y = k && k.parentNode;
  if (y && y.classList.contains("hud-events-mask")) {
    let z = Jt(w.length);
    ((y.style.width = z.w + "px"), (y.style.height = z.h + "px"));
  }
  w.forEach((A, B) => {
    ((A.el.style.left = x[B].x + "px"),
      (A.el.style.top = x[B].y + A.dy + "px"),
      (A.el.style.order = String(B)));
  });
}
function fe(w) {
  let x = r("button", "hud-event hidden " + w.className);
  ((x.type = "button"),
    x.setAttribute("aria-label", w.label),
    x.addEventListener("click", () => {
      (x.blur(), !(!w.cross && f()) && w.onClick());
    }),
    w.tip && S(x, w.tip, "is-white"));
  let y = null,
    z = { key: w.key, order: w.order, el: x, visible: !1, dy: w.dy || 0, handle: null };
  return (
    O.push(z),
    k && k.append(x),
    (z.handle = {
      el: x,
      show(A) {
        z.visible !== !!A && ((z.visible = !!A), x.classList.toggle("hidden", !A), At());
      },
      visible: () => z.visible,
      dot(A) {
        (!y && A && ((y = r("span", "hud-dot")), x.append(y)),
          y && y.classList.toggle("hidden", !A));
      },
    }),
    z.handle
  );
}
function me() {
  return O.slice()
    .sort((w, x) => w.order - x.order)
    .map((w) => ({
      key: w.key,
      label: w.el.getAttribute("aria-label") || w.key,
      el: w.el,
      visible: w.handle.visible,
    }));
}
function ge(w) {
  let x = O.find((y) => y.key === w);
  return x ? x.handle : null;
}
function M(w, x, y, z) {
  let A = r("button", w);
  return (
    (A.type = "button"),
    A.setAttribute("aria-label", x),
    A.addEventListener("click", () => {
      (A.blur(), z(A));
    }),
    y && S(A, y, "is-white"),
    A
  );
}
function N() {
  (clearTimeout(tt), g && (g.className = "hud-tip hidden"));
}
function ye() {
  N();
}
function _t(w) {
  typeof KeyboardEvent == "function" &&
    typeof window.dispatchEvent == "function" &&
    window.dispatchEvent(new KeyboardEvent("keydown", { code: w, bubbles: !0 }));
}
function xe(w) {
  return T ? T.querySelector(".hud-fn-" + w) : null;
}
var wt = 1001;
function te(w) {
  return !(w > 0) || w >= wt ? 1 : Math.max(0.5, Math.floor((w / wt) * 1000) / 1000);
}
function ke(w) {
  if (
    typeof window < "u" &&
    typeof document < "u" &&
    document.documentElement &&
    document.documentElement.style
  ) {
    let aF = () =>
      document.documentElement.style.setProperty("--vl-hud-k", String(te(window.innerWidth)));
    (aF(), window.addEventListener("resize", aF));
  }
  ((T = r("div", "hud hidden")), (g = r("div", "hud-tip hidden")));
  let a0 = r("div", "hud-self"),
    a1 = r("img", "hud-head-img");
  ((a1.alt = ""), (a1.draggable = !1));
  let a2 = r("div", "hud-bars"),
    a3 = E("hud-hp", "SL hiện tại", "Sinh lực"),
    a4 = E("hud-mp", "NL hiện tại", "Nội lực"),
    a5 = E("hud-pp", "TL hiện tại", "Thể lực");
  a2.append(a3.root, a4.root, a5.root);
  let a6 = r("div", "hud-name self-name", ""),
    a7 = r("div", "hud-level self-level", ""),
    a8 = r("div", "frame-avatar"),
    a9 = M(
      "hud-auto",
      "Treo máy",
      () => [
        { text: "Giao diện thiết lập tự đánh " },
        { text: "(Ctrl+Z)\n", tone: "is-green" },
        { text: "Mở/Tắt tự đánh " },
        { text: "(Z)", tone: "is-green" },
      ],
      () => R("afk-panel"),
    ),
    aa = M(
      "hud-zhan",
      "Lực chiến",
      () => "Xem lực chiến hiện tại",
      () => R("zhandouli"),
    ),
    ab = r("div", "hud-18"),
    ac = r("img", "hud-18-new");
  ((ac.src = p.age.set[0][0]),
    (ac.alt = p.age.alt),
    (ac.draggable = !1),
    ab.append(ac),
    S(ab, () => "Chơi quá 180 phút một ngày sẽ\nảnh hưởng xấu đến sức khỏe", "is-white is-lead6"));
  let ad = r("div", "hud-events-mask");
  k = r("div", "hud-events");
  for (let aG of O) k.append(aG.el);
  ad.append(k);
  let ae = M(
    "hud-events-toggle",
    "Ẩn / hiện dãy nút",
    () => (k.classList.contains("is-away") ? "Hiện" : "Ẩn"),
    (aH) => {
      let aI = k.classList.toggle("is-away");
      aH.classList.toggle("is-next", aI);
    },
  );
  (a0.append(
    r("div", "hud-head-bg"),
    a1,
    a9,
    a2,
    r("div", "hud-head-ui"),
    a6,
    a7,
    a8,
    aa,
    ab,
    ad,
    ae,
  ),
    At(),
    (L = r("div", "hud-target hidden")));
  let af = E("hud-hp", "", ""),
    ag = E("hud-mp", "", ""),
    ah = E("hud-pp", "", ""),
    ai = r("div", "hud-name target-name", ""),
    aj = r("div", "hud-level target-level", ""),
    ak = r("img", "hud-target-img");
  ((ak.alt = ""),
    (ak.draggable = !1),
    (ak.src = vt),
    L.append(af.root, ag.root, ah.root, r("div", "hud-target-ui"), ak, ai, aj));
  let al = r("div", "hud-function"),
    am = E("hud-exp", "Kinh nghiệm", "Exp cấp này"),
    an = r("div", "hud-circle"),
    ao = r("div", "hud-qi");
  an.append(ao);
  let ap = { now: -1, max: -1, frame: 0 };
  (S(
    ao,
    () => [
      { text: "Chân khí: " + Math.max(0, ap.now) + "/" + Math.max(0, ap.max), tone: "is-purple" },
      { text: "\nNgồi thiền giúp tích tụ chân khí", tone: "is-yellow" },
      {
        text: "\nChân khí có thể đả thông huyệt vị, thăng cấp võ công, luyện trang bị...",
        tone: "is-dodger",
      },
      { text: "\nSong tu hoặc ", tone: "is-green" },
    ],
    "is-white",
  ),
    u.on("zhenqi", (aH) => {
      if (!aH) return;
      ((ap.now = aH.now | 0), (ap.max = aH.max | 0));
      let aI = Ft(ap.now, ap.max);
      aI !== ap.frame &&
        ((ap.frame = aI), (ao.style.backgroundImage = 'url("' + v(Rt + "?frame=" + aI) + "\x22)"));
    }),
    al.append(an, am.root, r("div", "hud-function-ui"), r("div", "hud-shortcuts")));
  for (let aH of Gt) {
    let aI = r("button", "hud-fn hud-fn-" + aH.name);
    ((aI.type = "button"),
      (aI.style.left = aH.x + "px"),
      aI.setAttribute("aria-label", aH.tip),
      aH.key
        ? aI.addEventListener("click", () => {
            (aI.blur(), u.emit("ui:function", { name: aH.name, key: aH.key }), _t(aH.key));
          })
        : aH.ext || (aI.classList.add("is-disabled"), (aI.disabled = !0)),
      aH.ext || S(aI, () => aH.tip, "is-blue"),
      al.append(aI));
  }
  let aq = zt;
  al.append(
    M(
      "hud-circle-btn hud-set",
      "Thiết lập",
      () => "Thiết Lập",
      () => {
        (u.emit("ui:function", { name: "study", key: aq.key }), _t(aq.key));
      },
    ),
    M(
      "hud-circle-btn hud-autofight",
      "Tự đánh",
      () => [{ text: "Mở/Tắt tự đánh\n" }, { text: "(Phím tắt: Z)", tone: "is-green" }],
      () => R("afk-toggle"),
    ),
  );
  let ar = t()
      ? M(
          "hud-helper",
          "Trợ Chiến",
          () => "Mở chức năng trợ chiến",
          () => R("trochien"),
        )
      : null,
    as = r("div", "key-hints", "↑↓←→ di chuyển · Bấm quái tấn công · Enter chat · F2 bảng debug");
  if ((T.append(a0, L, al, as), ar)) {
    T.append(ar);
    let aJ = r("div", "lead-glow lead-glow-lon hud-helper-glow");
    (ar.append(aJ), kt(aJ, 61, 58));
  }
  w.append(T, g);
  let au = 0,
    av = 0,
    aw = new Map(),
    ax = new Map(),
    ay = null,
    az = !1,
    aA = null;
  (u.on("self:info", ({ id: aK, name: aL, sex: aM }) => {
    ((av = aK), (a6.textContent = aL), (a1.src = q(aw.get(aK)) || (aM === 1 ? Pt : Dt)));
  }),
    u.on("self:name", ({ name: aK }) => {
      a6.textContent = aK;
    }),
    u.on("scene:enter", (aK) => {
      ax.clear();
      for (let aL of (aK && aK.npcs) || []) aL.icon > 0 && ax.set(aL.id, aL.icon);
    }));
  function aB(aK) {
    if (((ak.src = vt), (ak.dataset.want = aK), !aK || typeof Image != "function")) {
      aK && (ak.src = aK);
      return;
    }
    let aL = new Image();
    ((aL.onload = () => {
      ak.dataset.want === aK && (ak.src = aK);
    }),
      (aL.src = aK));
  }
  function aC(aK) {
    return ay
      ? ay[aK] || {}
      : (!az &&
          typeof fetch == "function" &&
          ((az = !0),
          c(qt)
            .then((aL) => (aL.ok ? aL.data : {}))
            .then((aL) => {
              ((ay = aL || {}), aD());
            })
            .catch(() => {
              ay = {};
            })),
        null);
  }
  function aD() {
    let aK = aA;
    if (!aK) return;
    let aL = "";
    if (aK.kind === j && !aK.object) {
      let aM = aK.id - m;
      aL = J(ax.get(aM) || (aC("npcs") || {})[aM] || 0);
    } else
      aK.kind === l || aK.object
        ? (aL = J((aC("monsters") || {})[aK.cfgId] || 0))
        : aK.kind === i && aK.masked
          ? (aL = J(aK.sex === 1 ? Vt : Ut))
          : aK.kind === i &&
            (aw.has(aK.id) ? (aL = q(aw.get(aK.id))) : u.emit("ui:player-head", { id: aK.id }));
    (ak.dataset.want !== aL || aL === "") && aB(aL);
  }
  (u.on("player:head", ({ id: aK, head: aL }) => {
    (aw.set(aK, aL), aK === av && q(aL) && (a1.src = q(aL)), aA && aA.id === aK && aD());
  }),
    u.on("self:attr", ({ level: aK, hp: aL, maxHp: aM, exp: aN, expNeed: aO }) => {
      (aK !== au &&
        ((au = aK), (a7.textContent = "LV:" + aK), am.root.classList.toggle("is-max", aK >= bt)),
        a3.set(aL, aM),
        aK >= bt ? am.set(0, 0) : am.set(aN, aO));
    }),
    u.on("skill:mp", ({ mp: aK, mpMax: aL }) => a4.set(aK, aL)));
  let aE = !1;
  (u.on("self:pp", ({ pp: aK, ppMax: aL }) => {
    ((aE = !0), a5.set(aK, aL));
  }),
    u.on("attr:sheet", (aK) => {
      !aE && aK && aK.maxPp > 0 && a5.set(aK.maxPp, aK.maxPp);
    }),
    u.on("target", (aK) => {
      if (!aK) {
        ((aA = null), L.classList.add("hidden"));
        return;
      }
      let aL = !aA || aA.id !== aK.id || aA.masked !== !!aK.masked;
      ((aA = {
        id: aK.id,
        kind: aK.kind,
        cfgId: aK.cfgId,
        sex: aK.sex,
        masked: !!aK.masked,
        object: !!aK.object,
      }),
        L.classList.remove("hidden"),
        L.classList.toggle("is-masked", aA.masked),
        (ai.textContent = ee(aK.name)),
        aK.object
          ? ((aj.textContent = "LV:" + (aK.level || 1)),
            af.set(-100, -100),
            ag.set(1, 1),
            ah.set(1, 1))
          : aK.kind === j
            ? ((aj.textContent = "LV:?"),
              af.set(-100, -100),
              ag.set(-100, -100),
              ah.set(-100, -100))
            : aK.kind === i
              ? ((aj.textContent = "LV:" + (aA.masked ? "?" : aK.level)),
                af.set(aK.hp, aK.maxHp),
                Lt(ag, aK.mp, aK.mpMax),
                Lt(ah, aK.pp, aK.ppMax))
              : ((aj.textContent = "LV:" + aK.level),
                af.set(aK.hp, aK.maxHp),
                ag.set(1, 1),
                ah.set(1, 1)),
        aL && ((ak.dataset.want = "\x00"), aD()));
    }));
}
function Lt(w, x, y) {
  typeof x == "number" && typeof y == "number" ? w.set(x, y) : w.clear();
}
function ee(w) {
  return String(w || "").replace(/^(.*?)(\(.+\)*)$/, "$1");
}
function ve() {
  T.classList.remove("hidden");
}
export {
  kt as a,
  ne as b,
  q as c,
  Rt as d,
  Ft as e,
  S as f,
  R as g,
  fe as h,
  me as i,
  ge as j,
  ye as k,
  xe as l,
  ke as m,
  ve as n,
};
